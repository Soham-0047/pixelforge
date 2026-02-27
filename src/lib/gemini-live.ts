import { cleanCode } from './gemini';
import { VOICE_SYSTEM_PROMPT } from './prompts';

// Correct URL format confirmed from API docs
const LIVE_API_URL =
  'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';

interface GeminiLiveConfig {
  apiKey: string;
  onCode: (code: string) => void;
  onTranscript: (text: string) => void;
  onError: (msg: string) => void;
  onConnected: () => void;
  onDisconnected: () => void;
}

export class GeminiLiveSession {
  private ws: WebSocket | null = null;
  private codeBuffer = '';
  private config: GeminiLiveConfig;
  private setupComplete = false; // ← track server readiness

  constructor(config: GeminiLiveConfig) {
    this.config = config;
  }

  async connect(): Promise<void> {
    const url = `${LIVE_API_URL}?key=${this.config.apiKey}`;

    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        // Send setup — but do NOT call onConnected yet.
        // Must wait for server's setupComplete message first.
        this.ws!.send(
          JSON.stringify({
            setup: {
              model: 'models/gemini-2.5-flash-native-audio-preview-12-2025',
              generationConfig: {           // ← camelCase (not generation_config)
                responseModalities: ['TEXT'], // ← camelCase
                temperature: 0.2,
              },
              systemInstruction: {          // ← camelCase (not system_instruction)
                parts: [{ text: VOICE_SYSTEM_PROMPT }],
              },
            },
          })
        );
      };

      this.ws.onmessage = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data as string);

          // ── Wait for setupComplete before declaring ready ──────────
          // This is the fix for "listening but nothing records"
          if (data?.setupComplete !== undefined && !this.setupComplete) {
            this.setupComplete = true;
            this.config.onConnected(); // ← NOW safe to start mic
            resolve();
            return;
          }

          // ── User speech transcript ─────────────────────────────────
          if (data?.serverContent?.inputTranscript) {
            this.config.onTranscript(data.serverContent.inputTranscript as string);
          }

          // ── Accumulate generated code ──────────────────────────────
          const parts = data?.serverContent?.modelTurn?.parts as
            | { text?: string }[]
            | undefined;
          if (parts) {
            for (const part of parts) {
              if (part.text) this.codeBuffer += part.text;
            }
          }

          // ── When turn complete, emit the code ──────────────────────
          if (data?.serverContent?.turnComplete && this.codeBuffer) {
            const code = cleanCode(this.codeBuffer);
            this.codeBuffer = '';
            if (code) this.config.onCode(code);
          }

        } catch {
          // Non-JSON frames — safe to ignore
        }
      };

      this.ws.onerror = (e) => {
        console.error('Gemini Live WS error', e);
        this.config.onError('Voice connection failed — check your Gemini API key');
        reject(new Error('WebSocket connection failed'));
      };

      this.ws.onclose = (e) => {
        console.log('Gemini Live WS closed', e.code, e.reason);
        this.config.onDisconnected();
        this.ws = null;
        this.setupComplete = false;
        // If we closed before setup completed, reject the promise
        if (!this.setupComplete) reject(new Error('Connection closed before setup'));
      };
    });
  }

  sendAudio(base64Pcm: string): void {
    if (!this.setupComplete) return; // ← don't send audio before server is ready
    if (this.ws?.readyState !== WebSocket.OPEN) return;

    this.ws.send(
      JSON.stringify({
        realtimeInput: {          // ← camelCase (was realtime_input — server ignored it)
          mediaChunks: [          // ← camelCase (was media_chunks — server ignored it)
            {
              mimeType: 'audio/pcm;rate=16000',  // ← camelCase
              data: base64Pcm,
            },
          ],
        },
      })
    );
  }

  interrupt(): void {
    if (this.ws?.readyState !== WebSocket.OPEN) return;
    this.ws.send(
      JSON.stringify({
        clientContent: {          // ← camelCase (was client_content)
          turnComplete: false,    // ← camelCase (was turn_complete)
        },
      })
    );
    this.codeBuffer = '';
  }

  disconnect(): void {
    this.setupComplete = false;
    this.ws?.close();
    this.ws = null;
    this.codeBuffer = '';
  }
}

export async function startMic(onChunk: (base64: string) => void): Promise<() => void> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Microphone not supported. Please use Chrome or Firefox.');
  }

  const stream = await navigator.mediaDevices.getUserMedia({
    audio: {
      channelCount: 1,
      sampleRate: 16000,
      echoCancellation: true,
      noiseSuppression: true,
    },
  });

  const ctx = new AudioContext({ sampleRate: 16000 });
  const source = ctx.createMediaStreamSource(stream);
  const processor = ctx.createScriptProcessor(4096, 1, 1);

  processor.onaudioprocess = (e: AudioProcessingEvent) => {
    const f32 = e.inputBuffer.getChannelData(0);
    const i16 = new Int16Array(f32.length);
    for (let i = 0; i < f32.length; i++) {
      i16[i] = Math.max(-32768, Math.min(32767, f32[i] * 32768));
    }
    const b64 = btoa(String.fromCharCode(...new Uint8Array(i16.buffer)));
    onChunk(b64);
  };

  source.connect(processor);
  processor.connect(ctx.destination);

  return () => {
    processor.disconnect();
    source.disconnect();
    stream.getTracks().forEach(t => t.stop());
    ctx.close().catch(() => {});
  };
}

export function isMicSupported(): boolean {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
}