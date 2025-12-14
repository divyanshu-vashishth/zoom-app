import { Badge } from "@/components/ui/badge";

export default function ZoomStatusBadges({
  sdkReady,
  authStatus,
  runningContext,
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant={sdkReady ? "default" : "destructive"}>
        SDK: {sdkReady ? "ready" : "not ready"}
      </Badge>
      <Badge variant="secondary">auth: {authStatus}</Badge>
      <Badge variant="secondary">context: {runningContext}</Badge>
    </div>
  );
}