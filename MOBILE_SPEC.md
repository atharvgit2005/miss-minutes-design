# Miss Minutes — Mobile Companion Specification (`MOBILE_SPEC.md`)

This document defines the architectural upgrade and feature roadmap for the **Miss Minutes Mobile Companion** Android application (`mobile/`), linking the desktop companion, Clicky interactive guidance engine, and Nod universal integration layer.

---

## 1. System Architecture & Pairing Model

```
 ┌────────────────────────────────────────────────────────┐
 │            MISS MINUTES DESKTOP HOST (PC)              │
 │  • CUA Guidance Engine (Clicky Aspect Ratio Buckets)   │
 │  • Cursor Circle & Flight Overlay (Electron)          │
 │  • Nod Universal Integrations (Composio + n8n)        │
 │  • Trust Gate Policy Engine                            │
 └──────────────┬──────────────────────────┬──────────────┘
                │                          │
        Local Wi-Fi Telemetry        Cloud Sync & Push
         (HTTP/WS Port 4001)       (Firebase Firestore)
                │                          │
 ┌──────────────┴──────────────────────────┴──────────────┐
 │             MISS MINUTES MOBILE COMPANION              │
 │  • React Native / Expo 52 (Hermes Runtime)            │
 │  • 6-Emotion Mascot Rig & Micro-Haptics                │
 │  • Remote CUA Desktop Guidance Mirror                  │
 │  • Universal Integrations Quick Action Deck            │
 │  • Remote Trust Gate & 1-Tap Action Approvals          │
 │  • Camera Vision Node & Multimodal Input               │
 └────────────────────────────────────────────────────────┘
```

The mobile companion connects through a dual-channel architecture:
1. **Local Wi-Fi Telemetry (Fast Path)**: High-speed WebSocket connection on port 4001 for real-time cursor mirror, voice relay, and sub-second control.
2. **Cloud Firestore Relay (Remote Path)**: Asynchronous sync for memory vault, scheduled tasks, and push-alert trust gate approvals when away from desk.

---

## 2. Core Feature Pillars for Mobile

### Pillar 1: Remote CUA Desktop View & Pointing Mirror
- **Problem**: When Miss Minutes guides or automates actions on the desktop, the user is blind to it if away from the screen.
- **Solution**:
  - Live desktop viewport stream: A lightweight streaming canvas on the phone rendering active window frames and Miss Minutes' position.
  - Coordinate flight mirror: Visualizes Miss Minutes swooping to buttons, forms, and tools on the PC screen in real time.
  - Typewriter balloon mirroring: Displays the exact guidance prompt ("Click here: Universal Integrations") on the phone screen.

### Pillar 2: Universal Integrations Quick Action Deck (Nod & Composio on Phone)
- **Problem**: Users frequently need quick access to productivity tools (Gmail, Calendar, Slack, Linear, n8n) without sitting down at the PC.
- **Solution**:
  - Direct 1-tap action widgets in the mobile "Link" and "Stream" tabs:
    - **Gmail**: 1-tap "Summarize Unread Threads" and "Voice Draft Reply".
    - **Google Calendar**: Next meeting card with countdown and 1-tap Google Meet join.
    - **Slack**: 1-tap status switch ("Focusing", "In Meeting", "Standby") and voice channel dispatcher.
    - **Linear / GitHub**: Quick issue capture and PR status check.
    - **n8n Automation**: Trigger custom n8n webhook pipelines directly from phone buttons.

### Pillar 3: Remote Push-Notification Trust Gate (1-Tap Mutating Approvals)
- **Problem**: The desktop agent halts when an automated task requires approval (e.g. sending a Slack message, deleting a file, executing a shell command), blocking workflow if the user is away from desk.
- **Solution**:
  - High-priority push notification sent to Android phone: *"Miss Minutes requests approval: [Tool: gmail_send_message] to 'dev-team@company.com'"*.
  - Rich interactive notification & modal in mobile app:
    - Displays parameter diff, danger severity, and target resource.
    - "Approve" (with biometric/haptic confirmation) or "Decline".
    - Instant resumption of desktop execution pipeline upon approval.

### Pillar 4: Remote Trackpad & Desktop Voice Summoner
- **Problem**: Controlling presentation screens or summoning Miss Minutes from across the room is awkward with a mouse.
- **Solution**:
  - **Air Mouse / Trackpad Mode**: Phone screen acts as an ultra-low-latency trackpad with two-finger scroll and tap-to-click.
  - **Remote Summon Button**: 1-tap on mobile avatar morphs the desktop circle into Miss Minutes instantly.
  - **"Show Me" Voice Guidance**: Speak into phone *"Miss Minutes, where do I configure webhook keys?"* -> Desktop companion flies directly to the input field on the PC.

### Pillar 5: Multimodal Camera Vision Node
- **Problem**: Desktop PC cannot easily see physical whiteboards, error codes on secondary devices, or handwritten notes.
- **Solution**:
  - In-app camera scanner in Mobile Chat:
    - Point camera at physical whiteboard, error screen, or document.
    - Image is optimized and streamed to desktop host's multimodal vision model (Llama 3.2 Vision / Gemini).
    - Extracted action items are immediately populated into desktop Time Stream and Memory Vault.

### Pillar 6: Android Home Screen Glanceable Widget
- **Problem**: Accessing companion information requires opening the full application.
- **Solution**:
  - Native Android AppWidget (`GlanceWidget`):
    - Compact retro clock face of Miss Minutes with real-time expressions matching system state.
    - Next upcoming scheduled task and proactive notification counter.
    - 1-tap mic icon for instant voice query recording.

---

## 3. Implementation Plan & Milestones

| Milestone | Feature | Key Files | Complexity |
|:---|:---|:---|:---|
| **Phase 5.1** | Remote Trust Gate Approvals | `mobile/src/components/ApprovalCard.tsx`, `server/trust.ts` | Medium |
| **Phase 5.2** | Quick Action Deck (Nod & Composio) | `mobile/src/components/IntegrationsDeck.tsx`, `mobileClient.ts` | Medium |
| **Phase 5.3** | Remote Desktop Pointing Mirror | `mobile/src/components/CuaStreamViewer.tsx`, `mobile-api.ts` | High |
| **Phase 5.4** | Camera Vision Node | `mobile/src/components/CameraVisionModal.tsx`, `mobileClient.ts` | Medium |
| **Phase 5.5** | Android Home Screen Widget | `mobile/android/app/src/main/java/.../WidgetProvider.kt` | High |
