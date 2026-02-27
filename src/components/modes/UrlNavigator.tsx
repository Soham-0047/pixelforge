import { useState } from 'react';
import { AlertCircle, ExternalLink } from 'lucide-react';
import UploadZone from './UploadZone';

interface UrlNavigatorProps {
  onScreenshotReady: (file: File) => void;
  isLoading?: boolean;
  statusMsg?: string;
}

const UrlNavigator = ({ onScreenshotReady, isLoading = false, statusMsg }: UrlNavigatorProps) => {
  const [url, setUrl] = useState('');
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (!url) return;
    window.open(url.startsWith('http') ? url : `https://${url}`, '_blank');
    setOpened(true);
  };

  return (
    <div className="space-y-4">
      {/* URL Input */}
      <div className="space-y-2">
        <label htmlFor="url-input" className="text-xs font-body text-foreground-secondary">Website URL</label>
        <div className="flex gap-2">
          <input
            id="url-input"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://stripe.com/pricing"
            className="flex-1 h-12 bg-background-surface border border-border rounded-[10px] px-4 text-[15px] font-body text-foreground placeholder:text-foreground-muted transition-colors duration-150 focus:border-primary"
          />
          <button
            onClick={handleOpen}
            disabled={!url}
            className="h-12 px-5 bg-primary hover:bg-primary-hover text-primary-foreground font-body font-medium text-sm rounded-[10px] transition-all duration-150 hover:-translate-y-px shadow-violet disabled:opacity-50 disabled:hover:translate-y-0 whitespace-nowrap"
          >
            Open Page →
          </button>
        </div>
      </div>

      {/* Step 2 Callout */}
      {opened && (
        <div className="flex gap-3 p-4 rounded-[10px]"
          style={{
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
          }}>
          <AlertCircle size={20} className="text-warning shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm font-body font-medium text-warning">Page opened in new tab</p>
            <p className="text-[13px] font-body text-foreground-secondary">
              Take a screenshot (<kbd className="font-mono text-xs px-1 py-0.5 bg-background-surface rounded border border-border">Cmd+Shift+4</kbd> on Mac, <kbd className="font-mono text-xs px-1 py-0.5 bg-background-surface rounded border border-border">Win+Shift+S</kbd> on Windows), then drop it below.
            </p>
          </div>
        </div>
      )}

      {/* Upload Zone */}
      {opened && (
        <UploadZone onUpload={onScreenshotReady} isLoading={isLoading} statusMsg={statusMsg} />
      )}
    </div>
  );
};

export default UrlNavigator;
