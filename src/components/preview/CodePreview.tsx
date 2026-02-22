import { useState } from 'react';
import { Copy, Check, Zap } from 'lucide-react';

interface CodePreviewProps {
  code: string;
  isLoading?: boolean;
}

const CodePreview = ({ code, isLoading }: CodePreviewProps) => {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const lineCount = code ? code.split('\n').length : 0;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Empty state
  if (!code && !isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-grid rounded-lg gap-4 min-h-[400px]">
        <Zap size={64} className="text-border" />
        <p className="font-display text-base text-foreground-muted">Your component will appear here</p>
        <p className="text-[13px] font-body text-border-accent">Generate from screenshot, voice, or URL</p>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="h-full flex flex-col gap-4 p-6 min-h-[400px]">
        <div className="h-5 w-full rounded-md animate-shimmer" />
        <div className="h-5 w-4/5 rounded-md animate-shimmer" />
        <div className="h-5 w-3/5 rounded-md animate-shimmer" />
        <div className="flex-1 rounded-lg animate-shimmer mt-4" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full min-h-[400px] animate-fade-in-up">
      {/* Tab bar */}
      <div className="flex items-center gap-1 p-1 bg-background-elevated border border-border rounded-[10px] mb-4 self-start">
        {(['preview', 'code'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-8 px-4 rounded-lg text-sm font-body font-medium transition-all duration-150 capitalize ${
              tab === t
                ? 'bg-primary text-primary-foreground shadow-violet'
                : 'text-foreground-muted hover:text-foreground-secondary'
            }`}
          >
            {t}
          </button>
        ))}
        <span className="ml-2 px-2 py-0.5 bg-background-surface border border-border rounded-pill text-[11px] font-body text-foreground-muted">
          {lineCount} lines
        </span>
      </div>

      {/* Content */}
      {tab === 'preview' ? (
        <div className="flex-1 bg-background-surface rounded-lg flex items-center justify-center border border-border min-h-[300px]">
          <p className="text-sm font-body text-foreground-muted">Live preview renders here</p>
          {/* Sandpack will render here — integrated later */}
        </div>
      ) : (
        <div className="flex-1 relative bg-background-elevated rounded-lg border border-border overflow-hidden">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-background-surface border border-border text-xs font-body text-foreground-secondary hover:text-foreground transition-colors duration-150 z-10"
            aria-label="Copy code"
          >
            {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <pre className="p-5 overflow-auto h-full text-[13px] font-mono leading-relaxed text-foreground-secondary">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
};

export default CodePreview;
