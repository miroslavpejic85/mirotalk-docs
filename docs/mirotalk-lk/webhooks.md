---
title: MiroTalk LK Webhooks
description: Receive signed MiroTalk LK webhooks for room.started, room.ended, participant.joined, participant.left, recording.started, recording.finished, stream.finished, and transcript.ready events.
---

# MiroTalk LK webhooks

The app can notify other systems (CRM, billing, chat bots, automation tools...) when a meeting **starts** or **ends**, when someone **joins** or **leaves** it, when a **recording starts** or is **finished**, when a **live stream ends** and when a meeting's **transcript** (with its AI summary) is ready. Set the receiving URLs in `.env`:

```bash
# .env
WEBHOOK_URLS=https://example.com/hooks/mirotalk          # comma-separated
WEBHOOK_SECRET=<random string, ≥ 16 chars in production>  # e.g. openssl rand -hex 32
# WEBHOOK_EVENTS=room.started,room.ended,recording.started,recording.finished,stream.finished  # default: all but participant.* and transcript.ready
```

LiveKit is the source of truth: it posts its `room_started`, `room_finished`, `participant_joined`, `participant_left` and `egress_ended` events to the app (`POST /api/webhooks/livekit`, signed with the LiveKit API key), which turns them into the events below and forwards them to every URL (`recording.started`, `meeting.feedback` and `transcript.ready` come from the app itself). So meetings that close on their own (everyone left, `empty_timeout`) and recordings that stop with the meeting are reported too. The bundled setups already point LiveKit at the app (`livekit.yaml`, `docker-compose.dev.yml` and `npm run livekit:dev`); if you change `PORT`, change the URL in `livekit.yaml` too. A `livekit.yaml` of your own from before the [attendance report](host-controls.md#attendance-report) needs `participant_joined` and `participant_left` added to its `include_events`. With **LiveKit Cloud**, add `https://<your app>/api/webhooks/livekit` as a webhook in the project settings.

Each event is a JSON `POST`:

```jsonc
// room.started
{ "id": "EV_…", "event": "room.started", "timestamp": "2026-01-01T10:00:00.000Z",
  "room": { "name": "team-sync", "sid": "RM_…", "startedAt": "2026-01-01T10:00:00.000Z" } }

// room.ended (duration in seconds)
{ "id": "EV_…", "event": "room.ended", "timestamp": "2026-01-01T10:45:00.000Z",
  "room": { "name": "team-sync", "sid": "RM_…", "startedAt": "2026-01-01T10:00:00.000Z",
            "endedAt": "2026-01-01T10:45:00.000Z", "duration": 2700 } }

// participant.joined / participant.left (sent only if WEBHOOK_EVENTS lists them: a big meeting has many;
// sid is the participant's session, new each time they join; role is "host", "cohost" or null;
// leftAt and duration, in seconds, only in participant.left). Recorders and the captions agent aren't included.
{ "id": "EV_…", "event": "participant.left", "timestamp": "2026-01-01T10:40:00.000Z",
  "room": { "name": "team-sync", "sid": "RM_…" },
  "participant": { "sid": "PA_…", "identity": "alice-1a2b", "name": "Alice", "role": "cohost",
                   "joinedAt": "2026-01-01T10:02:00.000Z", "leftAt": "2026-01-01T10:40:00.000Z", "duration": 2280 } }

// recording.started (method: server = LiveKit Egress, client = recorded in the host's browser and uploaded; sent once
// it's really recording, with the same recording id as the recording.finished that follows)
{ "id": "…", "event": "recording.started", "timestamp": "2026-01-01T10:05:01.000Z",
  "room": { "name": "team-sync", "sid": "RM_…" },
  "recording": { "id": "EG_…", "method": "server", "startedAt": "2026-01-01T10:05:00.000Z" } }

// recording.finished (method: server = LiveKit Egress, client = recorded in the host's browser and uploaded;
// status: complete, failed, aborted or limit_reached, or partial for an upload cut short;
// location is the local path or S3 URL – s3://bucket/key for client uploads)
{ "id": "EV_…", "event": "recording.finished", "timestamp": "2026-01-01T10:30:00.000Z",
  "room": { "name": "team-sync", "sid": "RM_…" },
  "recording": { "id": "EG_…", "method": "server", "status": "complete", "error": null,
                 "startedAt": "2026-01-01T10:05:00.000Z", "endedAt": "2026-01-01T10:30:00.000Z", "duration": 1500,
                 "files": [{ "filename": "/out/team-sync-2026-01-01T100500.mp4",
                             "location": "/out/team-sync-2026-01-01T100500.mp4", "size": 73400320, "duration": 1500 }] } }

// stream.finished (a live stream ended; status: complete when a host ended it or the meeting ended, failed when the
// platform refused or dropped it; the stream URL and key are never included, and URLs in `error` show as <url>)
{ "id": "EV_…", "event": "stream.finished", "timestamp": "2026-01-01T10:40:00.000Z",
  "room": { "name": "team-sync", "sid": "RM_…" },
  "stream": { "id": "EG_…", "status": "complete", "error": null,
              "startedAt": "2026-01-01T10:10:00.000Z", "endedAt": "2026-01-01T10:40:00.000Z", "duration": 1800 } }

// transcript.ready (sent only if WEBHOOK_EVENTS lists it: it holds everything that was said). What was said while
// live captions were on, when they're turned off (reason: captions_off) or the meeting ends (meeting_ended);
// summary is the AI meeting summary, or null when it's off, too little was said or the LLM failed.
{ "id": "…", "event": "transcript.ready", "timestamp": "2026-01-01T10:30:05.000Z",
  "room": { "name": "team-sync", "sid": "RM_…" },
  "transcript": { "reason": "captions_off",
                  "startedAt": "2026-01-01T10:05:00.000Z", "endedAt": "2026-01-01T10:30:00.000Z", "duration": 1500,
                  "lines": [{ "identity": "alice-1a2b", "name": "Alice", "text": "Let's ship on Friday.",
                              "at": "2026-01-01T10:06:12.000Z" }],
                  "summary": "We agreed to ship on Friday.\nAction items:\n- Alice: write the release notes" } }
```

The captions agent sends the transcript to the app (`POST /api/webhooks/transcript`, signed with the LiveKit API key like LiveKit's own webhooks), which forwards it. It reaches the app at `APP_URL`, which `docker-compose.yml` sets to `http://app:3030`; set it on an agent that runs elsewhere.

A browser recording kept only on the host's device sends neither `recording.started` nor `recording.finished`, as the server never gets the file, and `room.sid` is `null` for browser recordings. Don't count on both events always arriving: a browser recording whose upload is cancelled has no `recording.finished`, and a server recording that takes more than 30 seconds to start has no `recording.started`.

- Headers: `X-MiroTalk-Event` (event name), `X-MiroTalk-Delivery` (the event `id`), `X-MiroTalk-Timestamp` (Unix seconds) and, with `WEBHOOK_SECRET`, `X-MiroTalk-Signature: sha256=<hex HMAC-SHA256 of "<timestamp>.<raw body>">`.
- Verify the signature on the raw body and reject old timestamps (e.g. older than 5 minutes):
    ```js
    const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
    const valid = crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected)); // check lengths first
    ```
- Answer with any `2xx`. Network errors, timeouts (10 s), `408`, `429` and `5xx` are retried after 1 s, 5 s and 30 s; other answers aren't. Delivery is best effort (nothing is queued across restarts), and the same event can arrive twice, so dedupe by `id`.
