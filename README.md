# Minimal Zoom App (Vite + React + shadcn/ui)

A small Zoom in-meeting app that runs inside the Zoom client and uses the Zoom Apps SDK.

## What it does
- Initializes the Zoom Apps SDK (`zoomSdk.config`)
- Fetches and displays:
  - User context (`getUserContext`) → shows Zoom name
  - Meeting context (`getMeetingContext`) → shows meeting ID/topic
- Includes interactive SDK actions:
  - Show a Zoom in-client notification (`showNotification`)
  - Show an invitation dialog (`showAppInvitationDialog` or `showMeetingInvitationDialog`)


## Tech
- Vite + React (JavaScript)
- shadcn/ui components
- Zoom Apps SDK (`@zoom/appssdk`)

---

## Local setup

```bash
pnpm install
pnpm dev
ngrok http 5173
```
Screenshot:

![notification](./public/notification.png)
![dialog](./public/dialog.png)
![context](./public/context.png)