// Uses Groq's free Llama 3.2 Vision to classify the UI type BEFORE generation.
// This costs 1 cheap request so Gemini gets a specialized prompt, not a generic one.
// Free: 30 req/min at console.groq.com — no card needed.

const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions';

export type UIType =
  | 'auth-form'
  | 'dashboard'
  | 'landing-page'
  | 'pricing'
  | 'data-table'
  | 'nav-header'
  | 'card-grid'
  | 'form'
  | 'unknown';

const VALID_TYPES: UIType[] = [
  'auth-form', 'dashboard', 'landing-page', 'pricing',
  'data-table', 'nav-header', 'card-grid', 'form',
];

export async function classifyUI(
  imageBase64: string,
  mimeType: string,
  groqKey: string
): Promise<UIType> {
  try {
    const response = await fetch(GROQ_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${groqKey}`,
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',
        max_tokens: 10,
        temperature: 0,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image_url',
                image_url: { url: `data:${mimeType};base64,${imageBase64}` },
              },
              {
                type: 'text',
                text: `Classify this UI screenshot. Reply with ONLY one of these exact strings, nothing else:
auth-form
dashboard
landing-page
pricing
data-table
nav-header
card-grid
form
unknown`,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) return 'unknown';

    const data = await response.json();
    const raw = (data.choices?.[0]?.message?.content as string)?.trim().toLowerCase() as UIType;
    return VALID_TYPES.includes(raw) ? raw : 'unknown';
  } catch {
    return 'unknown'; // classification is best-effort — never block generation
  }
}