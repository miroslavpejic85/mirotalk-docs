---
title: MiroTalk LK Integration
description: Embed MiroTalk LK meetings in your website or app with an iframe, control them with the postMessage Embed API, prefill the lobby from a link, or add a support widget that starts a call with your team.
---

# MiroTalk LK integration

Put MiroTalk LK meetings into your own website or web app: in an [iframe](#iframe) that your page can control with the [Embed API](#embed-api), from [links that prefill the lobby](#lobby-links), or with a [support widget](#support-widget) that starts a call with your team.

## Iframe

By default only the app's own site can show it in an `<iframe>`. To put meetings into another web app, allow that app's origin (exact `scheme://host[:port]`, comma-separated, `https://` in production):

```bash
EMBED_ALLOWED_ORIGINS=https://app.example.com,https://crm.example.com
```

A leading `*.` allows every subdomain of a site, for apps that show the iframe from a host that changes. CodePen, for example, runs each preview on a new `*.codepen.dev` host, inside `codepen.io`, and every page above the iframe must be allowed:

```bash
EMBED_ALLOWED_ORIGINS=https://codepen.io,https://*.codepen.dev
```

The origins are added to the Content-Security-Policy's `frame-ancestors`. `X-Frame-Options` is left out because it can't list origins. In the other app, let the iframe use the camera, microphone and screen sharing:

```html
<iframe
    src="https://meet.example.com/?room=team-sync"
    allow="camera; microphone; display-capture; fullscreen; autoplay; clipboard-write"
    style="width: 100%; height: 720px; border: 0"
></iframe>
```

Try it live: the [MiroTalk LK iframe demo on CodePen](https://codepen.io/editor/Miroslav-Pejic/pen/01a27fee-8a1a-7a72-8524-13063d191dbd).

Guests can join as usual. Host sign-in (`HOST_USERS` / OIDC) uses a `SameSite=Lax` cookie, which browsers don't send inside an iframe on another site, and most sign-in providers can't be shown in an iframe. So meetings that need a signed-in host should be started outside the iframe.

## Embed API

A page showing the meeting in an iframe can control it with [`postMessage`](https://developer.mozilla.org/docs/Web/API/Window/postMessage): join, leave, turn the microphone and camera on or off, and hear what happens in the meeting. Only the sites that may show the app in an iframe (`EMBED_ALLOWED_ORIGINS`, or the app's own) can use it.

Commands, posted to the iframe:

| Command                                          | What it does                                                                                    |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `{ type: 'mirotalk:join' }`                      | Joins from the lobby, like its Join button (passwords, the waiting room and host sign-in apply) |
| `{ type: 'mirotalk:leave' }`                     | Leaves the meeting. Always answered with `mirotalk:left`, also when not in it                   |
| `{ type: 'mirotalk:set-microphone', on: false }` | Turns your microphone off (`on: true`: on) in the meeting, like its button                      |
| `{ type: 'mirotalk:set-camera', on: false }`     | Turns your camera off (`on: true`: on) in the meeting, like its button                          |

Events, posted to your page:

| Event                         | Fields                                                          | When                                                   |
| ----------------------------- | --------------------------------------------------------------- | ------------------------------------------------------ |
| `mirotalk:ready`              |                                                                 | The app has loaded and takes commands                  |
| `mirotalk:joined`             | `room`, `identity`, `name`, `participants` (`identity`, `name`) | You joined; `participants` were already in the meeting |
| `mirotalk:left`               |                                                                 | You left, were removed, or the meeting ended           |
| `mirotalk:participant-joined` | `identity`, `name`                                              | Someone joined                                         |
| `mirotalk:participant-left`   | `identity`, `name`                                              | Someone left                                           |
| `mirotalk:media-changed`      | `microphone`, `camera`, `screen` (`true` or `false`)            | Your microphone, camera or screen share went on or off |

```html
<iframe
    id="meeting"
    src="https://meet.example.com/?room=team-sync&name=Alex"
    allow="camera; microphone; display-capture; fullscreen; autoplay; clipboard-write"
></iframe>
<button id="mute">Mute</button>
<script>
    const ORIGIN = 'https://meet.example.com';
    const meeting = document.getElementById('meeting');
    const send = (command) => meeting.contentWindow.postMessage(command, ORIGIN);

    window.addEventListener('message', (e) => {
        if (e.source !== meeting.contentWindow || e.origin !== ORIGIN) return;
        if (e.data.type === 'mirotalk:ready') send({ type: 'mirotalk:join' });
        if (e.data.type === 'mirotalk:participant-joined') console.log(`${e.data.name} joined`);
    });
    document.getElementById('mute').onclick = () => send({ type: 'mirotalk:set-microphone', on: false });
</script>
```

Post commands to the meeting's origin, and check `e.source` and `e.origin` on events, so only your iframe is listened to. Joining with a command, like `join=1` in the [link](#lobby-links), waits until the iframe is on screen, so the browser asks for the camera and microphone when people can see why. Screen sharing can't be started by a command: browsers only allow it from a click in the meeting. A ready-to-try page is in the repository: [`examples/embed.html`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/examples/embed.html), with the steps to run it on `localhost` at its top.

## Lobby links

A meeting link can fill in the lobby for the person who opens it:

| Parameter     | Example     | What it does                                                                                       |
| ------------- | ----------- | -------------------------------------------------------------------------------------------------- |
| `room`        | `team-sync` | The meeting to join                                                                                |
| `name`        | `Alex`      | Fills in the name (up to 32 characters)                                                            |
| `mic` / `cam` | `0` or `1`  | Starts with the microphone / camera off or on, for this visit only (the saved choices don't change) |
| `join`        | `1`         | Joins right away, without the Join button. Only inside an iframe (see below)                       |

```text
https://meet.example.com/?room=support&name=Alex&mic=1&cam=0
```

`join=1` only works when the app is shown in an iframe, which only the sites in `EMBED_ALLOWED_ORIGINS` (or the app's own) can do. A link opened on its own always stops at the lobby: anyone can send a link, and joining someone's meeting with your camera on shouldn't take just a click. Passwords, the waiting room and host sign-in apply as usual.

If your app knows who the teacher and the students (or the agent and the customer) are, let your server make [join links](api.md#join-links) instead: they say who is the host, so a guest who comes first never becomes it.

## Support widget

![A "Need help?" support widget with Audio call, Video call and Join buttons in the corner of a website](../images/mirotalk-lk/widget.webp){ .product-shot }

Add a "Need help?" card to your website: visitors start an audio or video call with your team in one click. Load the script and put the widget's settings on an element:

```html
<!doctype html>
<html>
    <head>
        <script src="https://meet.example.com/widget.js"></script>
    </head>
    <body>
        <!-- your page -->
        <div
            data-mirotalk-auto
            data-room="support"
            data-theme="dark"
            data-position="bottom-right"
            data-check-online="true"
            data-buttons="audio,video,join"
            data-heading="Need help?"
            data-subheading="Talk to our team in a call, right from this page."
        ></div>
    </body>
</html>
```

Replace `meet.example.com` with your MiroTalk LK server. A ready-to-try page is in the repository: [`examples/widget.html`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/examples/widget.html), with the steps to run it on `localhost` at its top. The widget uses the same constructor and `data-*` attributes as the [MiroTalk SFU widget](../mirotalk-sfu/integration.md#widgets-integration), so a page can switch by changing the script's address.

### How calls open

- **Audio call** joins with the microphone on and the camera off, **Video call** with both on, and **Join** opens the lobby to choose.
- When your site may show the app in an iframe (it's listed in `EMBED_ALLOWED_ORIGINS`, or it's the app's own site), the call opens **inside the widget** and joins right away. On small screens it fills the screen. The call bar has buttons to open it in a new tab, minimize it and end it.
- Otherwise the call opens the lobby **in a new tab**, with the name, microphone and camera already chosen; the visitor clicks Join there. Set `data-open="iframe"` or `"window"` to always use one or the other.

### Show when your team is online

With `data-check-online="true"`, the widget shows _We are online_ while a host or co-host is in the room, and _We are offline_ (its buttons turned off) while nobody is. It checks again every 30 seconds. For privacy the server only answers for the rooms you list:

```bash
WIDGET_ONLINE_ROOMS=support,sales
```

Your team joins that room (e.g. `https://meet.example.com/?room=support`) as its host, or as co-hosts. Without `data-check-online`, the widget shows `data-is-online` (online by default).

### Attributes

| Attribute            | Default        | Description                                                                                                                   |
| -------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `data-mirotalk-auto` | –              | Starts a widget for this element when the page loads                                                                          |
| `data-domain`        | the script's   | Your MiroTalk LK server, e.g. `meet.example.com` or `https://meet.example.com`                                                |
| `data-room`          | `random`       | The room to call. `random` gives each visitor a room of their own. Letters, numbers, `-` and `_` only                         |
| `data-name`          | –              | The visitor's name; without it, they type it in the lobby                                                                     |
| `data-theme`         | `dark`         | `dark` or `light`                                                                                                             |
| `data-widget-state`  | `normal`       | How it starts: `normal`, `minimized` (a round button) or `closed`                                                             |
| `data-position`      | `bottom-right` | `bottom-right`, `bottom-left`, `top-right` or `top-left`                                                                      |
| `data-draggable`     | `false`        | `true` lets visitors move it by its title bar                                                                                 |
| `data-open`          | `auto`         | Where calls open: `auto`, `iframe` or `window` (see [How calls open](#how-calls-open))                                        |
| `data-check-online`  | `false`        | `true` asks the server whether your team is in the room (see [above](#show-when-your-team-is-online))                         |
| `data-is-online`     | `true`         | Online or offline, without `data-check-online`                                                                                |
| `data-expert-images` | –              | Comma-separated `https://` URLs of your team's photos                                                                         |
| `data-buttons`       | all            | Comma-separated buttons to show: `audio`, `video`, `join`                                                                     |

Every text can be replaced, for example in your site's language:

| Attribute           | Default                                            |
| ------------------- | -------------------------------------------------- |
| `data-heading`      | Need help?                                         |
| `data-subheading`   | Talk to our team in a call, right from this page.  |
| `data-connect-text` | Connects in a few seconds                          |
| `data-online-text`  | We are online                                      |
| `data-offline-text` | We are offline                                     |
| `data-powered-by`   | Powered by MiroTalk                                |
| `data-audio-text`   | Audio call                                         |
| `data-video-text`   | Video call                                         |
| `data-join-text`    | Join                                               |
| `data-minimize-text` / `data-close-text` / `data-pop-out-text` / `data-end-text` | Minimize / Close / Open in a new tab / End call (button labels for screen readers) |

An empty subheading, connect text or powered-by text leaves that line out.

### JavaScript

The same settings, from your own script:

```html
<script src="https://meet.example.com/widget.js"></script>
<script>
    const widget = new MiroTalkWidget('meet.example.com', 'support', 'Guest', {
        theme: 'light',
        widgetState: 'normal',
        open: 'auto',
        supportWidget: {
            position: 'bottom-left',
            draggable: true,
            expertImages: ['https://example.com/team/ana.jpg', 'https://example.com/team/ben.jpg'],
            buttons: { audio: true, video: true, join: false },
            checkOnlineStatus: true,
            isOnline: true,
            customMessages: {
                heading: 'Talk to sales',
                onlineText: 'Our team is here',
                offlineText: 'Back tomorrow at 9:00',
            },
        },
    });
</script>
```

The arguments are the server, the room and the visitor's name (all optional). The options use the names above in camelCase (`customMessages` holds the texts: `heading`, `subheading`, `connectText`, `onlineText`, `offlineText`, `poweredBy`, `audioText`, `videoText`, `joinText`...). The widget has these methods:

| Method       | What it does                                              |
| ------------ | --------------------------------------------------------- |
| `show()`     | Opens the card (or the call in progress)                  |
| `minimize()` | Shrinks it to a round button; a call keeps going          |
| `close()`    | Hides it, ending a call in it; `show()` brings it back    |
| `destroy()`  | Removes it from the page                                  |

### Sites with a Content-Security-Policy

If your site sends a `Content-Security-Policy`, allow your MiroTalk LK server in `script-src` (the script), `connect-src` (the online check and the iframe check) and `frame-src` (calls inside the widget). The widget's styles don't need `style-src`.

## Next steps

- [Configuration reference](configuration.md#embedding)
- [HTTP API](api.md)
- [Webhooks](webhooks.md): know when a support call starts and ends (`room.started`, `room.ended`)
