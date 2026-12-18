---
title: MiroTalk LK Room Links
description: Send people straight to a MiroTalk LK meeting with a link that sets the room, display name, microphone, camera, and language.
---

# Joining Room Options

---

**URL**: `https://YOUR-DOMAIN-NAME/?room=test&name=mirotalklk&mic=1&cam=0`

**Description**: Open a meeting's lobby with the room, display name, microphone and camera already set. The person only has to press **Join**.

---

## Parameters

| Params | Type    | Description                                                                                                       |
| ------ | ------- | ----------------------------------------------------------------------------------------------------------------- |
| `room` | string  | The meeting to join: up to 64 letters, digits, `-` or `_`.                                                           |
| `name` | string  | Display name, up to 32 characters.                                                                                |
| `mic`  | boolean | Start with the microphone on (`1`) or off (`0`). Applies to this visit only; the saved choice doesn't change.     |
| `cam`  | boolean | Start with the camera on (`1`) or off (`0`). Applies to this visit only; the saved choice doesn't change.         |
| `lang` | string  | Interface language, e.g. `en`, `it`, `de`.                                                                        |
| `join` | boolean | `1` joins right away, without the Join button. Only works inside an [iframe](integration.md#iframe) (see below). |

---

> **Important:** Replace `YOUR-DOMAIN-NAME` with your actual MiroTalk LK server URL.

> **Note:** A link opened on its own always stops at the lobby, even with `join=1`: anyone can send a link, and joining someone's meeting with your camera on shouldn't take just a click. `join=1` only works when the app is shown in an iframe, which only the sites in `EMBED_ALLOWED_ORIGINS` (or the app's own) can do.

> **Note:** Room passwords, the waiting room and host sign-in apply as usual. For end-to-end encrypted meetings, keep the `#key=...` fragment at the end of the link; see [Host controls](host-controls.md).

Embedded example that joins straight away:

```html
<iframe
    src="https://YOUR-DOMAIN-NAME/?room=support&name=Alex&mic=1&cam=0&join=1"
    allow="camera; microphone; display-capture; fullscreen; clipboard-write; autoplay"
    style="width: 100%; height: 720px; border: 0"
></iframe>
```

For the iframe setup and the postMessage Embed API, see [MiroTalk LK integration](integration.md).
