import { getPromptForUIType, VISION_USER_MESSAGE } from './prompts';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MODEL = 'gemini-2.5-flash';

export async function generateComponentFromImage(
  imageBase64: string,
  mimeType: string,
  apiKey: string,
  uiType: string = 'unknown'
): Promise<string> {
  const response = await fetch(
    `${GEMINI_API_BASE}/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: getPromptForUIType(uiType) }],
        },
        contents: [
          {
            parts: [
              { inline_data: { mime_type: mimeType, data: imageBase64 } },
              { text: VISION_USER_MESSAGE },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 4096,
          topP: 0.8,
        },
      }),
    }
  );

  if (response.status === 429) throw new Error('RATE_LIMIT');

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(
      (err as { error?: { message?: string } }).error?.message ||
        `Gemini API error: ${response.status}`
    );
  }

  const data = await response.json();
  const raw: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!raw) throw new Error('No code generated from Gemini');

  return cleanCode(raw);
}

export function cleanCode(raw: string): string {
  return raw
    .replace(/^```(?:tsx?|jsx?|typescript|javascript)?\n?/im, '')
    .replace(/\n?```\s*$/m, '')
    .replace(/^[\s\S]*?(import\s)/m, '$1')
    .trim();
}

export function validateGeneratedCode(code: string): { valid: boolean; reason?: string } {
  if (!code || code.length < 100)
    return { valid: false, reason: 'Output too short' };
  if (!code.includes('export default'))
    return { valid: false, reason: 'Missing default export' };
  if (!code.includes('react') && !code.includes('React'))
    return { valid: false, reason: 'Missing React import' };
  // Flag if it accidentally imported external libraries
  const importLines = code.match(/^import .+ from ['"].+['"]/gm) || [];
  const external = importLines.filter(
    l => !l.includes('react') && !l.includes('react-dom')
  );
  if (external.length > 3)
    return { valid: false, reason: 'Too many external imports' };
  return { valid: true };
}

export function imageFileToBase64(
  file: File
): Promise<{ base64: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve({ base64: result.split(',')[1], mimeType: file.type });
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}