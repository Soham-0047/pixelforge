import { useEffect, useCallback } from 'react';
import { X, Box, Trash2 } from 'lucide-react';

export interface HistoryItem {
  id: string;
  mode: 'screenshot' | 'voice' | 'url';
  code: string;
  timestamp: Date;
}

interface HistorySidebarProps {
  items: HistoryItem[];
  onLoad: (code: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

const HistorySidebar = ({ items, onLoad, onDelete, onClose }: HistorySidebarProps) => {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const modeLabels = { screenshot: 'Screenshot', voice: 'Voice', url: 'URL' };
  const modeColors = {
    screenshot: { bg: 'rgba(124, 92, 255, 0.12)', text: '#9B7FFF', border: 'rgba(124, 92, 255, 0.3)' },
    voice: { bg: 'rgba(34, 197, 94, 0.12)', text: '#22C55E', border: 'rgba(34, 197, 94, 0.3)' },
    url: { bg: 'rgba(245, 158, 11, 0.12)', text: '#F59E0B', border: 'rgba(245, 158, 11, 0.3)' },
  };

  const timeAgo = (date: Date) => {
    const diff = Math.floor((Date.now() - date.getTime()) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} mins ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} aria-hidden="true" />
      
      {/* Sidebar */}
      <aside
        className="fixed top-0 right-0 w-full sm:w-[360px] h-screen bg-background-elevated border-l border-border z-50 flex flex-col"
        style={{ boxShadow: '-4px 0 32px rgba(0,0,0,0.4)' }}
        role="dialog"
        aria-label="Component history"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h2 className="font-display font-semibold text-lg text-foreground">History</h2>
            <p className="text-xs font-body text-foreground-muted">{items.length} saved components</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-background-subtle text-foreground-secondary hover:text-foreground transition-colors duration-150"
            aria-label="Close history"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <Box size={40} className="text-border-accent" />
              <p className="font-display text-[15px] text-foreground-muted">No history yet</p>
              <p className="text-[13px] font-body text-border-accent text-center">Generate a component to see it here</p>
            </div>
          ) : (
            items.map((item) => {
              const colors = modeColors[item.mode];
              const codeLines = item.code.split('\n').slice(0, 2).join('\n');
              return (
                <div
                  key={item.id}
                  className="bg-background-surface border border-border rounded-[10px] p-3.5 hover:border-border-accent hover:bg-background-subtle/50 transition-all duration-150 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-pill text-[10px] font-body font-medium"
                      style={{ background: colors.bg, color: colors.text, border: `1px solid ${colors.border}` }}>
                      {modeLabels[item.mode]}
                    </span>
                    <span className="text-[11px] font-body text-foreground-muted">{timeAgo(item.timestamp)}</span>
                  </div>
                  <pre className="text-[11px] font-mono text-foreground-muted leading-relaxed line-clamp-2 overflow-hidden">{codeLines}</pre>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onLoad(item.code)}
                      className="px-3 py-1 rounded-md text-xs font-body font-medium text-primary border border-primary/30 hover:bg-primary/10 transition-colors duration-150"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="px-2 py-1 rounded-md text-xs font-body text-destructive hover:bg-destructive/10 transition-colors duration-150 flex items-center gap-1"
                      aria-label="Delete component"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
};

export default HistorySidebar;
