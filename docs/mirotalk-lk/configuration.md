---
title: MiroTalk LK Configuration
description: Reference every MiroTalk LK environment variable for LiveKit, host sign-in, recording, streaming, captions, webhooks, scaling, and monitoring.
---

# MiroTalk LK configuration

All settings are environment variables, read from `.env` in the project root. [`.env.example`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/.env.example) lists them all (commented lines are optional); copy it to `.env` to get started. This page is the full reference.

## App

| Variable           | Default            | Description                                                                                                                                                                                                                   |
| ------------------ | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT` / `HOST`    | `3030` / `0.0.0.0` | HTTP listen address                                                                                                                                                                                                           |
| `NODE_ENV`         | `development`      | `production` enables caching & strict key checks                                                                                                                                                                              |
| `TRUST_PROXY`      | `false`            | Set `true` behind a reverse proxy (correct IPs and `https://`), or the proxy's addresses (e.g. `loopback, uniquelocal`, IPs or CIDRs) so only it is trusted                                                                   |
| `APP_BIND_ADDRESS` | `127.0.0.1`        | Address `docker-compose.yml` publishes the app's port on; `0.0.0.0` to reach it from other machines without the proxy                                                                                                         |
| `COMPOSE_PROFILES` | –                  | Optional services a plain `docker compose up -d` starts, comma-separated: `recording`, `captions`, `whisper` (see [Self-hosting](self-hosting.md#recording-and-live-captions)), `turn` (see [TURN relay](deployment.md#turn)) |

## Home page

| Variable          | Default | Description                                                                                                                                                                                       |
| ----------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LANDING_ENABLED` | `false` | `true` shows a home page at `/` (Start a meeting, Join by name or invite link, features, FAQ); invite links (`/?room=...`) still open the lobby, and leaving a meeting goes back to the home page |
| `LANDING_SNOW`    | `true`  | Snow on the home page and a Santa hat on its logo from December 1 to January 6 (off when the system asks for reduced motion); `false` turns both off                                              |
| `LANDING_PRICING` | `false` | `true` adds a Pricing section with MiroTalk LK's licenses to the home page: free under AGPL-3.0, or a commercial license and its price                                                            |

## LiveKit (required)

| Variable                                 | Default                  | Description                                                                                                                                                                       |
| ---------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LIVEKIT_URL`                            | `ws://localhost:7880`    | LiveKit URL **as seen by the browser** (`wss://` in prod)                                                                                                                         |
| `LIVEKIT_API_URL`                        | `LIVEKIT_URL` as http(s) | LiveKit URL **as seen by the Node server** (server API)                                                                                                                           |
| `LIVEKIT_API_KEY` / `LIVEKIT_API_SECRET` | –                        | LiveKit credentials (secret ≥ 32 chars in prod)                                                                                                                                   |
| `LIVEKIT_NODE_IP`                        | `127.0.0.1`              | Public IP announced by LiveKit (docker-compose), see [other devices](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/development.md#testing-on-other-devices-ngrok) |

## Security

| Variable                                  | Default        | Description                      |
| ----------------------------------------- | -------------- | -------------------------------- |
| `TOKEN_TTL`                               | `6h`           | Access token lifetime            |
| `RATE_LIMIT_WINDOW_MS` / `RATE_LIMIT_MAX` | `60000` / `30` | Token endpoint rate limit per IP |

## Embedding

| Variable                | Default       | Description                                                                                                                                          |
| ----------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `EMBED_ALLOWED_ORIGINS` | – (this site) | Comma-separated origins that may show the app in an `<iframe>` (`https://*.example.com` for any subdomain), see [Integration](integration.md#iframe) |
| `WIDGET_ONLINE_ROOMS`   | – (none)      | Comma-separated rooms the [support widget](integration.md#show-when-your-team-is-online) may ask about, from any site: is a host or co-host in them  |

## Host sign-in

| Variable             | Default              | Description                                                                                                                                                                            |
| -------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `HOST_USERS`         | –                    | `user:pass,...` – only these users can start meetings (passwords plain, or hashed with `npm run hash-password`; see [Host sign-in](host-controls.md#host-sign-in-optional) for Docker) |
| `HOST_SESSION_HOURS` | `12`                 | Host sign-in session lifetime                                                                                                                                                          |
| `SESSION_SECRET`     | `LIVEKIT_API_SECRET` | Signs host sessions (≥ 32 chars in production). Changing it signs every host out; set it so rotating the LiveKit keys doesn't                                                          |

## Single sign-on (OIDC)

| Variable                                | Default                | Description                                                                                                                              |
| --------------------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `OIDC_ISSUER`                           | –                      | Single sign-on for hosts (OpenID Connect), see [single sign-on](host-controls.md#single-sign-on-oidc)                                    |
| `OIDC_CLIENT_ID` / `OIDC_CLIENT_SECRET` | –                      | The app's client at the provider (no secret for a public client, which then relies on PKCE)                                              |
| `OIDC_ALLOWED_USERS`                    | –                      | Required with `OIDC_ISSUER`: `alice@example.com,@example.com,...` (`@domain` = whole domain, `*` = anyone)                               |
| `OIDC_PROVIDER_NAME`                    | `SSO`                  | Shown on the button: _Sign in with …_                                                                                                    |
| `OIDC_SCOPES`                           | `openid email profile` | Scopes requested from the provider                                                                                                       |
| `OIDC_REDIRECT_URL`                     | page origin + callback | `https://<app>/api/auth/oidc/callback`, if the app can't tell its public URL                                                             |
| `OIDC_AVATARS`                          | `true`                 | Show signed-in hosts' pictures (the provider's, else their email's Gravatar), see [single sign-on](host-controls.md#single-sign-on-oidc) |

## Meetings

| Variable              | Default        | Description                                                                                  |
| --------------------- | -------------- | -------------------------------------------------------------------------------------------- |
| `MAX_MEETING_MINUTES` | `0` (no limit) | End meetings after N minutes, see [time limit](host-controls.md#meeting-time-limit-optional) |

## Recording: LiveKit Egress

| Variable            | Default | Description                                                        |
| ------------------- | ------- | ------------------------------------------------------------------ |
| `RECORDING_ENABLED` | `false` | Let hosts record on the server (requires the egress service)       |
| `RECORDING_LAYOUT`  | `grid`  | `grid`, `speaker`, `single-speaker`, `grid-light`, `speaker-light` |
| `RECORDING_QUALITY` | `720p`  | `360p`, `480p`, `720p`, `1080p` or `audio` (OGG, no video encoding), see [Quality and file size](recording.md#quality-and-file-size) |
| `EGRESS_CPUS`       | `2`     | CPU cap for the egress container (docker-compose)                  |
| `RECORDING_DIR`     | `/out`  | Local output dir inside the egress container (→ `./recordings`)    |

## Live streaming

| Variable                  | Default                      | Description                                                                                                                                |
| ------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `STREAMING_ENABLED`       | `false`                      | Let hosts [stream the meeting live](streaming.md) to YouTube, Twitch, Facebook or any RTMP(S) server (requires the egress service)         |
| `STREAMING_LAYOUT`        | `RECORDING_LAYOUT` or `grid` | `grid`, `speaker`, `single-speaker`, `grid-light`, `speaker-light`                                                                         |
| `STREAMING_QUALITY`       | `720p`                       | `720p` or `1080p`                                                                                                                          |
| `STREAMING_ALLOWED_HOSTS` | – (any public host)          | Only stream to these hosts: host names, `*.domain` or IPs, comma-separated (see [Where streams may go](streaming.md#where-streams-may-go)) |

## Recording storage: S3

| Variable                                  | Default | Description                                                                                            |
| ----------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------ |
| `S3_BUCKET` / `S3_REGION` / `S3_ENDPOINT` | –       | Upload recordings (server and uploaded in-browser ones) to S3-compatible storage instead of local disk |
| `S3_ACCESS_KEY` / `S3_SECRET_KEY`         | –       | S3 credentials (leave empty to use an IAM role)                                                        |
| `S3_FORCE_PATH_STYLE`                     | `false` | `true` for MinIO and most self-hosted S3                                                               |

## Recording: in the host's browser

| Variable                       | Default        | Description                                                                                                                                                                                 |
| ------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CLIENT_RECORDING_ENABLED`     | `true`         | Let hosts record the meeting in their browser (no egress needed)                                                                                                                            |
| `CLIENT_RECORDING_UPLOADS`     | `true`         | Let hosts upload in-browser recordings to this server (while recording or when finished)                                                                                                    |
| `CLIENT_RECORDING_QUALITY`     | `720p`         | `360p`, `480p` or `720p`, see [Quality in the browser](recording.md#quality-in-the-browser)                                                                                                 |
| `CLIENT_RECORDING_DIR`         | `./recordings` | Where the app saves uploaded in-browser recordings (unless `S3_BUCKET` is set)                                                                                                              |
| `CLIENT_RECORDING_MAX_MB`      | `4096`         | Largest in-browser recording the server accepts, in MB                                                                                                                                      |
| `CLIENT_RECORDING_MAX_UPLOADS` | `20`           | Most uploads in progress at once (more are refused until one finishes)                                                                                                                      |
| `CLIENT_RECORDING_MIN_FREE_MB` | `1024`         | Disk space always left free: uploads pause (the browser retries) while less would remain; `0` = no check                                                                                    |
| `CLIENT_RECORDING_STAGING`     | `auto`         | Where uploads in progress collect: `disk` (`CLIENT_RECORDING_DIR`), `s3` (`S3_BUCKET`), or `auto`: `s3` when distributed with `S3_BUCKET`, `disk` otherwise ([Scaling](scaling.md#uploads)) |

## Whiteboard

| Variable             | Default | Description                                                                                   |
| -------------------- | ------- | --------------------------------------------------------------------------------------------- |
| `WHITEBOARD_ENABLED` | `true`  | Let hosts open the shared [whiteboard](host-controls.md#whiteboard) (Excalidraw) for everyone |

## Live captions

| Variable                         | Default                    | Description                                                                                                  |
| -------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `CAPTIONS_ENABLED`               | `false`                    | Show the host's Captions button (requires the captions agent)                                                |
| `CAPTIONS_AGENT_NAME`            | `mirotalk-lk-captions`     | Agent name the app dispatches (app and agent must match)                                                     |
| `CAPTIONS_IDLE_PROCESSES`        | `1`                        | Agent: processes kept warm so captions start quickly (`0`–`64`)                                              |
| `STT_PROVIDER`                   | `whisper`                  | Captions speech-to-text: `whisper`, `openai` or `deepgram`                                                   |
| `STT_MODEL`                      | per provider               | `Systran/faster-whisper-small`, `gpt-4o-mini-transcribe`, `nova-3`                                           |
| `STT_LANGUAGE`                   | `en`                       | Spoken language code, or `auto` to detect it                                                                 |
| `STT_API_KEY`                    | –                          | API key for `openai`, `deepgram` or a hosted Whisper API                                                     |
| `STT_BASE_URL`                   | bundled `whisper`          | Another OpenAI-compatible Whisper server (e.g. Groq)                                                         |
| `WHISPER_INTERIM_S`              | `2`                        | Whisper: re-transcribe the sentence being spoken every N s (`0` off)                                         |
| `WHISPER_URL`                    | `http://whisper:8000/v1`   | Self-hosted Whisper the agent uses when `STT_BASE_URL` is empty                                              |
| `WHISPER_CPUS` / `WHISPER_IMAGE` | `2` / Speaches CPU image   | Self-hosted Whisper container CPU cap and image (docker-compose)                                             |
| `SUMMARY_ENABLED`                | `false`                    | Agent: post an [AI meeting summary](captions.md#ai-meeting-summary) in the chat when captions are turned off |
| `LLM_BASE_URL`                   | OpenAI                     | Agent: OpenAI-compatible API for the summary and translations (e.g. `http://ollama:11434/v1`)                |
| `LLM_API_KEY`                    | –                          | Agent: the LLM's API key (not needed for a self-hosted one)                                                  |
| `LLM_MODEL`                      | `gpt-4o-mini`              | Agent: the LLM model (e.g. `llama3.1` on Ollama)                                                             |
| `SUMMARY_TIMEOUT_S`              | `120`                      | Agent: how long to wait for the LLM (`5`–`600`)                                                              |
| `SUMMARY_MAX_CHARS`              | `32000`                    | Agent: the longest transcript sent to the LLM (start and end kept)                                           |
| `TRANSLATION_ENABLED`            | `false`                    | Agent: [translate captions](captions.md#translated-captions) into everyone's UI language with the LLM        |
| `TRANSLATION_TIMEOUT_S`          | `15`                       | Agent: how long to wait for the LLM to translate a line (`1`–`120`)                                          |
| `APP_URL`                        | `http://app:3030` (Docker) | Agent: the app as the agent reaches it, for the `transcript.ready` webhook                                   |

## Webhooks

| Variable         | Default                                        | Description                                                                                                                                                                  |
| ---------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `WEBHOOK_URLS`   | –                                              | Comma-separated URLs that get [webhooks](webhooks.md)                                                                                                                        |
| `WEBHOOK_SECRET` | –                                              | Signs webhooks (`X-MiroTalk-Signature`); ≥ 16 chars in prod                                                                                                                  |
| `WEBHOOK_EVENTS` | all but `participant.*` and `transcript.ready` | `room.started`, `room.ended`, `participant.joined`, `participant.left`, `recording.started`, `recording.finished`, `stream.finished`, `meeting.feedback`, `transcript.ready` |

## Attendance report

| Variable             | Default | Description                                                                                                                    |
| -------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `ATTENDANCE_ENABLED` | `true`  | Hosts and co-hosts can download who joined and left as a CSV file, see [Attendance report](host-controls.md#attendance-report) |

## Admin API

| Variable        | Default | Description                                                                                                                       |
| --------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `ADMIN_API_KEY` | –       | Turns on the [admin API](api.md#admin-api) for other servers, which send it as a bearer token; ≥ 32 chars in prod, keep it secret |

## Metrics

| Variable          | Default | Description                                           |
| ----------------- | ------- | ----------------------------------------------------- |
| `METRICS_ENABLED` | `false` | Expose Prometheus metrics at `GET /metrics`           |
| `METRICS_TOKEN`   | –       | Require `Authorization: Bearer <token>` on `/metrics` |

## Analytics

| Variable                 | Default | Description                                                                                                    |
| ------------------------ | ------- | -------------------------------------------------------------------------------------------------------------- |
| `STATS_ENABLED`          | `false` | Add a web analytics script ([Umami](https://umami.is) or compatible), see [Analytics](deployment.md#analytics) |
| `STATS_SRC` / `STATS_ID` | –       | Tracker script URL and website ID (`data-website-id`)                                                          |

## Branding

| Variable        | Default            | Description                                                                                                                                  |
| --------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `BRAND_NAME`    | MiroTalk LK        | Your app's name in the lobby, the home page, the browser tab, the offline page and the installed app, see [Branding](deployment.md#branding) |
| `BRAND_TAGLINE` | translated tagline | The lobby's tagline, in every language; set it empty to leave it out                                                                         |
| `BRAND_LOGO`    | MiroTalk LK logo   | Path on this server of your logo (SVG, or a square PNG of at least 512×512): lobby and home page logo, favicon and app icon                  |

## Link previews

| Variable                                       | Default                | Description                                                                                         |
| ---------------------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------- |
| `OG_ENABLED`                                   | `true`                 | Add link preview tags (Open Graph / Twitter Card), see [Link previews](deployment.md#link-previews) |
| `OG_URL`                                       | request address        | Public URL of the app, used for absolute preview URLs                                               |
| `OG_SITE_NAME` / `OG_TITLE` / `OG_DESCRIPTION` | MiroTalk LK texts      | Site name, title and description shown in link previews (name and title default to `BRAND_NAME`)    |
| `OG_IMAGE` / `OG_IMAGE_ALT`                    | `/images/og-image.jpg` | Preview image (path on this server or http(s) URL) and its alt text                                 |
| `OG_TWITTER_SITE`                              | –                      | X (Twitter) `@handle` of the site (`twitter:site`)                                                  |

## Error tracking

| Variable                                | Default                  | Description                                                                                                   |
| --------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `SENTRY_DSN`                            | –                        | Report server errors to Sentry, Better Stack or GlitchTip, see [Error tracking](deployment.md#error-tracking) |
| `SENTRY_ENVIRONMENT` / `SENTRY_RELEASE` | `NODE_ENV` / app version | Environment and release attached to error reports                                                             |
| `SENTRY_SAMPLE_RATE`                    | `1`                      | Share of errors to report (`0`–`1`)                                                                           |

## Logging

| Variable     | Default              | Description                                |
| ------------ | -------------------- | ------------------------------------------ |
| `LOG_LEVEL`  | `info`               | `debug`, `info`, `warn`, `error`, `silent` |
| `LOG_FORMAT` | `json` in production | `json` (log collectors) or `pretty`        |

## Horizontal scaling

Off by default: one app instance keeps its state in memory. See [Scaling](scaling.md) for several app instances, a LiveKit cluster and dedicated Egress / captions workers.

| Variable           | Default        | Description                                                                                                                                  |
| ------------------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `SCALING_MODE`     | `standalone`   | `standalone` (one instance, state in memory) or `distributed` (any number of instances behind a load balancer, sharing their state in Redis) |
| `REDIS_URL`        | –              | `redis://[:password@]host:6379` or `rediss://` (TLS); required when distributed                                                              |
| `REDIS_KEY_PREFIX` | `mirotalk-lk:` | Prefix of the app's Redis keys, e.g. to share a Redis with LiveKit or another app                                                            |
| `INSTANCE_ID`      | host name      | This instance's name in logs                                                                                                                 |
| `APP_REPLICAS`     | `2`            | App instances `docker-compose.scale.yml` runs on one host                                                                                    |

## TURN relay

Off by default. See [TURN relay](deployment.md#turn).

| Variable                          | Default | Description                                                                                                                                                                              |
| --------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TURN_DOMAIN`                     | –       | The TURN server LiveKit gives participants: the bundled coturn (`COMPOSE_PROFILES=turn`, which needs a certificate for it) or one you run                                                |
| `TURN_SECRET`                     | –       | Shared secret (coturn's `static-auth-secret`): LiveKit signs short-lived credentials with it                                                                                             |
| `TURN_USERNAME` / `TURN_PASSWORD` | –       | Instead of `TURN_SECRET`: the fixed user of a TURN server you already run                                                                                                                |
| `TURN_PORT`                       | `3478`  | TURN over UDP and TCP                                                                                                                                                                    |
| `TURN_TLS_PORT`                   | `5349`  | TURN over TLS                                                                                                                                                                            |
| `LIVEKIT_TURN_DOMAIN`             | –       | LiveKit's own TURN server, with `docker-compose.livekit-turn.yml` in `COMPOSE_FILE` (see [LiveKit's own TURN server](deployment.md#livekit-turn)): its domain, which needs a certificate |
| `LIVEKIT_TURN_UDP_PORT`           | `443`   | LiveKit's TURN over UDP                                                                                                                                                                  |
| `LIVEKIT_TURN_TLS_PORT`           | `5349`  | LiveKit's TURN over TLS (another port, e.g. `5350`, beside the bundled coturn)                                                                                                           |
