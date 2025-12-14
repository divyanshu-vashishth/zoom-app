import zoomSdk from "@zoom/appssdk";

export function formatZoomError(err) {
  if (!err) return "Unknown error";
  if (typeof err === "string") return err;

  const message =
    err.message ||
    err.errorMessage ||
    (typeof err === "object" ? JSON.stringify(err) : String(err));

  const code = err.code ?? err.errorCode;
  const reason = err.reason;

  if (code && reason) return `${message} (code: ${code}, reason: ${reason})`;
  if (code) return `${message} (code: ${code})`;
  return message;
}

export function safeJson(value) {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

export function getZoomName(userContext) {
  return (
    userContext?.screenName ||
    userContext?.displayName ||
    userContext?.userName ||
    userContext?.name ||
    "—"
  );
}

export function getMeetingId(meetingContext) {
  return (
    meetingContext?.meetingID ||
    meetingContext?.meetingId ||
    meetingContext?.meetingUUID ||
    meetingContext?.meetingUuid ||
    "—"
  );
}

export async function openDialogCompat(url) {
  try {
    return await zoomSdk.openDialog({
      url,
      size: { width: 520, height: 320 },
    });
  } catch {
    return await zoomSdk.openDialog({
      url,
      dialogSize: { width: 520, height: 320 },
    });
  }
}

export async function openPopoutCompat(url) {
  try {
    return await zoomSdk.openPopoutWindow();
  } catch {
    return await zoomSdk.openPopoutWindow({ url });
  }
}