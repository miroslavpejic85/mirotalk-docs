---
title: MiroTalk LK Features
description: Explore MiroTalk LK features: HD video, screen sharing, whiteboard, chat, reactions, host controls, recording, captions, backgrounds, PWA, and 19 languages.
---

# MiroTalk LK features

- 🎥 Video & 🎙️ audio with simulcast, adaptive stream and dynacast
- 🖥️ Screen sharing (with tab/system audio) shown in a spotlight layout
- 🎞️ Share a video file (**More options → Share a video file**): it plays in your browser and goes out as your screen share, with its sound, so everyone watches it together; it stops when the video ends, or when you stop it with **More options → Stop the video file** or the screen share button (**Stop sharing**)
- ✏️ Draw on a screen share: everyone's pointer with their name and freehand strokes in their own colour, gone after a few seconds
- 📌 Pin anyone (or a screen share) to the spotlight, and switch between grid and speaker view (remembered); the host can put someone in the spotlight **for everyone**
- 👥 Participants panel with live mic/camera status for everyone
- 💬 Real-time chat (LiveKit text streams, `lk.chat` topic) with private messages, file sharing (image previews), _Download chat_, unread badge, links and soft chimes for new messages and people joining or leaving (can be muted in Settings)
- 📝 Private notes during the meeting (bold, italic, underline, strikethrough, lists), kept only in your browser, with copy and download
- 👀 Lobby with camera preview, mic/cam toggles, a microphone check (the mic icon fills up green with your voice, listened to in the browser only) and remembered preferences. The password and end-to-end encryption fold under _Security options_, which opens by itself for a link with an encryption key or when a join needs them
- 📶 Network check in the lobby (_Test your connection_): about 10 seconds with LiveKit's `ConnectionCheck` in a throwaway room shows whether the server is reachable, how audio and video get there (direct UDP, TCP or a TURN relay) and the upload speed, delay and packet loss, with hints when UDP or TURN is blocked. When the server has a TURN relay, it is always tried too, so a broken one shows up even on networks that don't need it. Check rooms are left out of webhooks and metrics
- Choose **Copy diagnostic report** after the connection test finishes to share its results with support. If the test stops early, the report includes the available results and marks missing measurements. Starting a new test clears the previous report.
- ⚙️ Device settings (camera, microphone, speaker + test sound) in the lobby and during the meeting
- 🌄 Virtual backgrounds (blur or one of 12 images) and AI noise suppression, powered by [Longpipe](https://github.com/sb2702/longpipe)
- 📉 [Data saver](#data-saver) for slow or metered connections: video from others in low quality or off, your own video hidden from you, and a one-click hint when your connection gets poor
- 🏠 Optional home page at `/` (`LANDING_ENABLED=true`), in both themes and all 19 languages: start a meeting, join by a meeting name or invite link, and read about the features, self-hosting and the FAQ; leaving a meeting, or clicking the logo in the lobby, goes back to it. Winter snow and a Santa hat from December 1 to January 6 (`LANDING_SNOW=false` turns them off). `LANDING_PRICING=true` adds the license prices
- 🔗 One-click invite links (`/?room=my-room`), with a "Your meeting's ready" card to share them when the host starts a meeting (including a QR code to join from a phone)
- 📅 _Invite people_ (the Invite button in the meeting, the "Your meeting's ready" card, or _Schedule for later_ in the lobby without joining): the meeting link with copy and QR code, plus Add to calendar & send invitation. Pick the title, date, start time, duration and time zone, then download an `.ics` file, open a prefilled Google Calendar or Outlook event, copy the invitation, or email it to participants through your own email app (nothing is sent by the server). Without host sign-in, a meeting scheduled for later reminds you that whoever joins first becomes the host
- 👑 Host controls: the first person in a room is the host and can mute or remove participants (one or everyone), make others **co-host** or **hand the host role over**
- ✋ Raise hand: raised hands show on video tiles and at the top of the People panel (in the order raised); the host is notified and can lower them
- 🎉 Emoji reactions that float over the meeting with the sender's name
- 🪟 Picture-in-picture: the meeting pops out into a small floating window when you switch tabs (Document Picture-in-Picture), or with the PiP button
- 📲 Installable app (PWA): install it on desktop or a phone from the browser for its own window and a dock / home screen icon, without an app store, see [Installable app](#installable-app-pwa)
- 🎨 Your own branding when self-hosting: name, lobby tagline and logo from `.env` (`BRAND_NAME`, `BRAND_TAGLINE`, `BRAND_LOGO`), see [Branding](deployment.md#branding)
- 🚪 Waiting room: guests ask to join and the host lets them in or turns them away (from a pop-up or the People panel)
- 🎙️ Webinar mode (optional, per meeting): people who join watch, chat and raise their hand as view-only attendees while hosts and invited speakers are on stage; hosts bring attendees on stage or move them back to the audience, see [Webinar mode](host-controls.md#webinar-mode)
- 🛡️ Moderation: the host can have people join muted or with their camera off, and let only hosts share their screen, chat, send private messages, draw on shared screens or draw on the whiteboard
- 🔑 Room passwords: lock a room when starting it, or lock/unlock it any time during the meeting
- 🔒 Meeting lock: hosts and co-hosts lock a running meeting with a switch in **Room access**, so nobody new can join until they unlock it (an orange _Locked_ tag shows it)
- 🔐 End-to-end encryption (optional, per meeting): turned on in the lobby when starting a meeting; audio, video, chat, files and the whiteboard are encrypted in the browsers with a key that is only in the invite link's fragment (`#key=...`), never sent to the server. Recording on the server, live streaming and captions are unavailable while it's on, see [End-to-end encryption](host-controls.md#end-to-end-encryption-optional)
- 🪪 Host sign-in (optional): only signed-in hosts can start meetings, with shared passwords (`HOST_USERS`) and/or **single sign-on** through any OpenID Connect provider (Google, Microsoft Entra ID, Keycloak...) limited to the emails or domains you allow, showing their profile picture in meetings; guests never need an account, see [Host sign-in](host-controls.md#host-sign-in-optional)
- ⏱️ Meeting timer in the header (the same for everyone), and an optional time limit per meeting (`MAX_MEETING_MINUTES`) with a countdown and warnings before it ends, see [Meeting time limit](host-controls.md#meeting-time-limit-optional)
- ⏺️ Recording: the host records the whole meeting on the server (LiveKit Egress, optional) or in their own browser (kept on their device or uploaded while / after recording), saved locally or to S3; everyone sees a REC badge
- 📡 Live streaming (optional): the host streams the meeting to YouTube, Twitch, Facebook or any RTMP / RTMPS server through LiveKit Egress, alongside a recording or not; everyone sees a LIVE badge, see [Live streaming](streaming.md)
- 🖍️ Whiteboard: the host opens a shared [Excalidraw](https://excalidraw.com) board for everyone, which takes the stage's place with the videos beside it. Everyone draws shapes, arrows, text, freehand and images and sees each other's pointers, and can export it as PNG / SVG. It's synced over LiveKit (no extra server) and people who join later get the whole board; anyone can hide it for themselves, see [Whiteboard](host-controls.md#whiteboard)
- 💬 Live captions (optional): a LiveKit Agents worker transcribes everyone with **self-hosted Whisper** or a cloud service (OpenAI, Deepgram) and shows captions with the speaker's name
- ✨ AI meeting summary (optional): when captions are turned off, a summary with action items is posted in the chat, written by any OpenAI-compatible LLM (cloud or a self-hosted Ollama), and sent with the transcript to the `transcript.ready` webhook
- 🌍 Translated captions (optional): everyone reads captions in their own UI language, each finished line translated by the same LLM once per language in use
- 🧩 Embed API: a site showing meetings in an iframe joins, leaves, and turns the microphone and camera on or off with `postMessage`, and hears who comes and goes, see [Embed API](integration.md#embed-api)
- 🛟 Support widget for your website (`/widget.js`): a "Need help?" card whose Audio call, Video call and Join buttons start a call with your team, inside the widget or in a new tab, and can show whether someone is online, see [Support widget](integration.md#support-widget)
- 🔔 Webhooks (optional): signed `room.started`, `room.ended`, `recording.started`, `recording.finished` and `stream.finished` events to integrate with other systems
- 🛠️ Admin API (optional): your own server makes join links for hosts and guests, lists the running meetings and who is in them, changes their settings, removes or mutes people, records and ends meetings, without joining, and downloads and deletes recordings, with a page to try it, an OpenAPI file and examples in PHP, JavaScript and Python, see [Admin API](api.md#admin-api)
- 🟢 Active speaker highlight, mute indicators, connection quality, reconnect status
- **More → Stats** shows what your browser sends from your microphone and camera and receives from each participant. Use it during a call to check bitrate, codec, packet loss and video frame dimensions. Values refresh every two seconds while the panel is open. An unavailable value means the browser has no measurement yet. Press **Esc** to close the panel and stop sampling.
- 🤫 "You're muted" reminder when you talk with your microphone muted
- 🌍 19 languages (English, Spanish, Brazilian Portuguese, French, German, Italian, Dutch, Polish, Russian, Ukrainian, Turkish, Arabic with a right-to-left layout, Hindi, Bengali, Indonesian, Vietnamese, Simplified Chinese, Japanese, Korean), picked from the browser or chosen in the lobby / Settings
- 🔄 Switch camera on phones and tablets: one button (in the lobby and during the meeting) flips between the front and back camera
- 📱 Responsive UI for desktop and mobile, keyboard shortcuts (`Ctrl/⌘+D` mic, `Ctrl/⌘+E` camera, `Ctrl+Alt+H` raise hand), and push-to-talk: while muted, hold `Space` to talk
- ♿ Accessible: screen-reader labels, keyboard focus that never gets lost in dialogs and panels, WCAG AA colour contrast, and support for _Increase contrast_ and Windows High Contrast (see [Accessibility](#accessibility))
- 🔒 Helmet CSP & security headers, rate-limited token endpoint, input validation, non-root Docker image

Hosts and room access are covered in [Host controls & room access](host-controls.md); the optional services in [Recording](recording.md), [Live streaming](streaming.md), [Live captions](captions.md) and [Webhooks](webhooks.md).

## Layout, reactions & muted reminder

![Speaker view with the active speaker in the spotlight and everyone else in a strip](../images/mirotalk-lk/meeting-speaker-view.webp)

- **Pin** (📌 on a tile, on hover) puts that person or screen share in the spotlight, for you only. Without a pin, the host's [spotlight for everyone](host-controls.md#spotlight-for-everyone) and then screen shares take the spotlight.
- **Speaker view** (layout button in the controls) shows the person who spoke last big and everyone else in a strip; **grid view** shows everyone the same size. The choice is remembered in the browser.
- **Small tiles** (the strip beside a screen share or the whiteboard, a crowded grid, phones) fold their buttons into one **⋯ menu** in the top corner, so they don't overlap or cover the video; buttons that are on (pinned, spotlight, drawing) stay in sight.
- **Draw on a screen share** (✏️ on a screen share tile, on hover; always shown on touch screens) turns your pointer into a pen for that screen share: everyone in the meeting, the person sharing included, sees your pointer with your name and what you draw (mouse, pen or finger), in your colour. Strokes fade about 3 seconds after you finish them, so there's nothing to clear. While the pen is on, double-clicking doesn't go fullscreen; click ✏️ again or press `Esc` to put it away. Positions are sent as fractions of the shared video over LiveKit data messages, so they land on the same spot whatever each person's window size; nothing is stored, so people who join later only see new drawings, and drawings aren't part of recordings. The person sharing sees them on their screen share tile in the meeting (e.g. in picture-in-picture), not on top of the app they share: browsers can't draw over other apps.
- **Reactions** (😊 button) send 👍 ❤️ 😂 😮 😢 👏 🎉 🤔 to everyone over LiveKit data messages. Only those emojis are shown, and each sender is rate limited on the receiving side.
- **"You're muted"**: while your microphone is muted, its level is checked locally (on the already-open, muted microphone, so nothing new is captured or sent). If you talk for about a second, a reminder with an **Unmute** button pops up (at most every 30 s).

## Chat, private messages & files

![Chat panel with Everyone and Private tabs, an unread private message and an emoji-only message](../images/mirotalk-lk/meeting-chat.webp)

- **Everyone** and **Private** tabs keep the two apart, each with its own unread count. _Private_ lists your private chats (latest first) followed by everyone else you may write to, with a **search** to find someone quickly in a big meeting; pick a person to open your chat with them (**←** goes back to the list). You can also start one from _⋮ → Send private message_ in the **People** panel, or from the 💬 button next to the author of a message to everyone. Private messages are sent only to that person (LiveKit `destinationIdentities`). If the person leaves, their chat stays readable but you can't write to them anymore.
- **😊** in the message box opens [emoji-mart](https://github.com/missive/emoji-mart) (MIT): every emoji with categories, search, skin tones and your frequently used ones, in the UI language and theme. It's loaded the first time it's opened, and its emoji data and translations are served by the app (nothing comes from a CDN); its stylesheet is allowed in the CSP by hash only. Esc clears the search, then closes it. A message of just one to three emojis is shown big.
- **📎** sends a file (up to 25 MB) to everyone or privately, peer-to-peer over LiveKit byte streams (nothing is stored on the server). PNG, JPEG, GIF, WebP, AVIF and BMP images get a preview; everything else (including SVG and HTML) is offered only as a download, with a sanitized file name.
- **Download chat** (⬇ in the chat header) saves the conversation you saw (messages, private messages, file names, people joining and leaving) as a `.txt` file. Chat isn't stored anywhere else, so it's gone after the meeting.

## Private notes

- **Notes** (in the **⋮ More options** menu) opens a side panel for your own notes: **bold**, _italic_, underline, strikethrough, bulleted and numbered lists, undo / redo (and the usual `Ctrl/⌘+B/I/U/Z` shortcuts).
- They're private: saved as you type in this browser's `localStorage`, per room name, and never sent to the server or to anyone in the meeting. Rejoining the same room (or reloading the page) brings them back.
- Pasted or dropped content is inserted as plain text, and saved notes keep only basic formatting tags (no attributes), so nothing pasted or stored can run scripts.
- **Copy** and **Download** (`.txt`, with lists as `-` / `1.`) in the panel header take them out; **Clear** deletes them after asking (_Undo_ still brings them back while the panel is open).

## Picture-in-picture

- When you switch to another tab, Chrome (and other browsers with automatic [Document Picture-in-Picture](https://developer.chrome.com/docs/web-platform/document-picture-in-picture)) moves the meeting into a small always-on-top window with mic, camera and raise-hand buttons, and puts it back when you return. It needs the browser's _Automatic picture-in-picture_ permission, which is on by default while a site uses your camera or microphone.
- **Picture-in-picture** in the controls opens or closes it any time. The button is hidden where Document Picture-in-Picture isn't supported (Firefox, Safari).
- Video keeps playing in the window while the meeting's tab is in the background (LiveKit's adaptive stream treats it as visible).

## Installable app (PWA)

- The app can be installed like the Meet / Zoom / Teams apps, without an app store: it then opens in its own window (no address bar) with an icon in the dock, taskbar, Start menu or home screen. Meeting links still open in the browser unless the browser offers to open them in the app.
- **Chrome / Edge (desktop and Android)**: the install icon in the address bar, or _Install app_ / _Add to home screen_ in the menu. **Safari**: _File → Add to Dock_ on macOS, _Share → Add to Home Screen_ on iPhone and iPad. **Firefox** on Android: _Add to home screen_.
- It's made of the web app manifest ([`public/manifest.webmanifest`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/manifest.webmanifest): name, colours, icons in [`public/images/brand`](https://github.com/miroslavpejic85/mirotalk-lk/tree/main/public/images/brand)) and a small service worker ([`public/sw.ts`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/sw.ts), registered by [`public/js/features/pwa/pwa.ts`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/js/features/pwa/pwa.ts)). Meetings need the network, so nothing is served from a cache while online and updates show up on the next load as before. Without a connection, the app shows its own _You're offline_ page (in the language and theme last used) instead of the browser's error page, and reloads by itself when the connection is back.
- Browsers only allow installing over HTTPS (or on `localhost`), which the app needs for the camera and microphone anyway.

## Virtual backgrounds & noise suppression

**Settings** (in the lobby and during the meeting) has a **Background** picker (_None_, _Blur_ or one of the images in [`public/images/backgrounds`](https://github.com/miroslavpejic85/mirotalk-lk/tree/main/public/images/backgrounds)) and a **Noise suppression** switch. Both are remembered in the browser.

- Everything runs locally in the browser with the open-source [Longpipe](https://github.com/sb2702/longpipe) SDK (MIT), applied as LiveKit track processors via [`@longpipe/livekit`](https://longpipe.dev/docs/livekit): background matting on WebGPU (WebGL2 fallback), noise suppression with DeepFilterNet3 / RNNoise in an `AudioWorklet`. Other participants receive the processed video and audio.
- The SDK (~0.5 MB) is only downloaded once an effect is turned on. Model weights stream from `https://cdn.longpipe.dev` (allowed in the CSP), so clients need to reach it. While a model loads, and on devices without a usable GPU, the raw camera is sent.
- When noise suppression is on, the browser's built-in noise suppression is turned off for the next meeting you join.
- To add a background, drop a 1280×720 JPEG into `public/images/backgrounds/`, a 320×180 one with the same name into `thumbs/`, list it in `BACKGROUND_IMAGES` in [`public/js/features/media/effects.ts`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/js/features/media/effects.ts) and name it in `background.images` of every `public/locales/<language>/settings.json`.
- Users can also **upload their own images** (JPG, PNG or WebP up to 10 MB, at most 6). They're resized to 1280×720 in the browser and kept in its IndexedDB, never sent to the server; the ✕ on a thumbnail deletes it.
- `snowy-forest.jpg` comes from the [Longpipe demo](https://longpipe.dev/demo); the other images were AI-generated for this project.

## Data saver

For slow or metered connections (mobile data, weak Wi-Fi), **Settings** (in the lobby and during the meeting) has a **Data saver** section. It's off by default, only affects you, and is remembered in the browser.

- **Video from others**: _Best quality_ (the default: each video at the size of its tile), _Low quality_ (never more than the smallest simulcast layer) or _Off_ (no video from others at all, only their sound; their tiles show their initials with _Video paused to save data_). Screen shares always show, at full quality. Video uses far more data than audio, so _Off_ saves the most.
- **Hide my own video**: your tile shows your initials instead of your camera (_Self view hidden_). Others still see you; it saves your device's CPU and battery, and spares you from watching yourself.
- When your own connection gets poor while you still receive video, a hint offers **Turn off video** in one click, once a meeting. You can turn video back on in Settings at any time.
- It uses LiveKit's subscriptions: video turned off is unsubscribed, so the server stops sending it, and low quality caps the simulcast layer the server sends you. The video you send is unchanged.

## Languages

The UI is available in English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Русский, Українська, Türkçe, العربية, हिन्दी, বাংলা, Bahasa Indonesia, Tiếng Việt, 简体中文, 日本語 and 한국어.

- The language comes from `?lang=<code>` in the link (for that visit), the language last picked in the **language selector** (top of the lobby, or **Settings** during a meeting, remembered in the browser), or the browser's preferred languages (`es-MX` → Spanish, `zh-CN` → Simplified Chinese, `pt-PT` → Brazilian Portuguese...). Anything else falls back to English.
- Switching language takes effect immediately, also in a meeting: buttons, tooltips, the People list, chat, dialogs and notifications follow without reloading.
- Arabic switches the page to a right-to-left layout (`<html dir="rtl">`); the CSS uses logical properties so panels, badges and menus mirror correctly.
- Times, durations, counts and file sizes are formatted with the browser's `Intl` API for the selected language. Server error messages arrive in the same language (see [HTTP API](api.md)).
- Translations are plain JSON files, so adding a language needs almost no code changes: see [Development → Translations](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/development.md#translations-i18n).

## Dark & light theme

- The app follows the system's dark / light setting (`prefers-color-scheme`), and switches live when it changes.
- The ☀️ / 🌙 button (top right in the lobby and in a meeting) switches between them; the choice is remembered in the browser and wins over the system setting from then on. A small blocking script ([`public/js/theme-init.ts`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/js/theme-init.ts)) sets the theme before the page renders, so it never flashes in the other one.
- Video tiles keep their dark name labels and buttons in both themes. The colours are the tokens in [`public/css/base.css`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/css/base.css) (`:root` for dark, `:root[data-theme='light']` for light).

## Accessibility

- **Screen readers**: every icon button has a translated name (decorative icons are hidden), toggles report their state (`aria-pressed`), and each video tile is a group named after its person with labelled mute, hand and connection-quality indicators. Unread chat messages and other people's raised hands are part of the Chat / People button names; captions, chat messages, reconnecting and other notices are announced through live regions.
- **Keyboard focus**: dialogs (Settings, Room access, Host sign in, confirmations) put focus on their first useful field and give it back to the button that opened them when they close, falling back to the menu's button when that button was in a menu that has closed since (e.g. the **More** menu on small screens). Side panels take focus when they open and return it to their button when they close, so `Tab` continues right where you were. `Esc` closes only the topmost dialog, menu or panel.
- **Colour contrast**: text meets WCAG AA (4.5:1) and control outlines, focus rings and switches 3:1 in both the dark and the light theme. [`test/contrast.test.ts`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/test/contrast.test.ts) checks the themes' colour tokens in [`public/css/base.css`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/css/base.css), so a new colour that fails is caught in CI.
- **High contrast**: with the system's _Increase contrast_ setting (`prefers-contrast: more`) the dark theme switches to a black background and the light theme to a white one, with stronger text (7:1) and outlined controls. In Windows High Contrast and other forced-colour modes, buttons get outlines and on / selected / speaking states use the system highlight colour instead of backgrounds that the mode removes ([`public/css/accessibility.css`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/css/accessibility.css)).
