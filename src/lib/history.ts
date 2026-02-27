const STORAGE_KEY = 'pixelforge_history';
const MAX_ITEMS = 20;

export type GenerationMode = 'screenshot' | 'voice' | 'url';

export interface HistoryItem {
  id: string;
  code: string;
  mode: GenerationMode;
  timestamp: number;
  preview: string; // First 120 chars for display
  lineCount: number;
}

export function saveToHistory(code: string, mode: GenerationMode): void {
  try {
    const existing = loadHistory();
    const item: HistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      code,
      mode,
      timestamp: Date.now(),
      preview: code.slice(0, 120).replace(/\s+/g, ' ').trim(),
      lineCount: code.split('\n').length,
    };
    const updated = [item, ...existing].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // localStorage unavailable (private browsing, quota exceeded) — fail silently
  }
}

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryItem[];
    // Validate structure — guard against corrupted data
    return parsed.filter(
      (item) =>
        typeof item.id === 'string' &&
        typeof item.code === 'string' &&
        typeof item.timestamp === 'number'
    );
  } catch {
    return [];
  }
}

export function deleteFromHistory(id: string): HistoryItem[] {
  const updated = loadHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function clearAllHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function formatRelativeTime(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHour < 24) return `${diffHour}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

export function modeBadgeLabel(mode: GenerationMode): string {
  const map: Record<GenerationMode, string> = {
    screenshot: '📸 Screenshot',
    voice: '🎙️ Voice',
    url: '🌐 URL',
  };
  return map[mode];
}
