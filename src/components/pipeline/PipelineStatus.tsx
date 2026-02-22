import { CheckCircle2, ExternalLink } from 'lucide-react';

interface PipelineStatusProps {
  issueUrl: string;
}

const PipelineStatus = ({ issueUrl }: PipelineStatusProps) => {
  const truncatedUrl = issueUrl.length > 40 ? issueUrl.slice(0, 40) + '...' : issueUrl;

  return (
    <div className="rounded-2xl p-5 space-y-4"
      style={{
        background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.08) 0%, rgba(124, 92, 255, 0.05) 100%)',
        border: '1px solid rgba(34, 197, 94, 0.25)',
      }}>
      <div className="flex items-center gap-2">
        <CheckCircle2 size={22} className="text-success" />
        <span className="font-display font-semibold text-base text-success">Shipped Successfully</span>
      </div>

      <a
        href={issueUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 text-sm font-body text-primary hover:text-primary-hover hover:underline transition-colors duration-150"
      >
        <ExternalLink size={14} />
        {truncatedUrl}
      </a>

      <div className="bg-background-elevated rounded-[10px] p-4 border-l-[3px] border-primary">
        <p className="text-xs font-body text-foreground-muted uppercase font-medium mb-2">Next step</p>
        <p className="text-[13px] font-body text-foreground-secondary">
          Type{' '}
          <code className="px-2 py-0.5 bg-background-surface border border-border-accent rounded-md font-mono text-[13px] text-primary">
            @PixelForge launch
          </code>{' '}
          in the GitLab issue to trigger the full pipeline.
        </p>
      </div>
    </div>
  );
};

export default PipelineStatus;
