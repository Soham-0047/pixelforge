// Groq — free vision fallback when Gemini is rate-limited.
// Free tier: 30 req/min, 14,400 req/day. No credit card.
// Sign up: https://console.groq.com → API Keys

import { cleanCode, validateGeneratedCode } from './gemini';
import { getPromptForUIType, VISION_USER_MESSAGE } from './prompts';

const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions';

export async function generateWithGroq(
  imageBase64: string,
  mimeType: string,
  groqKey: string,
  uiType: string = 'unknown'
): Promise<string> {
  const response = await fetch(GROQ_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${groqKey}`,
    },
    body: JSON.stringify({
      model: 'meta-llama/llama-4-maverick-17b-128e-instruct',
      max_tokens: 4096,
      temperature: 0.2,
      messages: [
        {
          role: 'system',
          content: getPromptForUIType(uiType),
        },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${imageBase64}` },
            },
            { type: 'text', text: VISION_USER_MESSAGE },
          ],
        },
      ],
    }),
  });

  if (response.status === 429) throw new Error('RATE_LIMIT');

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(
      (err as { error?: { message?: string } }).error?.message || `Groq error: ${response.status}`
    );
  }

  const data = await response.json();
  const raw = data.choices?.[0]?.message?.content as string;
  if (!raw) throw new Error('No output from Groq');

  const code = cleanCode(raw);
  const check = validateGeneratedCode(code);
  if (!check.valid) throw new Error(`Invalid output: ${check.reason}`);

  return code;
}