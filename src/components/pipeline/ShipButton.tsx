import { useState } from 'react';
import { Rocket, CheckCircle, Eye, EyeOff, ExternalLink } from 'lucide-react';

interface ShipButtonProps {
  onShip: (projectId: string, token: string) => void;
  isShipping: boolean;
  isShipped: boolean;
}

const ShipButton = ({ onShip, isShipping, isShipped }: ShipButtonProps) => {
  const [projectId, setProjectId] = useState('');
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);

  const handleShip = () => {
    if (projectId && token) onShip(projectId, token);
  };

  return (
    <div className="space-y-3">
      {/* Inputs */}
      <div className="space-y-2">
        <div>
          <label htmlFor="gitlab-project" className="text-xs font-body text-foreground-secondary mb-1 block">GitLab Project ID</label>
          <input
            id="gitlab-project"
            type="text"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            placeholder="username/repo-name"
            disabled={isShipping || isShipped}
            className="w-full h-11 bg-background-surface border border-border rounded-[10px] px-4 text-sm font-body text-foreground placeholder:text-foreground-muted transition-colors duration-150 focus:border-primary disabled:opacity-50"
          />
        </div>
        <div>
          <label htmlFor="gitlab-token" className="text-xs font-body text-foreground-secondary mb-1 block">Personal Access Token</label>
          <div className="relative">
            <input
              id="gitlab-token"
              type={showToken ? 'text' : 'password'}
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="glpat-xxxxxxxxxxxx"
              disabled={isShipping || isShipped}
              className="w-full h-11 bg-background-surface border border-border rounded-[10px] px-4 pr-10 text-sm font-body text-foreground placeholder:text-foreground-muted transition-colors duration-150 focus:border-primary disabled:opacity-50"
            />
            <button
              onClick={() => setShowToken(!showToken)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted hover:text-foreground-secondary"
              aria-label={showToken ? 'Hide token' : 'Show token'}
            >
              {showToken ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>
        <p className="text-[11px] font-body text-foreground-muted flex items-center gap-1">
          Token needs api, read_repository, write_repository scopes
          <a href="https://gitlab.com/-/user_settings/personal_access_tokens" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-hover">
            <ExternalLink size={10} />
          </a>
        </p>
      </div>

      {/* Ship Button */}
      <button
        onClick={handleShip}
        disabled={isShipping || isShipped || !projectId || !token}
        className={`w-full h-[52px] rounded-lg font-display font-semibold text-base flex items-center justify-center gap-2 transition-all duration-200 disabled:cursor-not-allowed ${
          isShipped
            ? 'bg-success text-success-foreground'
            : 'text-primary-foreground hover:-translate-y-px hover:shadow-violet-lg active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0'
        }`}
        style={
          isShipped
            ? undefined
            : { background: 'linear-gradient(135deg, #7C5CFF 0%, #5B3FD4 100%)' }
        }
      >
        {isShipped ? (
          <>
            <CheckCircle size={18} />
            Shipped to GitLab
          </>
        ) : isShipping ? (
          <>
            <div className="w-[18px] h-[18px] border-2 border-primary-foreground border-t-transparent rounded-full animate-spin-slow" />
            Shipping...
          </>
        ) : (
          <>
            <Rocket size={18} />
            Ship to GitLab
          </>
        )}
      </button>
    </div>
  );
};

export default ShipButton;
