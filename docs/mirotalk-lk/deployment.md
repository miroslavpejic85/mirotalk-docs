---
title: MiroTalk LK Production Deployment
description: Deploy MiroTalk LK to production with Docker Compose, HTTPS, firewall rules, TURN/TLS, monitoring, error tracking, and a go-live checklist.
---

# MiroTalk LK production deployment

> On a fresh Ubuntu server, [Self-hosting](self-hosting.md) does all of this with one script (Docker, Nginx and Let's Encrypt), and has update and uninstall scripts too.

1. Point two DNS records at your server, e.g. `meet.example.com` and `livekit.example.com`.
2. Generate LiveKit keys:
    ```bash
    docker run --rm livekit/livekit-server:v1.13.11 generate-keys
    ```
3. Configure `.env`:
    ```ini
    NODE_ENV=production
    TRUST_PROXY=true
    LIVEKIT_URL=wss://livekit.example.com
    LIVEKIT_API_KEY=<generated key>
    LIVEKIT_API_SECRET=<generated secret>
    LIVEKIT_NODE_IP=<server public IP>
    ```
4. Start the app and LiveKit:
    ```bash
    docker compose up -d --build
    ```
    This builds the images from your checkout. To use the prebuilt images from Docker Hub instead ([`mirotalk/lk`](https://hub.docker.com/r/mirotalk/lk) and, for live captions, [`mirotalk/lk-agent`](https://hub.docker.com/r/mirotalk/lk-agent), for `amd64` and `arm64`), pull them and start without `--build`:
    ```bash
    docker compose pull
    docker compose up -d
    ```
    `:latest` follows `main`; each release is also tagged with its version (e.g. `mirotalk/lk:1.5.0` or `mirotalk/lk:1.5`). Keep the checkout on the same version as the images, since `docker-compose.yml`, `livekit.yaml` and `.env` come from it.
5. Put HTTPS in front (required for camera/mic/screen access). [nginx.conf.example](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/nginx.conf.example) is a ready-made Nginx site with Let's Encrypt; the [install script](self-hosting.md#automated-setup) sets it up for you.
6. Open firewall ports: `80/tcp`, `443/tcp`, `7881/tcp` (ICE/TCP) and `7882/udp` (WebRTC media). Keep `3030`, `6379` and `7880` closed to the internet (Nginx proxies them). `docker-compose.yml` publishes the app on `127.0.0.1` only (`APP_BIND_ADDRESS`), since ports Docker publishes bypass host firewalls such as ufw.
7. Optional: set `HOST_USERS` and/or single sign-on (`OIDC_*`) so only your hosts can start meetings (see [Host sign-in](host-controls.md#host-sign-in-optional)).

To enable recording, see [Recording](recording.md); for live streaming, see [Live streaming](streaming.md); for live captions, see [Live captions](captions.md); to notify other systems, see [Webhooks](webhooks.md).

## Production checklist

- `NODE_ENV=production`, a generated `LIVEKIT_API_SECRET` (≥ 32 chars), `TRUST_PROXY=true` behind the proxy, HTTPS for both domains.
- The app must only be reachable through the proxy: with `TRUST_PROXY=true`, a client reaching it directly could set `X-Forwarded-For` to dodge the per-IP rate limits. To be safe even then, list the proxy's addresses instead, e.g. `TRUST_PROXY=loopback, uniquelocal` (a proxy on the same machine or Docker network).
- `HOST_USERS` or single sign-on (`OIDC_*`) set on public servers (otherwise anyone with the URL can start meetings and recordings).
- Image versions are pinned in the compose files; upgrade them deliberately (read the LiveKit release notes first).
- Fix any warning the app logs at startup (e.g. `TRUST_PROXY` off, or streaming without `STREAMING_ALLOWED_HOSTS`).
- Logs are JSON lines on stdout/stderr (`docker compose logs app`), one line per API request plus errors; ship them to your log stack if you have one. Each API request has an id (`requestId`, sent back in the `X-Request-Id` header, or taken from your proxy's), also in `500` answers, so a user's report can be found in the logs.
- **Privacy:** request log lines include the client's IP address (for rate limits and abuse). If your privacy policy needs it, keep logs only briefly, or set `LOG_LEVEL=warn` to log only failed requests. Error reports never include IPs, cookies or request bodies.
- `GET /healthz` is used by the Docker healthcheck; point your uptime monitor at it too. Load balancers should use `GET /readyz` (see [Monitoring](#monitoring)).
- **One app instance by default.** Rate limits, per-room locks, the waiting room and in-browser recording uploads in progress are kept in memory (and uploads on local disk); this is ideal for one VPS. A restart drops the waiting room (guests ask again) and saves uploads in progress as they are. To run several instances behind a load balancer, set `SCALING_MODE=distributed` so they share this state in Redis (see [Scaling](scaling.md)).
- Host passwords in `HOST_USERS` can be stored hashed (`docker compose run --rm app node src/cli/hash-password.ts`, see [Host sign-in](host-controls.md#host-sign-in-optional)).
- Set `OG_URL` (link previews) and, with single sign-on, `OIDC_REDIRECT_URL` to your public `https://` address, so neither is built from the request's `Host` header.

## Monitoring

| Endpoint       | Use                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------ |
| `GET /healthz` | Liveness: the app process is up. Used by the Docker healthcheck; never depends on LiveKit.             |
| `GET /readyz`  | Readiness: `200` when LiveKit's server API (and Redis, when distributed) also answers, `503` otherwise |
| `GET /metrics` | Prometheus metrics, when `METRICS_ENABLED=true`. Protect it with `METRICS_TOKEN` or block it publicly. |

The app asks LiveKit at most every 5 seconds (shared by `/readyz` and `/metrics`), so frequent checks don't add load. Metrics:

| Metric                         | Type  | Description                                                                                                         |
| ------------------------------ | ----- | ------------------------------------------------------------------------------------------------------------------- |
| `mirotalk_livekit_up`          | gauge | `1` if the LiveKit server API is reachable, `0` if not                                                              |
| `mirotalk_rooms`               | gauge | Meetings currently open (omitted while LiveKit is unreachable)                                                      |
| `mirotalk_participants`        | gauge | Participants across all meetings, as counted by LiveKit                                                             |
| `mirotalk_egress_jobs{status}` | gauge | Recording and live streaming jobs by `status` (`starting`, `active`, `ending`); only with recording or streaming on |
| `mirotalk_live_streams`        | gauge | Meetings being streamed live; only with recording or streaming on                                                   |
| `process_*`, `nodejs_*`        | –     | Standard Node.js process metrics (CPU, memory, event loop lag, GC, handles)                                         |

Example Prometheus scrape config (scraping the app directly on the Docker network or host, not through Nginx):

```yaml
scrape_configs:
    - job_name: mirotalk-lk
      authorization:
          credentials: <METRICS_TOKEN>
      static_configs:
          - targets: ['app:3030']
```

LiveKit can expose its own, more detailed Prometheus metrics too (add `prometheus_port` to [livekit.yaml](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/livekit.yaml)).

## Error tracking

Server errors can be sent to any service that accepts the [Sentry SDK](https://docs.sentry.io/platforms/javascript/guides/node/): [Sentry](https://sentry.io) (cloud or self-hosted), [Better Stack Errors](https://betterstack.com/docs/errors/collecting-errors/sentry-sdk/) or [GlitchTip](https://glitchtip.com). Create a project, copy its DSN and set it:

```bash
SENTRY_DSN=https://<key>@<host>/<project-id>
```

Only the DSN changes between services. Every error the server logs is reported (LiveKit API failures, failed recordings or webhooks, unexpected `500`s and crashes) with its stack trace, tagged with the logger scope and the release (`mirotalk-lk@<version>`). Before a crash restarts the container, pending reports are flushed for up to 2 seconds.

Reports never include cookies, request bodies, query strings, `Authorization` headers or client IPs, and outgoing request breadcrumbs keep only the target's origin. Performance tracing is not enabled. With `SENTRY_DSN` empty, the SDK is not loaded at all.

## Analytics

For visitor statistics, point the app at a [Umami](https://umami.is) instance (self-hosted or Umami Cloud) or any tracker that takes the same `data-website-id` attribute:

```bash
STATS_ENABLED=true
STATS_SRC=https://stats.example.com/script.js
STATS_ID=<website id from Umami>
```

The script is added to every page and its origin is allowed in the Content-Security-Policy (`script-src` and `connect-src`). Query strings and hashes are excluded (`data-exclude-search`, `data-exclude-hash`), so room names are never sent to the analytics server.

## Branding

A self-hosted instance can carry your own name, tagline and logo instead of MiroTalk LK's, set in `.env` with no changes to the source:

```bash
BRAND_NAME=Acme Meet
BRAND_TAGLINE=Video meetings for the Acme team
BRAND_LOGO=/brand/logo.svg
```

- `BRAND_NAME` replaces the name in the lobby, the browser tab (`<room> · Acme Meet` in a meeting), the offline page, the [installable app](features.md#installable-app-pwa) and the header and footer of the optional [home page](configuration.md#home-page) (whose tab reads `Acme Meet - <tagline>`). It's also the default `OG_SITE_NAME` and `OG_TITLE` of the [link previews](#link-previews).
- `BRAND_TAGLINE` replaces the lobby's tagline in every language. Set it empty (`BRAND_TAGLINE=`) to leave the tagline out; leave it unset to keep the translated one.
- `BRAND_LOGO` is the logo in the lobby and on the home page, the favicon and the installed app's icon. It's a path on this server (the Content-Security-Policy only allows the app's own images): an SVG, or a square PNG of at least 512×512. With Docker, put it in a `brand` folder next to `docker-compose.yml` and uncomment its volume, which mounts it at `/app/public/brand`:

```yaml
volumes:
    - ./recordings:/app/recordings
    - ./brand:/app/public/brand:ro
```

Each setting can be used alone; without any, nothing changes. Only what names the site changes: the home page's texts about the software it runs on (self-hosting, FAQ) and the footer's copyright, license and source link stay.

## Link previews

Shared meeting links show a preview card (title, description and image) in chat apps and social networks, from Open Graph and Twitter Card tags added to the page. They are on by default with the MiroTalk LK texts and [`public/images/og-image.jpg`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/images/og-image.jpg). To rebrand a self-hosted instance:

```bash
OG_URL=https://meet.example.com
OG_SITE_NAME=Acme Meet
OG_TITLE=Acme Meet
OG_DESCRIPTION=Video meetings for the Acme team.
OG_IMAGE=https://cdn.example.com/acme-og.jpg
OG_IMAGE_ALT=Acme Meet
OG_TWITTER_SITE=@acme
```

`OG_IMAGE` can also be a path on this server, e.g. `/images/acme-og.jpg` (mount it into `public/images/`).

Crawlers need absolute URLs: without `OG_URL` they're built from the address the page was requested on (set `TRUST_PROXY=true` behind a reverse proxy so it's `https://`). The preview always points to the home page, so room names in shared links are never included. Use an image of about 1200×630 (or 2:1). Set `OG_ENABLED=false` to leave the tags out.

The name and icon of the [installable app](features.md#installable-app-pwa) follow `BRAND_NAME` and `BRAND_LOGO` (see [Branding](#branding)). By default they come from [`public/manifest.webmanifest`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/public/manifest.webmanifest) and the PNG icons in [`public/images/brand`](https://github.com/miroslavpejic85/mirotalk-lk/tree/main/public/images/brand) (192×192 and 512×512, a 512×512 _maskable_ one with the logo inside the centre 80%, and a 180×180 `apple-touch-icon.png` for iOS); for sized and maskable icons of your own, mount your files over those instead.

## Embedding in other apps

To show meetings in another web app's `<iframe>`, list its origin in `EMBED_ALLOWED_ORIGINS` (e.g. `https://app.example.com`, `https://` in production). The iframe snippet, links that prefill the lobby and the support widget for your website are in [Integration](integration.md).

## TURN relay for restrictive networks (optional) { #turn }

WebRTC media normally uses UDP `7882` and falls back to TCP `7881`, which covers almost everyone. Networks that block both (some corporate firewalls and guest Wi-Fi) need a **TURN relay**. Like the other MiroTalk projects, MiroTalk LK uses [coturn](../coturn/installation.md): `docker-compose.yml` runs it with the optional `turn` profile, next to Nginx (it doesn't use ports 80/443).

1. Add a DNS record for the TURN domain (e.g. `turn.example.com`) pointing at the server.
2. Get a certificate for it, which coturn reads for TURN over TLS: add the domain to `server_name` in the Nginx site's port 80 block, reload Nginx, then:
    ```bash
    certbot certonly --webroot -w /var/www/letsencrypt --cert-name turn.example.com -d turn.example.com \
        --deploy-hook "docker restart mirotalk-lk-coturn"
    ```
3. In `.env`:
    ```ini
    TURN_DOMAIN=turn.example.com
    # openssl rand -hex 32
    TURN_SECRET=<long random secret>
    # plus recording, captions, whisper if you use them
    COMPOSE_PROFILES=turn
    ```
4. Start it: `docker compose up -d`.
5. Firewall: open `3478/udp`, `3478/tcp` and `5349/tcp` (also in your cloud provider's firewall). With ufw, also let LiveKit's container answer coturn's relay ports: `ufw allow from 172.16.0.0/12 to any port 30000:40000 proto udp`.

The [install script](self-hosting.md#automated-setup) does all of this when you answer yes to its TURN question.

How it works: with `TURN_DOMAIN` set, LiveKit gives each participant short-lived credentials for `turn:<TURN_DOMAIN>:3478` (UDP and TCP) and `turns:<TURN_DOMAIN>:5349` (TLS), signed with `TURN_SECRET` (coturn's `use-auth-secret`), so no password is ever handed out. coturn relays only to this server's LiveKit (`LIVEKIT_NODE_IP`), so nobody can use it to reach other hosts. It uses host networking (Linux only) and relay ports `30000-40000`, which only carry traffic inside the server.

**A coturn you already run** (e.g. for MiroTalk P2P or SFU on the same server: two coturns can't share port `3478`): leave the `turn` profile off and point `TURN_DOMAIN` at it, with its `static-auth-secret` as `TURN_SECRET`, or its fixed `user=` as `TURN_USERNAME` / `TURN_PASSWORD`. Set `TURN_PORT` / `TURN_TLS_PORT` if it doesn't use `3478` / `5349`. For coturn on another server, allow relaying to this server's public IP there (`allowed-peer-ip`).

**Networks that only allow HTTPS** need TURN over TLS on port `443`, which Nginx already uses. Run coturn on a server or IP address of its own with `tls-listening-port=443` (see [Install Coturn](../coturn/installation.md)) and set `TURN_TLS_PORT=443`.

### LiveKit's own TURN server { #livekit-turn }

LiveKit has a TURN server built in. It's off by default and runs instead of coturn or beside it. It relays only to this LiveKit's media ports, so it can't be used to reach other hosts, and it needs no service of its own. `docker-compose.livekit-turn.yml` turns it on:

1. Add a DNS record for its domain (e.g. `turn.example.com`) pointing at `LIVEKIT_NODE_IP`, and get a certificate for it as in step 2 above, with `--deploy-hook "docker restart mirotalk-lk-livekit"` (LiveKit reads the certificate when it starts; the restart briefly drops ongoing meetings, which reconnect).
2. In `.env`:
    ```ini
    # keep the other compose files you use, e.g. docker-compose.scale.yml
    COMPOSE_FILE=docker-compose.yml:docker-compose.livekit-turn.yml
    LIVEKIT_TURN_DOMAIN=turn.example.com
    ```
3. Start it: `docker compose up -d`.
4. Firewall: open `443/udp` and `5349/tcp`.

It serves TURN over UDP on `443` (`LIVEKIT_TURN_UDP_PORT`; Nginx only uses TCP `443`, and networks that only allow web traffic often leave UDP `443` open), and TURN over TLS on `5349` (`LIVEKIT_TURN_TLS_PORT`).

**Both at once:** keep `TURN_DOMAIN` (the bundled coturn or your own) and add LiveKit's. Participants get both and use whichever gets through. The bundled coturn already takes `5349`, so set `LIVEKIT_TURN_TLS_PORT` to another port (e.g. `5350`) and open that one. Both can share one domain and certificate.

To see what a network allows, open the lobby there and click **Test your connection**: it shows whether media goes direct over UDP, over TCP or through the TURN relay, and whether the relay is reachable from there: it is tried whenever the server has one, even when it isn't needed, so a broken TURN setup shows up before someone behind a strict firewall needs it.
