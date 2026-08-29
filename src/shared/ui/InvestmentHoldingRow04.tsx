
import { type FC } from "react";
import type { InvestmentHolding } from "../types";
import { cn } from "../utils";
import { formatMoney, formatDate, formatRelative } from "../utils";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";

export interface InvestmentHoldingRow04Props {
  data: InvestmentHolding;
  onAction?: (id: string) => void;
  onSelect?: (id: string) => void;
  selected?: boolean;
  compact?: boolean;
  className?: string;
  showDetails?: boolean;
}

/**
 * InvestmentHoldingRow variant 04 - production UI component for Fintech dashboard.
 */
export const InvestmentHoldingRow04: FC<InvestmentHoldingRow04Props> = ({
  data,
  onAction,
  onSelect,
  selected = false,
  compact = false,
  className,
  showDetails = true,
}) => {
  const id = (data as { id?: string }).id ?? "unknown";

  const handleClick = () => {
    if (onSelect) onSelect(id);
  };

  const handleAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAction) onAction(id);
  };

  return (
    <Card
      className={cn(
        "transition-all cursor-pointer hover:shadow-md",
        selected && "ring-2 ring-brand-500 border-brand-300",
        compact && "p-3",
        className,
      )}
      onClick={handleClick}
      padding={!compact}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900 truncate">
            {(data as any).name || (data as any).title || (data as any).description || id}
          </p>
          {showDetails && (
            <p className="mt-0.5 text-xs text-slate-500 truncate">
              {(data as any).type || (data as any).status || (data as any).currency || ""}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          {(data as any).amount && (
            <span className="text-sm font-semibold tabular-nums">
              {formatMoney((data as any).amount)}
            </span>
          )}
          {(data as any).balance && (
            <span className="text-sm font-semibold tabular-nums">
              {formatMoney((data as any).balance)}
            </span>
          )}
          {(data as any).status && (
            <Badge
              variant={
                (data as any).status === "active" || (data as any).status === "completed" || (data as any).status === "approved"
                  ? "success"
                  : (data as any).status === "failed" || (data as any).status === "rejected"
                  ? "danger"
                  : "warning"
              }
            >
              {(data as any).status}
            </Badge>
          )}
        </div>
      </div>
      {!compact && showDetails && (
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {(data as any).createdAt ? formatRelative((data as any).createdAt) : ""}
          </span>
          {onAction && (
            <Button variant="ghost" size="sm" onClick={handleAction}>
              Manage
            </Button>
          )}
        </div>
      )}
    </Card>
  );
};

export default InvestmentHoldingRow04;
