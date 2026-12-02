import type { LucideIcon } from "lucide-react";

type PropsSummaryCard = {
  Icon: LucideIcon;
  title: string;
  total: string;
  description: string;
};

export function SummaryCard({
  Icon,
  title,
  total,
  description,
}: PropsSummaryCard) {
  return (
    <div className="space-y-3 border-2 rounded-md px-4 py-3">
      <div className="flex items-center gap-5 border-b-2 pb-2">
        <Icon className="size-7" />
        <div>
          <span className="text-sm">{title}</span>
          <h3 className="text-xl font-semibold">{total}</h3>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
