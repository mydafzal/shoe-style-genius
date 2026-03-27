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
      <h2 className="text-lg font-display font-bold text-foreground">{title}</h2>
      {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
    {action && (
      <button
        onClick={onAction}
        className="text-xs text-primary font-medium flex items-center gap-0.5 hover:underline"
      >
        {action} <ChevronRight size={14} />
      </button>
    )}
  </div>
);

export default SectionHeader;
