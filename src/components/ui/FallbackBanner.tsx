import { Clock, Info } from 'lucide-react';

interface FallbackBannerProps {
  layer: 'retry' | 'demo';
  message: string;
}

const FallbackBanner = ({ layer, message }: FallbackBannerProps) => {
  const isRetry = layer === 'retry';

  return (
    <div
      className="flex items-start gap-3 p-3 rounded-md"
      role="alert"
      style={{
        background: isRetry ? 'rgba(245, 158, 11, 0.08)' : 'rgba(124, 92, 255, 0.08)',
        border: `1px solid ${isRetry ? 'rgba(245, 158, 11, 0.2)' : 'rgba(124, 92, 255, 0.2)'}`,
      }}
    >
      {isRetry ? (
        <Clock size={16} className="text-warning shrink-0 mt-0.5" />
      ) : (
        <Info size={16} className="text-primary shrink-0 mt-0.5" />
      )}
      <div>
        <p className="text-[13px] font-body text-foreground-secondary">{message}</p>
        {!isRetry && (
          <p className="text-xs font-body text-foreground-muted italic mt-1">You can still edit and ship this example.</p>
        )}
      </div>
    </div>
  );
};

export default FallbackBanner;
