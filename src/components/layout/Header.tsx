import { useState } from 'react';
import { Clock, Eye, EyeOff, Check } from 'lucide-react';

interface HeaderProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  onHistoryClick: () => void;
}

const Header = ({ apiKey, onApiKeyChange, onHistoryClick }: HeaderProps) => {
  const [showKey, setShowKey] = useState(false);
  const isValidKey = apiKey.startsWith('AIza');
  const hasMediaDevices = typeof navigator !== 'undefined' && !!navigator.mediaDevices;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center justify-between px-6 border-b border-border animate-slide-down"
      style={{ background: 'rgba(8, 11, 18, 0.92)', backdropFilter: 'blur(20px)' }}>
      
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0">
          <path d="M14 2L26 8V20L14 26L2 20V8L14 2Z" fill="none" stroke="#7C5CFF" strokeWidth="1.5"/>
          <path d="M14 6L20 9.5V16.5L14 20L8 16.5V9.5L14 6Z" fill="#7C5CFF" fillOpacity="0.3"/>
          <path d="M14 10L17 12V16L14 18L11 16V12L14 10Z" fill="#7C5CFF"/>
        </svg>
        <span className="font-display font-medium text-lg text-foreground">PixelForge</span>
        <span className="text-[11px] uppercase tracking-widest text-primary font-body px-2 py-0.5 rounded-pill border"
          style={{ background: 'rgba(124, 92, 255, 0.15)', borderColor: 'rgba(124, 92, 255, 0.3)' }}>
          Live
        </span>
      </div>

      {/* Center: Status pills (desktop only) */}
      <div className="hidden md:flex items-center gap-2">
        <StatusPill label="Gemini API" active={isValidKey} />
        <StatusPill label="Voice Ready" active={hasMediaDevices} />
        <StatusPill label="GitLab" active={false} />
      </div>

      {/* Right: API key + History */}
      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            placeholder="Enter Gemini API key..."
            className="w-[220px] h-9 bg-background-elevated border border-border rounded-md px-3 pr-16 text-xs font-mono text-foreground-secondary placeholder:text-foreground-muted transition-colors duration-150 focus:border-primary"
            aria-label="Gemini API key"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {isValidKey && <Check size={14} className="text-success" />}
            <button
              onClick={() => setShowKey(!showKey)}
              className="text-foreground-muted hover:text-foreground-secondary transition-colors duration-150"
              aria-label={showKey ? 'Hide API key' : 'Show API key'}
            >
              {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>
        <button
          onClick={onHistoryClick}
          className="w-9 h-9 flex items-center justify-center bg-background-elevated border border-border rounded-md text-foreground-secondary hover:text-foreground transition-colors duration-150"
          aria-label="View history"
        >
          <Clock size={16} />
        </button>
      </div>
    </header>
  );
};

const StatusPill = ({ label, active }: { label: string; active: boolean }) => (
  <div className="flex items-center gap-1.5 px-2.5 py-1 border border-border rounded-pill">
    <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-success' : 'bg-foreground-muted'}`} />
    <span className="text-[10px] font-body text-foreground-secondary">{label}</span>
  </div>
);

export default Header;
