import { useState } from 'react';
import { ShieldCheck, ChevronDown } from 'lucide-react';

interface AccessibilityIssue {
  description: string;
  status: 'fixed' | 'manual';
}

interface AccessibilityPanelProps {
  issues: AccessibilityIssue[];
}

const AccessibilityPanel = ({ issues }: AccessibilityPanelProps) => {
  const [expanded, setExpanded] = useState(false);
  const hasIssues = issues.length > 0;

  return (
    <div className="bg-background-elevated border border-border rounded-[10px] overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-background-subtle transition-colors duration-150"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} className="text-primary" />
          <span className="text-sm font-body font-medium text-foreground">Accessibility Check</span>
        </div>
        <div className="flex items-center gap-2">
          {hasIssues ? (
            <span className="px-2 py-0.5 rounded-pill text-[11px] font-body font-medium"
              style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B', border: '1px solid rgba(245, 158, 11, 0.3)' }}>
              ⚠ {issues.length} issues patched
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-pill text-[11px] font-body font-medium"
              style={{ background: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
              ✓ All clear
            </span>
          )}
          <ChevronDown size={16} className={`text-foreground-muted transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
        </div>
      </button>
      
      <div className={`overflow-hidden transition-all duration-250 ${expanded ? 'max-h-[400px]' : 'max-h-0'}`}>
        <div className="px-4 pb-3 space-y-2">
          {!hasIssues ? (
            <div className="flex items-center gap-2 py-2">
              <span className="w-2 h-2 rounded-full bg-success" />
              <span className="text-[13px] font-body text-foreground-secondary">Component passed all accessibility checks</span>
            </div>
          ) : (
            issues.map((issue, i) => (
              <div key={i} className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${issue.status === 'fixed' ? 'bg-success' : 'bg-warning'}`} />
                  <span className="text-[13px] font-body text-foreground-secondary">{issue.description}</span>
                </div>
                <span className={`text-[11px] font-body font-medium px-2 py-0.5 rounded-pill ${
                  issue.status === 'fixed'
                    ? 'text-success bg-success/10'
                    : 'text-warning bg-warning/10'
                }`}>
                  {issue.status === 'fixed' ? 'Fixed' : 'Manual'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AccessibilityPanel;
