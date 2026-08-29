
import { type FC } from "react";
import type { Portfolio } from "../types";
import { cn } from "../utils";
import { formatMoney, formatRelative } from "../utils";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";

export interface PortfolioSummary04Props {
  data: Portfolio;
  onAction?: (id: string) => void;
  onSelect?: (id: string) => void;
  selected?: boolean;
  compact?: boolean;
  className?: string;
  showDetails?: boolean;
}

export const PortfolioSummary04: FC<PortfolioSummary04Props> = ({
  data, onAction, onSelect, selected = false, compact = false, className, showDetails = true,
}) => {
  const id = (data as { id?: string }).id ?? "unknown";
  return (
    <Card className={cn("transition-all cursor-pointer hover:shadow-md", selected && "ring-2 ring-brand-500", className)} onClick={() => onSelect?.(id)} padding={!compact}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900 truncate">{(data as any).name || (data as any).description || id}</p>
          {showDetails && <p className="mt-0.5 text-xs text-slate-500">{(data as any).type || (data as any).status || ""}</p>}
        </div>
        <div className="flex flex-col items-end gap-1">
          {(data as any).amount && <span className="text-sm font-semibold tabular-nums">{formatMoney((data as any).amount)}</span>}
          {(data as any).balance && <span className="text-sm font-semibold tabular-nums">{formatMoney((data as any).balance)}</span>}
          {(data as any).status && <Badge variant={(data as any).status === "active" || (data as any).status === "completed" ? "success" : (data as any).status === "failed" ? "danger" : "warning"}>{(data as any).status}</Badge>}
        </div>
      </div>
      {!compact && showDetails && (
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-slate-400">{(data as any).createdAt ? formatRelative((data as any).createdAt) : ""}</span>
          {onAction && <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); onAction(id); }}>Manage</Button>}
        </div>
      )}
    </Card>
  );
};
export default PortfolioSummary04;
