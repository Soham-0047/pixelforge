import { Camera, Mic, Globe } from 'lucide-react';

type Mode = 'screenshot' | 'voice' | 'url';

interface ModeSelectorProps {
  active: Mode;
  onChange: (mode: Mode) => void;
}

const modes: { key: Mode; label: string; icon: typeof Camera; helper: string }[] = [
  { key: 'screenshot', label: 'Screenshot', icon: Camera, helper: 'Drop any UI mockup, Figma frame, or wireframe' },
  { key: 'voice', label: 'Voice', icon: Mic, helper: 'Describe your component — Gemini listens in real time' },
  { key: 'url', label: 'URL', icon: Globe, helper: 'Open any website, screenshot it, drop it here' },
];

const ModeSelector = ({ active, onChange }: ModeSelectorProps) => {
  const activeMode = modes.find((m) => m.key === active) || modes[0];

  return (
    <div className="space-y-3">
      <div className="flex bg-background-elevated border border-border rounded-[10px] p-1">
        {modes.map((m) => {
          const Icon = m.icon;
          const isActive = m.key === active;
          return (
            <button
              key={m.key}
              onClick={() => onChange(m.key)}
              className={`flex-1 flex items-center justify-center gap-2 h-10 rounded-lg text-sm font-body font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-violet'
                  : 'text-foreground-muted hover:text-foreground-secondary'
              }`}
            >
              <Icon size={16} />
              <span className="hidden sm:inline">{m.label}</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs font-body text-foreground-muted text-center">{activeMode.helper}</p>
    </div>
  );
};

export default ModeSelector;
