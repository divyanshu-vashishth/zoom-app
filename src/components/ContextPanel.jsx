import { Button } from "@/components/ui/button";
import { safeJson } from "@/lib/zoom-sdk";

export default function ContextPanel({
  title,
  value,
  emptyText,
  onFetch,
  fetchDisabled,
}) {
  return (
    <div className="rounded-lg border">
      <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
        <div className="text-sm font-medium">{title}</div>
        {!value ? (
          <Button
            size="sm"
            variant="outline"
            onClick={onFetch}
            disabled={fetchDisabled}
          >
            Fetch
          </Button>
        ) : null}
      </div>

      <div className="px-3 py-2">
        {!value ? (
          <div className="text-sm text-muted-foreground">{emptyText}</div>
        ) : (
          <pre className="max-h-80 overflow-auto text-xs leading-relaxed">
            {safeJson(value)}
          </pre>
        )}
      </div>
    </div>
  );
}