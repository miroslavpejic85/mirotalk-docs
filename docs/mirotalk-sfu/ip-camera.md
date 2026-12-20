# MiroTalk SFU - IP Cameras (RTSP)

![MiroTalk SFU IP cameras: RTSP surveillance cameras transcoded by FFmpeg and shown in every participant's video grid](../images/sfu/ip-camera.png)

Presenters can add **RTSP surveillance or IP cameras** to a meeting. Each running camera joins the room as a **video-only participant** named after the camera, so everyone sees it in the normal video grid. Pin it, focus it or full-screen it like any other tile.

!!! tip "Publishing from OBS, FFmpeg or GStreamer instead?"
    Encoders that speak WebRTC can publish straight into a room with sub-second latency and no transcoding. See [WHIP ingest](whip.md).

---

## How it works

```
RTSP camera ──► FFmpeg (VP8 or H264) ──► RTP on 127.0.0.1 ──► UDP relay ──► mediasoup PlainTransport ──► Producer
                                                                                         │
                         participants consume it like any webcam (same router, same consumers)
```

- **Server-side ingestion.** FFmpeg pulls the RTSP stream (TCP by default), scales it (1280x720 max), and transcodes it to VP8, or H264 constrained baseline if configured. It then sends RTP to a mediasoup `PlainTransport` on the room's existing router. No extra media server is needed. An RTSP server such as [MediaMTX](https://github.com/bluenviron/mediamtx) also works as a source.
- **Virtual participant.** The camera producer belongs to a server-side peer (`peer_ipcam`). It is announced with the same `newProducers` / `removeMe` signaling as any participant, and consumed through the regular consumer infrastructure. The camera has no socket: it can't chat, receive files or obey peer actions.
- **Reconnection.** When the stream drops (FFmpeg exits, or no video for `stallTimeout` seconds), FFmpeg is restarted with exponential backoff (2s up to `reconnectMaxDelay`). The tile stays in the grid with a _Reconnecting_ badge. A small UDP relay keeps one stable source address for the transport and rewrites RTP sequence numbers and timestamps, so the same producer continues seamlessly after a restart.
- **Status.** `connecting`, `live`, `reconnecting`, `error` or `stopped`. Presenters see the status, the last error and the retry countdown in the panel. Participants only see a badge on the tile.
- **Cleanup.** _Stop_ kills FFmpeg (SIGTERM, then SIGKILL after 3s) and closes the relay, producer, transport and virtual peer. _Remove_ also forgets the camera. Closing the room stops every camera. If the Node process dies, FFmpeg exits by itself on its next packet (connected UDP socket).
- **Lifetime.** Cameras belong to the room and are kept in memory only. They never keep a room alive: when the last real participant leaves, the cameras are stopped and the room closes.

---

## Enable

```bash
# .env
IP_CAMERA_ENABLED=true
# Cameras on your LAN or on this machine are blocked by default (SSRF protection), allow them explicitly:
IP_CAMERA_ALLOWED_HOSTS=192.168.1.0/24,127.0.0.1
```

FFmpeg must be installed (the Docker image ships it). The binary defaults to the RTMP one (`RTMP_FFMPEG_PATH`, see [RTMP streaming](rtmp.md)) and can be overridden with `IP_CAMERA_FFMPEG_PATH`.

---

## Use

1. Join the room as host/presenter.
2. Open **Settings → IP cameras**. The tab is shown to presenters only, when `IP_CAMERA_ENABLED=true` and `SHOW_IP_CAMERA_TAB` is not `false`.
3. Enter a camera name and the RTSP URL, for example `rtsp://user:password@192.168.1.20:554/stream1`, then click **Add camera**. The camera starts right away.
4. The camera appears in the grid of every participant, with a `CAM` badge. Use **Stop**, **Start** and **Remove** in the panel. From the participants list, _Stop camera_ and _Remove camera_ do the same.

Quick local test with MediaMTX and a test pattern:

```bash
mediamtx   # rtspAddress: :8554 by default
ffmpeg -re -f lavfi -i testsrc2=size=1280x720:rate=25 -c:v libx264 -preset ultrafast -tune zerolatency \
  -f rtsp rtsp://127.0.0.1:8554/cam3
# IP_CAMERA_ALLOWED_HOSTS=127.0.0.1, then add rtsp://127.0.0.1:8554/cam3 in the room
```

---

## Configuration

[`app/src/config.template.js`](https://github.com/miroslavpejic85/mirotalksfu/blob/main/app/src/config.template.js) → `media.ipCamera`, environment variables in [`.env.template`](https://github.com/miroslavpejic85/mirotalksfu/blob/main/.env.template). See also the [configuration reference](configurations.md).

| Option                 | Env                                | Default      | Description                                       |
| ---------------------- | ---------------------------------- | ------------ | ------------------------------------------------- |
| `enabled`              | `IP_CAMERA_ENABLED`                | `false`      | Enable the feature                                |
| `ffmpegPath`           | `IP_CAMERA_FFMPEG_PATH`            | RTMP's       | FFmpeg binary                                     |
| `maxCameras`           | `IP_CAMERA_MAX_CAMERAS`            | `10`         | Running cameras on the server (all rooms)         |
| `maxCamerasPerRoom`    | `IP_CAMERA_MAX_CAMERAS_PER_ROOM`   | `4`          | Cameras per room                                  |
| `allowPrivateNetworks` | `IP_CAMERA_ALLOW_PRIVATE_NETWORKS` | `false`      | Allow any loopback/private/LAN address            |
| `allowedHosts`         | `IP_CAMERA_ALLOWED_HOSTS`          | empty        | Always allowed: IPs, CIDRs, hostnames, `*.domain` |
| `allowedHostsOnly`     | `IP_CAMERA_ALLOWED_HOSTS_ONLY`     | `false`      | Accept only `allowedHosts` (strict allowlist)     |
| `rtspTransport`        | `IP_CAMERA_RTSP_TRANSPORT`         | `tcp`        | `tcp` or `udp`                                    |
| `videoCodec`           | `IP_CAMERA_VIDEO_CODEC`            | `vp8`        | `vp8` or `h264`                                   |
| `maxWidth`/`maxHeight` | `IP_CAMERA_MAX_WIDTH`/`_HEIGHT`    | `1280`/`720` | Output size limit (aspect ratio kept)             |
| `fps`                  | `IP_CAMERA_FPS`                    | `15`         | Output frame rate                                 |
| `videoBitrate`         | `IP_CAMERA_VIDEO_BITRATE`          | `1500`       | Output bitrate (kbps)                             |
| `reconnect`            | `IP_CAMERA_RECONNECT`              | `true`       | Reconnect automatically                           |
| `reconnectMaxDelay`    | `IP_CAMERA_RECONNECT_MAX_DELAY`    | `30`         | Max seconds between attempts                      |
| `maxReconnectAttempts` | `IP_CAMERA_MAX_RECONNECT_ATTEMPTS` | `0`          | Give up after N failures in a row (0 = never)     |
| `connectTimeout`       | `IP_CAMERA_CONNECT_TIMEOUT`        | `20`         | Seconds to wait for the first frames              |
| `stallTimeout`         | `IP_CAMERA_STALL_TIMEOUT`          | `10`         | Seconds without frames before reconnecting        |

UI: `ui.buttons.settings.tabIpCameraBtn` (`SHOW_IP_CAMERA_TAB`).

---

## Security

- **Authorization.** Camera management goes through the `ipCamera` socket event, available only to authenticated presenters of the room (the same check as the other presenter actions, see [host protection](host-protection.md)). Lobby peers and guests get `Unauthorized`. Mutating actions are throttled per socket.
- **No credentials or URLs for participants.** The RTSP URL stays on the server. Participants only receive the camera name and its tile status. Presenters see a redacted URL (`rtsp://***@host/path?password=***`). Logs redact credentials too. The URL field is cleared after adding.
- **SSRF protection.**
    - Only `rtsp://` and `rtsps://` URLs are accepted, without control characters, fragments or obfuscated numeric hosts (`0x7f000001`, `2130706433`, ...).
    - The host is resolved on the server, and every resolved address must be public. Loopback, private, CGNAT, link-local and internal names (`localhost`, `*.internal`, `*.local`, ...) are rejected unless `allowPrivateNetworks` or `allowedHosts` allows them.
    - Link-local (cloud metadata), unspecified and multicast addresses are always rejected unless explicitly listed.
    - FFmpeg connects to the validated IP address, not the hostname, so DNS rebinding can't redirect it. The policy is enforced again on every reconnect.
    - FFmpeg runs with `-protocol_whitelist rtsp,rtsps,tcp,udp,rtp,tls`.
- **No shell.** FFmpeg is spawned with an argument array (never through a shell). User input is only the URL (a single argument after `-i`) and the display name (sanitized).
- **Clients can't impersonate cameras.** `peer_ipcam` / `ipcam_status` are stripped from client join data.

!!! warning "Known limits"
    - An RTSP server may answer with a redirect, which FFmpeg follows. Only presenters can add cameras, so for untrusted presenters combine `allowedHostsOnly=true` with an explicit `allowedHosts` list.
    - FFmpeg receives the camera credentials on its command line, which local users of the server can see in the process list.
    - Video only. Camera audio is not forwarded. Cameras are not included in server-side (audio) recordings.
