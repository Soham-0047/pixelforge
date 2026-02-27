import { useState } from 'react';
import { Copy, Check, Zap } from 'lucide-react';
import {
  SandpackProvider,
  SandpackPreview,
  SandpackLayout,
} from '@codesandbox/sandpack-react';

interface CodePreviewProps {
  code: string;
  isLoading?: boolean;
}

// Minimal Tailwind CDN setup so generated components render correctly inside Sandpack
const SANDPACK_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { margin: 0; background: #080B12; font-family: sans-serif; }
  </style>
</head>
<body>
  <div id="root"></div>
</body>
</html>
`.trim();

// Wrapper that renders GeneratedComponent inside Sandpack
const SANDPACK_ENTRY = `
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import GeneratedComponent from "./GeneratedComponent";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GeneratedComponent />
  </StrictMode>
);
`.trim();

const CodePreview = ({ code, isLoading }: CodePreviewProps) => {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const lineCount = code ? code.split('\n').length : 0;

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ── Empty state ────────────────────────────────────────────────────────────
  if (!code && !isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-grid rounded-lg gap-4 min-h-[400px]">
        <Zap size={64} className="text-border" />
        <p className="font-display text-base text-foreground-muted">
          Your component will appear here
        </p>
        <p className="text-[13px] font-body text-border-accent">
          Generate from screenshot, voice, or URL
        </p>
      </div>
    );
  }

  // ── Loading / shimmer state ────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="h-full flex flex-col gap-4 p-6 min-h-[400px]">
        <div className="h-5 w-full rounded-md animate-shimmer bg-[#161C2D]" />
        <div className="h-5 w-4/5 rounded-md animate-shimmer bg-[#161C2D]" />
        <div className="h-5 w-3/5 rounded-md animate-shimmer bg-[#161C2D]" />
        <div className="flex-1 rounded-lg animate-shimmer bg-[#161C2D] mt-4" />
      </div>
    );
  }

  // ── Active state ───────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full min-h-[400px] animate-fade-in">

      {/* Tab bar */}
      <div className="flex items-center gap-1 p-1 bg-[#0F1420] border border-[#1E2640] rounded-[10px] mb-4 self-start">
        {(['preview', 'code'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`h-8 px-4 rounded-lg text-sm font-medium transition-all duration-150 capitalize ${
              tab === t
                ? 'bg-[#7C5CFF] text-white shadow-sm'
                : 'text-[#4A5270] hover:text-[#8892AA]'
            }`}
          >
            {t}
          </button>
        ))}
        <span className="ml-2 px-2 py-0.5 bg-[#161C2D] border border-[#1E2640] rounded-full text-[11px] text-[#4A5270]">
          {lineCount} lines
        </span>
      </div>

      {/* ── Preview tab — Sandpack ──────────────────────────────────────────── */}
      {tab === 'preview' && (
        <div className="flex-1 rounded-xl overflow-hidden border border-[#1E2640]" style={{ minHeight: 360 }}>
          <SandpackProvider
            template="react-ts"
            files={{
              '/index.html': { code: SANDPACK_HTML, hidden: true },
              '/index.tsx': { code: SANDPACK_ENTRY, hidden: true },
              '/GeneratedComponent.tsx': { code, active: true },
            }}
            options={{
              externalResources: ['https://cdn.tailwindcss.com'],
              // Recompile whenever code changes
              autorun: true,
            }}
            theme={{
              colors: {
                surface1: '#080B12',
                surface2: '#0F1420',
                surface3: '#161C2D',
                clickable: '#8892AA',
                base: '#F0F2FF',
                disabled: '#4A5270',
                hover: '#7C5CFF',
                accent: '#7C5CFF',
                errorSurface: '#1a0a0a',
                error: '#EF4444',
              },
              font: {
                body: "'DM Sans', sans-serif",
                mono: "'JetBrains Mono', monospace",
                size: '13px',
                lineHeight: '1.6',
              },
            }}
          >
            <SandpackLayout style={{ border: 'none', borderRadius: 0 }}>
              <SandpackPreview
                style={{ height: '100%', minHeight: 360 }}
                showNavigator={false}
                showRefreshButton={true}
                showOpenInCodeSandbox={false}
              />
            </SandpackLayout>
          </SandpackProvider>
        </div>
      )}

      {/* ── Code tab ───────────────────────────────────────────────────────── */}
      {tab === 'code' && (
        <div className="flex-1 relative bg-[#0F1420] rounded-xl border border-[#1E2640] overflow-hidden" style={{ minHeight: 360 }}>
          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161C2D] border border-[#1E2640] text-xs text-[#8892AA] hover:text-[#F0F2FF] transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-[#7C5CFF] focus:ring-offset-2 focus:ring-offset-[#0F1420]"
            aria-label={copied ? 'Copied!' : 'Copy code to clipboard'}
          >
            {copied
              ? <Check size={13} className="text-green-400" />
              : <Copy size={13} />
            }
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          {/* Code display */}
          <pre className="p-5 overflow-auto h-full text-[13px] leading-relaxed text-[#8892AA] font-mono">
            <code
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              dangerouslySetInnerHTML={{
                __html: highlightTsx(code),
              }}
            />
          </pre>
        </div>
      )}
    </div>
  );
};

// Minimal TSX syntax highlighter — no external dependency
function highlightTsx(code: string): string {
  return code
    // Escape HTML first
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // Strings
    .replace(/('.*?'|".*?"|`[\s\S]*?`)/g, '<span style="color:#22C55E">$1</span>')
    // JSX tags (after escaping)
    .replace(/(&lt;\/?[\w.]+)/g, '<span style="color:#7CC8FF">$1</span>')
    .replace(/(&gt;)/g, '<span style="color:#7CC8FF">$1</span>')
    // Keywords
    .replace(
      /\b(import|export|default|from|const|let|var|function|return|if|else|type|interface|extends|implements|async|await|new|class|React|useState|useEffect|useCallback|useMemo|useRef|FC|void|string|number|boolean|null|undefined)\b/g,
      '<span style="color:#9B7FFF">$1</span>'
    )
    // Comments
    .replace(/(\/\/.*$)/gm, '<span style="color:#4A5270;font-style:italic">$1</span>');
}

export default CodePreview;
