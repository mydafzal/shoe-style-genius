import { ChevronRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}

const SectionHeader = ({ title, subtitle, action, onAction }: SectionHeaderProps) => (
  <div className="flex items-end justify-between mb-4">
    <div>
      <h2 className="text-[17px] font-display font-bold text-foreground tracking-tight">{title}</h2>
      {subtitle && <p className="text-[11px] text-muted-foreground mt-0.5 font-body">{subtitle}</p>}
    </div>
    {action && (
      <button
        onClick={onAction}
        className="text-[11px] text-primary font-display font-semibold flex items-center gap-0.5 active:opacity-70"
      >
        {action} <ChevronRight size={13} />
      </button>
    )}
  </div>
);

export default SectionHeader;
