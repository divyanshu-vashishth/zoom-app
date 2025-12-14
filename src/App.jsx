import { useEffect, useRef, useState } from "react";
import zoomSdk from "@zoom/appssdk";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import ZoomStatusBadges from "@/components/ZoomStatusBadges";
import ErrorBox from "@/components/ErrorBox";
import ContextPanel from "@/components/ContextPanel";

import { formatZoomError, getMeetingId, getZoomName } from "@/lib/zoom-sdk";

export default function App() {
  const didInitRef = useRef(false);

  const [sdkReady, setSdkReady] = useState(false);
  const [configResp, setConfigResp] = useState(null);

  const [userContext, setUserContext] = useState(null);
  const [meetingContext, setMeetingContext] = useState(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const [isPoppedOut, setIsPoppedOut] = useState(false);

  const view =
    new URLSearchParams(window.location.search).get("view") || "main";

  const runningContext = configResp?.runningContext || "unknown";
  const authStatus = configResp?.auth?.status || "unknown";
  const unsupportedApis = configResp?.unsupportedApis || [];

  function canUse(api) {
    return sdkReady && !unsupportedApis.includes(api);
  }

  function setNiceError(prefix, e) {
    setError(`${prefix}: ${formatZoomError(e)}`);
  }

  async function configure() {
    const resp = await zoomSdk.config({
      version: "0.16",
      popoutSize: { width: 520, height: 380 },
      capabilities: [
        "getUserContext",
        "getMeetingContext",
        "showNotification",
        "showAppInvitationDialog",
      ],
    });

    setConfigResp(resp);
    setSdkReady(true);

    if (!resp.unsupportedApis?.includes("onAppPopout")) {
      zoomSdk.onAppPopout((payload) => {
        const popped =
          payload?.isPoppedOut ??
          payload?.poppedOut ??
          payload?.popout ??
          payload?.status === "popped_out";

        if (typeof popped === "boolean") setIsPoppedOut(popped);
      });
    }
  }

  useEffect(() => {
    async function init() {
      if (didInitRef.current) return;
      didInitRef.current = true;

      try {
        setError("");
        await configure();
      } catch (e) {
        setSdkReady(false);
        setError(formatZoomError(e));
      }
    }

    init();
  }, []);

  async function handleFetchUser() {
    setBusy(true);
    setError("");

    try {
      const uc = await zoomSdk.getUserContext();
      setUserContext(uc);
    } catch (e) {
      setNiceError("Failed to fetch user context", e);
    } finally {
      setBusy(false);
    }
  }

  async function handleFetchMeeting() {
    setBusy(true);
    setError("");

    try {
      const mc = await zoomSdk.getMeetingContext();
      setMeetingContext(mc);
    } catch (e) {
      setNiceError("Failed to fetch meeting context", e);
    } finally {
      setBusy(false);
    }
  }

  async function handleNotify() {
    setBusy(true);
    setError("");

    try {
      await zoomSdk.showNotification({
        type: "info",
        title: "Zoom App",
        message: "This is a Zoom Apps SDK notification.",
      });
    } catch (e) {
      setNiceError("Failed to show notification", e);
    } finally {
      setBusy(false);
    }
  }

  async function handleShowDialog() {
    setBusy(true);
    setError("");

    try {
      await zoomSdk.showAppInvitationDialog({
        dialogHeading: "Invite participants",
        messageText: "Open this app in the meeting.",
        dialogButtonText: "Invite",
      });
    } catch (e) {
      setNiceError("Failed to show dialog", e);
    } finally {
      setBusy(false);
    }
  }

  const zoomName = getZoomName(userContext);
  const meetingId = getMeetingId(meetingContext);

  if (view !== "main") {
    return (
      <div className="mx-auto flex min-h-screen w-full max-w-xl flex-col gap-4 p-5">
        <div className="text-base font-semibold">
          {view === "dialog" ? "Dialog" : "Popout"}
        </div>

        <ZoomStatusBadges
          sdkReady={sdkReady}
          authStatus={authStatus}
          runningContext={runningContext}
        />

        <ErrorBox error={error} />
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 p-6">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="text-lg font-semibold">Zoom App</div>
        </div>

        <div className="text-xs text-muted-foreground">
          popout: <span className="font-mono">{isPoppedOut ? "on" : "off"}</span>
        </div>
      </div>

      <ZoomStatusBadges
        sdkReady={sdkReady}
        authStatus={authStatus}
        runningContext={runningContext}
      />

      <Separator />

      <div className="grid gap-2 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground">Zoom name:</span>
          <span className="font-mono">{zoomName}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground">Meeting ID/UUID:</span>
          <span className="font-mono">{meetingId}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={handleNotify}
          disabled={!canUse("showNotification") || busy}
        >
          Notify
        </Button>

        <Button
          variant="outline"
          onClick={handleShowDialog}
          disabled={!canUse("showAppInvitationDialog") || busy}
        >
          Show dialog
        </Button>
      </div>

      <ErrorBox error={error} />

      <div className="grid gap-3 md:grid-cols-2">
        <ContextPanel
          title="User Context"
          value={userContext}
          emptyText="Click Fetch to load user context."
          onFetch={handleFetchUser}
          fetchDisabled={!canUse("getUserContext") || busy}
        />
        <ContextPanel
          title="Meeting Context"
          value={meetingContext}
          emptyText="Click Fetch to load meeting context."
          onFetch={handleFetchMeeting}
          fetchDisabled={!canUse("getMeetingContext") || busy}
        />
      </div>
    </div>
  );
}