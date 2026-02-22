interface FooterProps {
  onChaiClick?: () => void;
  onKitClick?: () => void;
  onTeamClick?: () => void;
}

const Footer = ({ onChaiClick, onKitClick, onTeamClick }: FooterProps) => {
  return (
    <footer className="border-t border-border">
      <div className="max-w-[1280px] mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-[13px] font-body text-foreground-muted">Built by PixelForge</p>
          <p className="text-[11px] font-body text-foreground-muted/60">Open source · Free forever</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <FooterButton
            label="☕ Chai tip ₹99"
            colorClass="warning"
            onClick={onChaiClick}
          />
          <FooterButton
            label="🎨 Component Kit ₹799"
            colorClass="primary"
            onClick={onKitClick}
          />
          <FooterButton
            label="🏢 Team Setup ₹4,999"
            colorClass="success"
            onClick={onTeamClick}
          />
        </div>
      </div>
    </footer>
  );
};

const FooterButton = ({ label, colorClass, onClick }: { label: string; colorClass: string; onClick?: () => void }) => {
  const styles: Record<string, { bg: string; border: string; text: string; hoverBg: string }> = {
    warning: {
      bg: 'rgba(245, 158, 11, 0.12)',
      border: 'rgba(245, 158, 11, 0.25)',
      text: '#F59E0B',
      hoverBg: 'rgba(245, 158, 11, 0.2)',
    },
    primary: {
      bg: 'rgba(124, 92, 255, 0.12)',
      border: 'rgba(124, 92, 255, 0.25)',
      text: '#9B7FFF',
      hoverBg: 'rgba(124, 92, 255, 0.2)',
    },
    success: {
      bg: 'rgba(34, 197, 94, 0.08)',
      border: 'rgba(34, 197, 94, 0.2)',
      text: '#22C55E',
      hoverBg: 'rgba(34, 197, 94, 0.15)',
    },
  };
  const s = styles[colorClass];

  return (
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => { e.preventDefault(); onClick?.(); }}
      className="px-4 py-2 rounded-md text-[13px] font-body font-medium transition-all duration-150 hover:-translate-y-px"
      style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text }}
      onMouseEnter={(e) => (e.currentTarget.style.background = s.hoverBg)}
      onMouseLeave={(e) => (e.currentTarget.style.background = s.bg)}
    >
      {label}
    </a>
  );
};

export default Footer;
