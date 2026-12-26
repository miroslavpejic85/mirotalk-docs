---
title: MiroTalk LK HTTP API
description: Use the MiroTalk LK HTTP API for LiveKit access tokens, host actions, waiting room decisions, webhook endpoints, and the admin API for other servers.
---

# MiroTalk LK HTTP API

The API behind the MiroTalk LK app, for your own client or integration. To manage meetings from another server (an LMS, a CRM, your own dashboard), use the [Admin API](#admin-api).

| Group | What it's for |
| --- | --- |
| [Join a meeting](#join-a-meeting) | LiveKit tokens, the waiting room as a guest, the lobby's checks |
| [Host sign-in](#host-sign-in) | Username and password, single sign-on |
| [Host controls](#host-controls) | Participants, roles, locks, moderation, spotlight, webinar mode, whiteboard |
| [Waiting room](#waiting-room) | See who is waiting, let them in or turn them away |
| [Recording](#recording) | On the server or in the host's browser, with uploads |
| [Live streaming](#live-streaming) | Stream to an RTMP platform |
| [Live captions](#live-captions) | Turn captions on or off |
| [Raised hand and attendance](#raised-hand-and-attendance) | Your own hand, who joined and left |
| [Incoming webhooks](#incoming-webhooks) | What LiveKit and the captions agent send to the app |
| [Health and metrics](#health-and-metrics) | Healthchecks, Prometheus |
| [Admin API](#admin-api) | Join links, running meetings and saved recordings, for other servers |

## Basics

### Authentication

| Endpoints | `Authorization` header |
| --- | --- |
| `/api/host/*` | `Bearer <caller's LiveKit token>`. The caller must be in the meeting with the right role |
| `/api/hand` | `Bearer <caller's LiveKit token>`, any participant |
| `/api/attendance` | `Bearer <LiveKit token>` of the meeting you are in or just left, as host or co-host |
| `/api/recordings/*` | `Bearer <upload token>`, from [`recording/client/start`](#record-in-the-browser) |
| `/api/admin/*` | `Bearer <ADMIN_API_KEY>`, see [Admin API](#admin-api) |
| `/metrics` | `Bearer <METRICS_TOKEN>`, when that is set |

The role is the server-set `role` participant attribute: `host` or `cohost`. Webinar attendees have the server-set `attendee` attribute instead, until they're brought on stage.

### Names

- **Room names:** 1–64 chars of `A-Z a-z 0-9 - _`.
- **Display names:** sanitized and limited to 32 chars.

### Errors

Errors are JSON:

```json
{
  "error": "This room is locked. Enter the password to join.",
  "code": "PASSWORD_REQUIRED"
}
```

- `code` is only there for some errors. It's the same in every language, so match on it, never on `error`.
- `error` is a message for people, in the language of the request's `Accept-Language` header (one of the [supported languages](features.md#languages), English otherwise; the browser client sends its UI language).
- `requestId` is added for unexpected server errors (`500`).

Every `/api` answer has an `X-Request-Id` header (a proxy's own `X-Request-Id` is kept); it's in the request log too. Data messages, webhooks and LiveKit signaling carry no translated text.

In the tables below, `?` after a field means it's optional.

## Join a meeting

| Method | Path | Description |
| --- | --- | --- |
| `POST` | [`/api/token`](#post-apitoken) | Get a LiveKit token to join or start a meeting |
| `GET` | `/api/rooms/:room` | Whether guests can join now → `{ started }` (polled by waiting guests) |
| `POST` | [`/api/knock`](#post-apiknock) | Ask whether the host has let you in |
| `POST` | `/api/knock/cancel` | Stop waiting. Body `{ "knock" }` |
| `POST` | `/api/connection-check` | A token for the lobby's network check → `{ url, token }`. It's short-lived and may only publish a camera track in a throwaway `netcheck.*` room of its own |
| `GET` | [`/api/widget`](#get-apiwidget) | What the support widget may show |

### `POST /api/token`

Gives a browser what it needs to join a meeting. Only `name` and `room` are required:

```json
{ "name": "Alice", "room": "team-sync" }
```

| Field | Description |
| --- | --- |
| `name`, `room` | Who joins, and which meeting |
| `password` | The room password, for locked rooms |
| `hostKey` | The meeting's host key, to join as its host |
| `identity` | The tab's previous session. Lets the host resume it, and lets anyone try again while their last token's session hasn't connected yet (they keep that identity) |
| `ticket` | From a [join link](#join-links): whether they join as host or guest |

These only count when the request **starts a new meeting**:

| Field | Description |
| --- | --- |
| `waitingRoom` | `true` turns the waiting room on |
| `webinar` | `true` turns [webinar mode](host-controls.md#webinar-mode) on |
| `moderation` | The [moderation settings](#moderation-settings) that are on, e.g. `{ "chatOff": true }` |
| `e2ee` | `true` makes the meeting [end-to-end encrypted](host-controls.md#end-to-end-encryption-optional) (the key never leaves the browser) |

**Response**

```jsonc
{
  // Connect to LiveKit with these
  "url": "wss://livekit.example.com",
  "token": "eyJ…",

  "identity": "alice-1a2b3c4d",
  "name": "Alice",
  "room": "team-sync",
  "isHost": true,
  "hostKey": "…",           // only when there is a new one for you
  "locked": false,          // the room has a password
  "attendee": false,        // joined a webinar view-only
  "e2ee": false,            // end-to-end encrypted

  // What this meeting can use
  "recording": true,        // the server records
  "streaming": true,        // hosts may stream it live
  "captions": false,        // live captions
  "clientRecording": true,  // hosts may record in their browser
  "recordingUploads": true, // …and upload it
  "clientRecordingQuality": "720p", // 360p, 480p or 720p
  "whiteboard": true,       // hosts may open the whiteboard
  "attendance": true,       // hosts may download who joined
  "feedback": null          // or { minSeconds, url }
}
```

- `attendee`: joined a [webinar](host-controls.md#webinar-mode) without publish rights.
- `e2ee`: when `true`, `recording`, `streaming` and `captions` are always `false`.
- `attendance`: co-hosts may download the [attendance report](#raised-hand-and-attendance) too.
- `feedback`: whether, and how, people are asked to rate the meeting once they leave it.

With the waiting room on, guests get `202` instead, and poll [`/api/knock`](#post-apiknock) with the `knock` key:

```json
{
  "waiting": true,
  "knock": "…",
  "name": "Sam",
  "room": "team-sync",
  "e2ee": false
}
```

**Errors**

| Status | `code` | When |
| --- | --- | --- |
| `401` | `PASSWORD_REQUIRED` | The room is locked and no password was sent |
| `403` | `PASSWORD_INVALID` | The password is wrong |
| `403` | `MEETING_NOT_STARTED` | Host sign-in is enabled and no host is in the meeting |
| `403` | `ROOM_FULL` | The meeting has reached LiveKit's `room.max_participants` (agents and recorders don't count) |
| `403` | `ROOM_CLOSED` | A host locked the meeting with `/api/host/close`; only hosts with their host key get in |
| `409` | `NAME_TAKEN` | The name is already in the meeting, or was given to someone else in the last 30 seconds who hasn't connected yet |

### `POST /api/knock`

Polled by a guest in the waiting room, with the key from `/api/token`: `{ "knock": "…" }`.

| Status | Response | Meaning |
| --- | --- | --- |
| `200` | `{ "status": "waiting" }` | The host hasn't decided yet |
| `200` | The `/api/token` response with `"status": "admitted"` | The host let the guest in (single use) |
| `403` | `KNOCK_DENIED` | Turned away, or the meeting ended |
| `404` | `KNOCK_EXPIRED` | Unknown key |

### `GET /api/widget`

Asked by the [support widget](integration.md#support-widget), with an optional `?room=` → `{ embed, online? }`. Any site may call it (`Access-Control-Allow-Origin: *`).

- `embed`: whether the site asking (its `Origin`) may show the app in an iframe (`EMBED_ALLOWED_ORIGINS`).
- `online`: for rooms in `WIDGET_ONLINE_ROOMS`, whether a host or co-host is in the room.

## Host sign-in

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/auth` | Sign-in status → `{ enabled, user, password, sso }`. `password`: `HOST_USERS` sign-in is available; `sso`: the single sign-on provider's name or `null` |
| `POST` | `/api/auth/login` | Body `{ "username", "password" }` → `{ user }` and a session cookie. `404` unless `HOST_USERS` is set |
| `POST` | `/api/auth/logout` | Clear the host session cookie |
| `GET` | `/api/auth/oidc/login` | Single sign-on: `?returnTo=<path>` → redirect to the OIDC provider. `404` unless `OIDC_ISSUER` is set |
| `GET` | `/api/auth/oidc/callback` | The provider redirects back here → session cookie and redirect to `returnTo`, with `?sso_error=failed` or `notAllowed` if sign-in didn't work |

## Host controls

Hosts and co-hosts can use these, except [Roles and ending](#roles-and-ending), which is for the host only. All need the caller's LiveKit token (see [Authentication](#authentication)):

```bash
curl -X POST https://meet.example.com/api/host/mute \
  -H "Authorization: Bearer $LIVEKIT_TOKEN" -H "Content-Type: application/json" \
  -d '{ "identity": "alice-1a2b3c4d" }'
```

### Participants

| Endpoint | Body | Description |
| --- | --- | --- |
| `POST /api/host/mute` | `{ "identity" }` | Mute a participant's microphone |
| `POST /api/host/mute-all` | – | Mute every other participant's microphone → `{ muted }` |
| `POST /api/host/camera-off` | `{ "identity" }` | Turn off a participant's camera → `{ stopped }` |
| `POST /api/host/camera-off-all` | – | Turn off every other participant's camera → `{ stopped }` |
| `POST /api/host/lower-hand` | `{ "identity" }` | Lower a participant's raised hand → `{ lowered }` |
| `POST /api/host/kick` | `{ "identity" }` | Remove a participant |
| `POST /api/host/kick-all` | – | Remove every other participant (co-hosts keep the host and other co-hosts) → `{ removed }` |

### Roles and ending

Host only.

| Endpoint | Body | Description |
| --- | --- | --- |
| `POST /api/host/cohost` | `{ "identity", "enabled" }` | Make someone co-host (`true`) or take it back (`false`) |
| `POST /api/host/transfer` | `{ "identity" }` | Hand the host role over; you become a regular participant and your host key stops working |
| `POST /api/host/host-key` | – | A new host key → `{ hostKey }`, for a browser that was handed the host role, so it stays host after a refresh. Replaces the previous key |
| `POST /api/host/end` | – | End the meeting: disconnect everyone and close the room |

### Meeting settings

| Endpoint | Body | Description |
| --- | --- | --- |
| `POST /api/host/lock` | `{ "password" }` | Set (4-64 chars) or clear (`""`) the room password |
| `POST /api/host/close` | `{ "enabled" }` | Lock the meeting so nobody new can join, password or not (`true`), or unlock it (`false`) → `{ closed }` |
| `POST /api/host/waiting-room` | `{ "enabled" }` | Turn the waiting room on or off (off lets everyone waiting in) → `{ enabled, admitted }` |
| `POST /api/host/moderation` | [Settings](#moderation-settings) | Change the moderation settings → `{ moderation }` with all of them |
| `POST /api/host/whiteboard` | `{ "enabled" }` | Open the [whiteboard](host-controls.md#whiteboard) for everyone or close it (kept in the room metadata as `wb`) → `{ open }`. `503` if the whiteboard is disabled |

#### Moderation settings

Send one or more of these to change them (see [Moderation](host-controls.md#moderation)):

```json
{
  "joinMuted": true,
  "joinCameraOff": false,
  "screenShareHostsOnly": true,
  "chatOff": false,
  "privateChatOff": false,
  "annotateHostsOnly": false,
  "whiteboardHostsOnly": false
}
```

Turning `screenShareHostsOnly` on stops other participants' screen shares.

### Spotlight

`POST /api/host/spotlight` puts someone's camera or screen share (yours included) in the [spotlight for everyone](host-controls.md#spotlight-for-everyone):

```json
{ "identity": "alice-1a2b3c4d", "type": "screen" }
```

- `type` is `"camera"` (the default) or `"screen"`.
- `{ "identity": null }` clears the spotlight.
- The response is `{ spotlight }`: `{ identity, type }` or `null`.

### Webinar mode

| Endpoint | Body | Description |
| --- | --- | --- |
| `POST /api/host/webinar` | `{ "enabled" }` | Turn [webinar mode](host-controls.md#webinar-mode) on or off → `{ enabled, onStage }` (how many were brought on stage) |
| `POST /api/host/stage` | `{ "identity", "onStage" }` | Bring an attendee on stage (`true`) or move someone back to the audience (`false`) → `{ onStage, changed }` |

- Webinar mode is kept in the room metadata as `web`. People who join while it's on are attendees; turning it off brings every attendee on stage.
- Bringing someone on stage lowers their hand and lets them publish.
- `stage` answers `409` for hosts and co-hosts, or while webinar mode is off.

## Waiting room

For hosts and co-hosts. The guest's side is [`/api/knock`](#post-apiknock).

| Endpoint | Body | Description |
| --- | --- | --- |
| `GET /api/host/waiting` | – | People in the waiting room → `{ waiting: [{ id, name, since }] }` |
| `POST /api/host/admit` | `{ "id" }` | Let someone in |
| `POST /api/host/admit-all` | – | Let everyone waiting in → `{ admitted }` |
| `POST /api/host/deny` | `{ "id" }` | Turn someone away |

`admit` can fail with:

- `409` `NAME_TAKEN`: their name was taken meanwhile; they're told so.
- `403` `ROOM_FULL`: the meeting is full; they keep waiting.

Hosts and co-hosts are told about changes to the waiting room with a LiveKit data message (`mirotalk-lk.host` topic, `type: "waiting"`) sent only to them.

## Recording

See [Recording](recording.md) for how the two ways to record compare and how to set them up.

### Record on the server

For hosts and co-hosts.

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/host/recording/start` | Start recording the meeting. `409` if already recording or the meeting is end-to-end encrypted, `503` if recording is disabled or egress is unavailable |
| `POST` | `/api/host/recording/stop` | Stop the recording; the file is finalized and saved |

### Record in the browser

| Endpoint | Body | Description |
| --- | --- | --- |
| `POST /api/host/recording/client/start` | `{ "mode", "mimeType" }` | You (a host or co-host) start recording in your browser; everyone is told through the room metadata (`rec`) |
| `POST /api/host/recording/client/stop` | `{ "id" }` | Clears that in-browser recording. For the person recording, or a host or co-host (whose stop is sent to the recording browser). `409` if it isn't the one in progress, so a late request can't end a newer one |

`mode` is `"local"`, `"stream"` or `"after"`. `start` answers with the recording's `id` and, for `stream` and `after`, an upload only you can use:

```jsonc
{
  "id": "…",
  "upload": {
    "id": "…",
    "token": "…",
    "chunkBytes": 16777216, // 16 MB
    "maxBytes": 4294967296  // CLIENT_RECORDING_MAX_MB
  }
}
```

It fails with `409` if anything already records, `503` if in-browser recording or uploads are disabled, and `400` for a format other than WebM / MP4.

### Upload a browser recording

Use `upload.id` as `:id` and send `Authorization: Bearer <upload token>` with each request.

| Method | Path | Description |
| --- | --- | --- |
| `PUT` | `/api/recordings/:id/chunks/:n` | Append piece `n` (from `0`) → `{ next, bytes }`. The body is `application/octet-stream`, ≤ 16 MB |
| `POST` | `/api/recordings/:id/finish` | Save the file → `{ file, location, storage, size }`. Body `{ "chunks" }`: how many pieces were sent. `storage` is `"local"` or `"s3"` |
| `DELETE` | `/api/recordings/:id` | Cancel the upload and delete what was received |

- **Retries are safe.** A piece sent again is accepted without being written twice, and asking to finish again (e.g. after a lost answer) gives the same answer.
- **Missing pieces:** a piece that skips ahead, or finishing with some missing, gets `409` `{ next }`.
- **Too big:** `413` over `CLIENT_RECORDING_MAX_MB`.

## Live streaming

For hosts and co-hosts. See [Live streaming](streaming.md).

| Endpoint | Body | Description |
| --- | --- | --- |
| `POST /api/host/stream/start` | `{ "url", "key"? }` | Start streaming the meeting live → `{ egressId, active }` once egress streams |
| `POST /api/host/stream/stop` | – | End the live stream (the meeting goes on) → `{ stopped }`. `409` if not streaming |

- `url` is the platform's `rtmp://` or `rtmps://` URL and `key` the stream key, added as the URL's last part. You can also send only `url`, with the key in it. Neither is logged or kept.
- `stopped` is how many streams were stopped: `0` when only a LIVE badge left by a stream that ended unnoticed was cleared.

`stream/start` can fail with:

| Status | When |
| --- | --- |
| `400` | Invalid URL or key, or a host that can't be found |
| `403` | A host that isn't allowed: this server, private networks, or not in `STREAMING_ALLOWED_HOSTS` |
| `409` | Already streaming, or the meeting is end-to-end encrypted |
| `502` | The stream failed to start |
| `503` | Streaming is disabled or egress is unavailable |

## Live captions

For hosts and co-hosts.

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/host/captions/start` | Dispatches the captions agent and answers once it's in the meeting. `409` if already on or the meeting is end-to-end encrypted, `503` if captions are disabled or no agent is running |
| `POST` | `/api/host/captions/stop` | The captions agent stops, posts the AI meeting summary in the chat if it's on, and leaves. `409` if they're off |

## Raised hand and attendance

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/hand` | Raise (`true`) or lower (`false`) your own hand. Body `{ "raised" }`. Any participant |
| `GET` | `/api/attendance` | The meeting's [attendance report](host-controls.md#attendance-report). Host or co-host, during the meeting or just after leaving it |

The attendance report has one entry per visit, in the order people joined:

```jsonc
{
  "room": "team-sync",
  "attendees": [
    { "identity": "alice-1a2b3c4d", "name": "Alice", "role": "host",
      "joinedAt": "2026-01-01T10:00:02.000Z",
      "leftAt": null, "duration": null } // still in it; duration is in seconds
  ]
}
```

It answers `403` for anyone else, and `404` without any attendance noted or with `ATTENDANCE_ENABLED=false`.

## Incoming webhooks

LiveKit and the captions agent call these; you don't need to. Both are signed with the LiveKit API key (`401` otherwise). For the webhooks the app sends to your server, see [Webhooks](webhooks.md).

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/webhooks/livekit` | Notes participants joining and leaving for the attendance report, and forwards room, participant and recording events to `WEBHOOK_URLS` |
| `POST` | `/api/webhooks/transcript` | The captions agent's transcript and AI summary when captions end, forwarded as the `transcript.ready` webhook. `400` if malformed |

## Health and metrics

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/healthz` | Liveness: `{ status: "ok", uptime }` while the process is up (Docker healthcheck) |
| `GET` | `/readyz` | Readiness for load balancers: `200` `{ status: "ok", livekit: "up" }`, or `503` when the LiveKit server API is unreachable (checked at most every 5 s). With `SCALING_MODE=distributed` also `redis: "up"`, and `503` while Redis is unreachable |
| `GET` | `/metrics` | Prometheus metrics. `404` unless `METRICS_ENABLED`; `401` without the token when `METRICS_TOKEN` is set. See [Monitoring](deployment.md#monitoring) |

## Admin API

Lets another server (an LMS, a CRM, your own dashboard...) make join links for hosts and guests, see and manage the running meetings without joining them, and download and delete [recordings](#saved-recordings). It's off (`404`) until you set a key in `.env`:

```bash
# .env
ADMIN_API_KEY=<random string, ≥ 32 chars in production>  # e.g. openssl rand -hex 32
```

Send it with every request as `Authorization: Bearer <ADMIN_API_KEY>` (`401` otherwise):

```bash
curl -H "Authorization: Bearer $ADMIN_API_KEY" https://meet.example.com/api/admin/meetings
```

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/admin/meetings` | The running meetings → `{ meetings: [meeting] }`. `participants` is LiveKit's own count, which can be several seconds behind |
| `GET` | `/api/admin/meetings/:room` | One meeting and who is in it right now → `{ meeting, recording, streaming, participants }` (see below) |
| `PATCH` | `/api/admin/meetings/:room` | [Change its settings](#change-a-meetings-settings) → `{ meeting }` |
| `POST` | `/api/admin/meetings/:room/links` | Make a [join link](#join-links) → `{ role, url, ticket, expiresAt }`. Body `{ "role", "name"?, "expiresIn"? }`, where `role` is `"host"` or `"guest"`. The meeting doesn't have to be running |
| `DELETE` | `/api/admin/meetings/:room` | End the meeting: disconnect everyone and close the room |
| `DELETE` | <code>/api/admin/meetings/:room<wbr>/participants/:identity</code> | Remove someone, hosts included. They can join again, as when a host removes them |
| `POST` | <code>/api/admin/meetings/:room<wbr>/participants/:identity<wbr>/mute</code> | Mute their microphone → `{ muted }`. They can unmute themselves |
| `POST` | <code>/api/admin/meetings/:room<wbr>/participants/:identity<wbr>/camera-off</code> | Turn off their camera → `{ stopped }`. They can turn it back on |
| `POST` | <code>/api/admin/meetings/:room<wbr>/recording/start</code> | Start a [server recording](recording.md); everyone sees that the meeting is recorded → `{ egressId, active }`. `409` if already recording or the meeting is end-to-end encrypted, `503` if recording is disabled or egress is unavailable |
| `POST` | <code>/api/admin/meetings/:room<wbr>/recording/stop</code> | Stop the server recording and save the file → `{ stopped, files, finalizing }`. `409` if the server isn't recording |

```jsonc
// GET /api/admin/meetings/team-sync
{ "meeting": { "name": "team-sync", "sid": "RM_…", "participants": 1,
               "startedAt": "2026-01-01T10:00:00.000Z", "endsAt": null, // when MAX_MEETING_MINUTES ends it
               "locked": false,  // has a password
               "closed": false,  // a host locked it: nobody new can join
               "waitingRoom": false, "webinar": false, "moderation": { "joinMuted": false, "chatOff": false /* … */ },
               "e2ee": false },
  "recording": { "id": "EG_…", "method": "server", "startedAt": "2026-01-01T10:05:00.000Z" }, // or null; "client" = in a host's browser
  "streaming": false,
  "participants": [{ "identity": "alice-1a2b3c4d", "name": "Alice", "role": "host", // host, cohost or null
                     "attendee": false, // a view-only webinar attendee
                     "joinedAt": "2026-01-01T10:00:02.000Z", "microphone": true, "camera": true, "screenShare": false }] }
```

- `404` means the meeting isn't running or the person isn't in it. Starting and stopping a recording can take up to 30 seconds to answer, so give your HTTP client a longer timeout.
- A meeting exists only while it runs: it starts when its host joins, so there's nothing to create first, and settings can only be changed while it runs. To send people to one, make [join links](#join-links); to follow meetings as they happen, use [webhooks](webhooks.md) rather than asking again and again.
- Requests are limited to 10 × `RATE_LIMIT_MAX` per `RATE_LIMIT_WINDOW_MS` for each IP address (300 a minute by default).
- **Keep the key on your server.** Whoever has it controls every meeting, so never put it in a web page or an app. If only your own servers call the API, also block `/api/admin/` for everyone else in your reverse proxy.

### Change a meeting's settings

Send one or more of these to `PATCH /api/admin/meetings/:room`:

```bash
curl -X PATCH https://meet.example.com/api/admin/meetings/team-sync \
  -H "Authorization: Bearer $ADMIN_API_KEY" -H "Content-Type: application/json" \
  -d '{ "waitingRoom": true, "moderation": { "chatOff": true } }'
```

| Field | Description |
| --- | --- |
| `password` | 4-64 chars, or `""` for none |
| `closed` | `true`: nobody new can join |
| `waitingRoom` | Turns the waiting room on or off. Off lets everyone waiting in, as when a host does it |
| `webinar` | Turns webinar mode on or off. Off brings everyone on stage, as when a host does it |
| `moderation` | Any of the [moderation settings](#moderation-settings), e.g. `{ "chatOff": true }` |

### Join links

Without host sign-in, whoever joins a meeting first becomes its host, which in an online class could be a student. A join link says who is who:

```bash
curl -X POST https://meet.example.com/api/admin/meetings/math-7f3k2/links \
  -H "Authorization: Bearer $ADMIN_API_KEY" -H "Content-Type: application/json" \
  -d '{ "role": "host", "name": "Ms. Rossi", "expiresIn": 7200 }'
# { "role": "host", "url": "https://meet.example.com/?room=math-7f3k2&name=Ms.+Rossi#ticket=…", "ticket": "…", "expiresAt": "…" }
```

- **`host`** starts the meeting, or joins it as host if it's already running (there can be several). It works without [host sign-in](host-controls.md) even when that's on, and isn't stopped by a password, a lock or the waiting room.
- **`guest`** never becomes host, even in a browser that is signed in or has hosted this meeting. Someone who comes early waits in the lobby until the meeting starts. The password, the lock and the waiting room apply as for everyone.
- `name` fills in the lobby; people can still change it. `expiresIn` is in seconds, from 60 to 30 days (24 hours by default). It only limits joining: nobody is disconnected when their link expires.
- **A link isn't tied to a person.** It works for anyone who has it, as often as they like, until it expires. So make one for each person when they click "Join" in your app, with a short `expiresIn`, rather than sending host links around. Someone you removed can come back with their link.
- To cancel every link at once, change `ADMIN_API_KEY`.
- **Once a room has a link, only a `host` link starts its meeting**, until the last of its links expires. Someone who opens the plain meeting address (`/?room=…`), or takes the ticket out of their link, waits like a guest. Make the links before you share the room's name, and use a new room name for each class: once every link has expired, or if the app restarts without Redis (`SCALING_MODE=standalone`), the plain address starts a meeting again. To rule that out completely, turn on [host sign-in](host-controls.md): then only signed-in hosts and `host` links ever start meetings.
- Links are made for your app's public address: `OG_URL` if it's set, otherwise the address the request came to. Set `OG_URL` if your server calls the app by an internal address.
- The ticket is after the `#`, which browsers don't send to servers, and the app takes it out of the address bar once the page opens. In an [iframe](integration.md#iframe), use the whole `url` as its `src`; add `&join=1` before the `#` to skip the Join button.
- Don't turn on end-to-end encryption in these meetings: its key is only in the host's own invite link, so people with join links can't get in.
- With your own client, send the ticket to `POST /api/token` as `"ticket"` (with `name` and `room`) to get a LiveKit token.

### Saved recordings

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/admin/recordings` | The newest first → `{ recordings: [recording], total }`. Optional: `?room=` (one room only), `?limit=` (1-1000, default 100) and `?offset=` (how many to skip) |
| `GET` | `/api/admin/recordings/:file` | One recording and a link to download it → `{ recording, downloadUrl, expiresAt }`. `?expiresIn=`: how long the link works, in seconds, from 60 to 7 days (1 hour by default) |
| `DELETE` | `/api/admin/recordings/:file` | Delete it for good |

```jsonc
// GET /api/admin/recordings/math-7f3k2-2026-01-01T100500.mp4
{ "recording": { "file": "math-7f3k2-2026-01-01T100500.mp4", "size": 73400320, "room": "math-7f3k2",
                 "method": "server", // "client" = in a host's browser, then uploaded
                 "startedAt": "2026-01-01T10:05:00.000Z", "storage": "local" }, // or "s3"
  "downloadUrl": "https://meet.example.com/api/downloads/math-7f3k2-2026-01-01T100500.mp4?token=…",
  "expiresAt": "2026-01-01T12:00:00.000Z" }
```

- `:file` is the last part of the path in the [`recording.finished`](webhooks.md) webhook's `files[].filename`. The recording's duration is only in that webhook, so store it when it arrives.
- `downloadUrl` works without the key, for anyone who has it, until it expires: redirect a student to it, or put it in a `<video>` on your site (seeking works). Ask for a new one each time instead of storing it. Changing `ADMIN_API_KEY` cancels every link.
- Recordings are looked for in the S3 bucket when `S3_BUCKET` is set, and in `CLIENT_RECORDING_DIR` (default `./recordings`), where Egress saves its files too in the bundled Docker setup. If Egress runs on another machine, use S3, or its files won't show up here. Downloads from S3 go through the app, so the bucket can stay private.
- With S3, the key or role in the `S3_*` settings must also be allowed to list the bucket and to read and delete objects (`s3:ListBucket`, `s3:GetObject`, `s3:DeleteObject`).
- Only files the app named (`<room>-<time>.mp4`, `.webm` or `.ogg`) are listed or deleted. The small `EG_….json` file that Egress saves next to a recording stays when you delete it.
- Recordings kept only on the host's device never reach the server, so they aren't listed.

### Try it in the browser

Open **`/api/admin/docs`** on your app (`http://localhost:3030/api/admin/docs` in development) to read about every request, see its code in many languages and try it: enter your `ADMIN_API_KEY` as the **Bearer Token** under _Authentication_, click **Test Request** next to a request, then **Send**. The requests are real, so ending a meeting there ends it. The key is only kept until you close or reload the page.

The page opens without the key, which it needs for any request. To hide it, block `/api/admin/` for everyone but your own servers in your reverse proxy.

The same description, an [OpenAPI](https://www.openapis.org/) 3.0 file, is at `/api/admin/openapi.json`: import its address into Postman or Insomnia (and set the base URL to `https://<your app>/api/admin`), or give it to a generator to get a client for your language.

### Examples

A class in four steps: a link for the teacher, one for a student, who is in the meeting, and a download link for each of its recordings. Set `MIROTALK_URL` (e.g. `https://meet.example.com`) and `ADMIN_API_KEY` in your server's environment.

??? example "PHP"

    ```php
    <?php
    function mirotalk(string $method, string $path, ?array $body = null): array
    {
        $ch = curl_init(getenv('MIROTALK_URL') . '/api/admin' . $path);
        curl_setopt_array($ch, [
            CURLOPT_CUSTOMREQUEST => $method,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 60, // starting and stopping a recording can take 30 seconds
            CURLOPT_HTTPHEADER => [
                'Authorization: Bearer ' . getenv('ADMIN_API_KEY'),
                'Content-Type: application/json',
            ],
        ]);
        if ($body !== null) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body));
        }
        $answer = curl_exec($ch);
        if ($answer === false) {
            throw new RuntimeException(curl_error($ch));
        }
        $data = json_decode($answer, true) ?? [];
        $status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        if ($status >= 400) {
            throw new RuntimeException($data['error'] ?? "HTTP $status", $status);
        }
        return $data;
    }

    $room = 'math-7f3k2';
    $teacher = mirotalk('POST', "/meetings/$room/links", ['role' => 'host', 'name' => 'Ms. Rossi', 'expiresIn' => 7200]);
    $student = mirotalk('POST', "/meetings/$room/links", ['role' => 'guest', 'name' => 'Sam', 'expiresIn' => 7200]);
    echo "Teacher: {$teacher['url']}\nStudent: {$student['url']}\n";

    try {
        foreach (mirotalk('GET', "/meetings/$room")['participants'] as $person) {
            echo "{$person['name']} is in the meeting\n";
        }
    } catch (RuntimeException $e) {
        if ($e->getCode() !== 404) throw $e;
        echo "The meeting isn't running\n";
    }

    foreach (mirotalk('GET', "/recordings?room=$room")['recordings'] as $recording) {
        echo mirotalk('GET', "/recordings/{$recording['file']}")['downloadUrl'], "\n";
    }
    ```

??? example "JavaScript (Node.js 18 or newer)"

    ```js
    async function mirotalk(method, path, body) {
        const res = await fetch(`${process.env.MIROTALK_URL}/api/admin${path}`, {
            method,
            headers: {
                Authorization: `Bearer ${process.env.ADMIN_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: body && JSON.stringify(body),
        });
        const data = await res.json();
        if (!res.ok) throw Object.assign(new Error(data.error), { status: res.status });
        return data;
    }

    async function main() {
        const room = 'math-7f3k2';
        const teacher = await mirotalk('POST', `/meetings/${room}/links`, { role: 'host', name: 'Ms. Rossi', expiresIn: 7200 });
        const student = await mirotalk('POST', `/meetings/${room}/links`, { role: 'guest', name: 'Sam', expiresIn: 7200 });
        console.log(`Teacher: ${teacher.url}\nStudent: ${student.url}`);

        try {
            const { participants } = await mirotalk('GET', `/meetings/${room}`);
            for (const person of participants) console.log(`${person.name} is in the meeting`);
        } catch (err) {
            if (err.status !== 404) throw err;
            console.log("The meeting isn't running");
        }

        const { recordings } = await mirotalk('GET', `/recordings?room=${room}`);
        for (const { file } of recordings) {
            console.log((await mirotalk('GET', `/recordings/${file}`)).downloadUrl);
        }
    }

    main();
    ```

??? example "Python"

    ```python
    import json
    import os
    import urllib.error
    import urllib.request


    def mirotalk(method, path, body=None):
        request = urllib.request.Request(
            f"{os.environ['MIROTALK_URL']}/api/admin{path}",
            method=method,
            data=None if body is None else json.dumps(body).encode(),
            headers={
                "Authorization": f"Bearer {os.environ['ADMIN_API_KEY']}",
                "Content-Type": "application/json",
            },
        )
        # Starting and stopping a recording can take 30 seconds.
        with urllib.request.urlopen(request, timeout=60) as response:
            return json.load(response)


    room = "math-7f3k2"
    teacher = mirotalk("POST", f"/meetings/{room}/links", {"role": "host", "name": "Ms. Rossi", "expiresIn": 7200})
    student = mirotalk("POST", f"/meetings/{room}/links", {"role": "guest", "name": "Sam", "expiresIn": 7200})
    print(f"Teacher: {teacher['url']}\nStudent: {student['url']}")

    try:
        for person in mirotalk("GET", f"/meetings/{room}")["participants"]:
            print(f"{person['name']} is in the meeting")
    except urllib.error.HTTPError as error:
        if error.code != 404:
            raise
        print("The meeting isn't running")

    for recording in mirotalk("GET", f"/recordings?room={room}")["recordings"]:
        print(mirotalk("GET", f"/recordings/{recording['file']}")["downloadUrl"])
    ```
