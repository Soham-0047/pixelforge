import { generateComponentFromImage, validateGeneratedCode } from './gemini';
import { generateWithGroq } from './groq';
import { classifyUI } from './classifier';
import { DEMO_COMPONENTS } from './demo-components';

export type GenerationLayer = 'ai-studio' | 'groq' | 'retry' | 'demo';

export interface GenerationResult {
  code: string;
  layer: GenerationLayer;
  uiType: string;
  notice?: string;
}

function sleep(ms: number) { return new Promise(r => setTimeout(r, ms)); }

function getEnv(key: string): string {
  return (import.meta.env as Record<string, string>)[key] || '';
}

export async function generateWithFallback(
  imageBase64: string,
  mimeType: string,
  onStatus: (msg: string) => void
): Promise<GenerationResult> {
  const geminiKey = getEnv('VITE_GEMINI_API_KEY');
  const groqKey = getEnv('VITE_GROQ_API_KEY');

  // ── Step 0: Classify the UI type ──────────────────────────────────
  // Uses Groq vision (cheap + fast) to detect UI type so we use a
  // specialized prompt rather than a generic one.
  let uiType = 'unknown';
  if (groqKey) {
    onStatus('Analysing UI…');
    uiType = await classifyUI(imageBase64, mimeType, groqKey);
    onStatus(uiType !== 'unknown' ? `Detected: ${uiType} — generating…` : 'Generating component…');
  } else {
    onStatus('Generating component…');
  }

  // ── Layer 1: Gemini 2.5 Flash ──────────────────────────────────────
  if (geminiKey) {
    try {
      const code = await generateComponentFromImage(imageBase64, mimeType, geminiKey, uiType);
      const check = validateGeneratedCode(code);
      if (check.valid) return { code, layer: 'ai-studio', uiType };
      // Invalid output — fall through to Groq
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      // Only fall through on rate limit — surface all other errors
      if (!msg.includes('RATE_LIMIT') && !msg.includes('quota')) {
        throw err;
      }
      onStatus('Gemini busy — switching to Groq fallback…');
    }
  }

  // ── Layer 2: Groq Llama 3.2 Vision ────────────────────────────────
  if (groqKey) {
    onStatus('Generating with Groq (Llama 3.2 Vision)…');
    try {
      const code = await generateWithGroq(imageBase64, mimeType, groqKey, uiType);
      return {
        code,
        layer: 'groq',
        uiType,
        notice: 'Generated via Groq (Llama 3.2 Vision) — Gemini was temporarily busy.',
      };
    } catch {
      // Fall through to retry
    }

    // Retry Groq once after brief wait
    onStatus('Retrying Groq in 4s…');
    await sleep(4000);
    try {
      const code = await generateWithGroq(imageBase64, mimeType, groqKey, uiType);
      return {
        code,
        layer: 'retry',
        uiType,
        notice: 'Generated after brief retry.',
      };
    } catch {
      // Fall through to demo
    }
  }

  // ── Layer 3: Demo cache ────────────────────────────────────────────
  onStatus('Loading example component…');
  await sleep(300);
  const demo = DEMO_COMPONENTS[Math.floor(Math.random() * DEMO_COMPONENTS.length)];
  return {
    code: demo.code,
    layer: 'demo',
    uiType,
    notice: `Both APIs unavailable. Showing "${demo.name}" example — you can still ship it to GitLab.`,
  };
}