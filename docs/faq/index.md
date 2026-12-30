# Frequently Asked Questions

<div class="faq-chooser-marker" aria-hidden="true"></div>

Find short, practical answers about MiroTalk products, self-hosting, WebRTC, licensing, and troubleshooting. Pick a topic below or scroll through the sections.

[Browse by topic](#browse-by-topic){ .md-button .md-button--primary }
[Open the interactive FAQ](../sites/faq.html){ .md-button }

## Browse by topic

<div class="chooser-grid">
    <a class="chooser-choice choice-sfu" href="#general">
        <span class="chooser-code">GEN</span>
        <span class="chooser-copy"><strong>General</strong><small>What MiroTalk and WebRTC are, and how they compare</small></span>
    </a>
    <a class="chooser-choice choice-p2p" href="#products">
        <span class="chooser-code">PROD</span>
        <span class="chooser-copy"><strong>Products</strong><small>Which product fits your use case</small></span>
    </a>
    <a class="chooser-choice choice-c2c" href="#self-hosting-deployment">
        <span class="chooser-code">HOST</span>
        <span class="chooser-copy"><strong>Self-hosting & deployment</strong><small>Install with Docker, Node.js, proxies, and SSL</small></span>
    </a>
    <a class="chooser-choice choice-bro" href="#stun-turn-servers">
        <span class="chooser-code">TURN</span>
        <span class="chooser-copy"><strong>STUN & TURN servers</strong><small>Connectivity behind firewalls and NAT</small></span>
    </a>
    <a class="chooser-choice choice-admin" href="#configuration">
        <span class="chooser-code">CFG</span>
        <span class="chooser-copy"><strong>Configuration</strong><small>Environment settings and server options</small></span>
    </a>
    <a class="chooser-choice choice-sfu" href="#api-integration">
        <span class="chooser-code">API</span>
        <span class="chooser-copy"><strong>API & integration</strong><small>REST APIs, webhooks, and iframe embedding</small></span>
    </a>
    <a class="chooser-choice choice-p2p" href="#features">
        <span class="chooser-code">FEAT</span>
        <span class="chooser-copy"><strong>Features</strong><small>Streaming, WHIP, SIP, remote control, and more</small></span>
    </a>
    <a class="chooser-choice choice-c2c" href="#licensing">
        <span class="chooser-code">LIC</span>
        <span class="chooser-copy"><strong>Licensing</strong><small>AGPLv3 and commercial options</small></span>
    </a>
    <a class="chooser-choice choice-bro" href="#room-customization">
        <span class="chooser-code">ROOM</span>
        <span class="chooser-copy"><strong>Room customization</strong><small>Branding, UI, and room behavior</small></span>
    </a>
    <a class="chooser-choice choice-admin" href="#scaling-architecture">
        <span class="chooser-code">SCALE</span>
        <span class="chooser-copy"><strong>Scaling & architecture</strong><small>Capacity, workers, and large meetings</small></span>
    </a>
    <a class="chooser-choice choice-sfu" href="#updates-maintenance">
        <span class="chooser-code">UPD</span>
        <span class="chooser-copy"><strong>Updates & maintenance</strong><small>Upgrade and keep deployments healthy</small></span>
    </a>
    <a class="chooser-choice choice-p2p" href="#internationalization">
        <span class="chooser-code">I18N</span>
        <span class="chooser-copy"><strong>Internationalization</strong><small>Languages and localization</small></span>
    </a>
    <a class="chooser-choice choice-c2c" href="#database-email">
        <span class="chooser-code">DB</span>
        <span class="chooser-copy"><strong>Database & email</strong><small>Storage, SMTP, and notifications</small></span>
    </a>
    <a class="chooser-choice choice-bro" href="#security">
        <span class="chooser-code">SEC</span>
        <span class="chooser-copy"><strong>Security</strong><small>Hardening and safe deployments</small></span>
    </a>
    <a class="chooser-choice choice-admin" href="#troubleshooting">
        <span class="chooser-code">FIX</span>
        <span class="chooser-copy"><strong>Troubleshooting</strong><small>Fix video, audio, and connection problems</small></span>
    </a>
</div>

## Go deeper

Need more than a quick answer? These guides cover the details.

<div class="chooser-grid">
    <a class="chooser-choice choice-sfu" href="../sites/faq.html">
        <span class="chooser-code">FAQ</span>
        <span class="chooser-copy"><strong>Interactive FAQ</strong><small>Search and filter every answer in the visual view</small></span>
    </a>
    <a class="chooser-choice choice-p2p" href="../sites/projects.html">
        <span class="chooser-code">PICK</span>
        <span class="chooser-copy"><strong>Choose a product</strong><small>Match a goal to the right MiroTalk product</small></span>
    </a>
    <a class="chooser-choice choice-c2c" href="../overview/">
        <span class="chooser-code">ARCH</span>
        <span class="chooser-copy"><strong>Compare architectures</strong><small>Mesh, SFU, and MCU side by side</small></span>
    </a>
    <a class="chooser-choice choice-bro" href="../self-host/">
        <span class="chooser-code">DEPLOY</span>
        <span class="chooser-copy"><strong>Self-hosting guide</strong><small>Step-by-step installation for every product</small></span>
    </a>
    <a class="chooser-choice choice-admin" href="../sites/compare.html">
        <span class="chooser-code">VS</span>
        <span class="chooser-copy"><strong>Compare alternatives</strong><small>MiroTalk vs Zoom, Meet, Jitsi, and Whereby</small></span>
    </a>
    <a class="chooser-choice choice-web" href="../cloud/">
        <span class="chooser-code">CLOUD</span>
        <span class="chooser-copy"><strong>MiroTalk Cloud</strong><small>Skip the infrastructure with the managed service</small></span>
    </a>
</div>

---

## General

??? question "What is MiroTalk?"

    MiroTalk is an open-source, self-hosted suite of **WebRTC-based** applications for real-time video conferencing, live broadcasting, and communication. It includes multiple products designed for different use cases — from one-on-one calls to large-scale meetings and live streaming.

    - 🏆 **MiroTalk SFU** — Group video conferencing (large meetings, webinars)
    - 🎥 **MiroTalk LK** — Simple video meetings powered by LiveKit
    - 🚀 **MiroTalk P2P** — Peer-to-peer video calls (small groups)
    - ✨ **MiroTalk C2C** — Client-to-client cam-2-cam communication
    - 🎲 **MiroTalk RND** — Random one-to-one video matching
    - 📡 **MiroTalk BRO** — One-to-many live broadcasting
    - 🟢 **MiroTalk CME** — Instant click-to-call video calls
    - 🛠 **MiroTalk WEB** — Meeting room scheduler and manager
    - ⚙️ **MiroTalk ADMIN** — Centralized dashboard to manage all instances

    See the [ecosystem overview](../sites/overview.html) for how the products fit together, or the [story behind MiroTalk](../sites/story.html).

??? question "What is WebRTC?"

    **WebRTC** (Web Real-Time Communication) is an open-source technology that enables real-time audio, video, and data communication directly in web browsers without requiring plugins or additional software. MiroTalk is built entirely on top of WebRTC.

??? question "What are the differences between Mesh, SFU, and MCU architectures?"

    - **Mesh (P2P):** Each participant connects directly to every other participant. Low latency but bandwidth and CPU usage grow with more participants. Best for 2–4 users.
    - **SFU (Selective Forwarding Unit):** A central server receives all streams and selectively forwards them to participants. Reduced bandwidth per participant, ideal for 5+ users.
    - **MCU (Multipoint Control Unit):** The server mixes all streams into a single composite stream. Most resource-intensive on the server side.

    See [Compare architectures](../overview/index.md) for a detailed side-by-side comparison.

??? question "How does MiroTalk compare to Zoom, Google Meet, Jitsi, or Whereby?"

    MiroTalk is **open source and self-hosted**, so you control your servers, data, branding, and costs. Hosted services such as Zoom, Google Meet, and Whereby run on the provider's infrastructure.

    - [MiroTalk vs Zoom, Google Meet, Teams, Whereby & Jitsi](../sites/compare.html): overview of all alternatives
    - [MiroTalk vs Zoom](../sites/mirotalk-vs-zoom.html)
    - [MiroTalk vs Jitsi Meet](../sites/mirotalk-vs-jitsi.html)
    - [MiroTalk vs Whereby Embedded](../sites/mirotalk-vs-whereby.html)

    Looking for a self-hosted Jitsi Meet alternative? **MiroTalk LK** offers a similar meeting experience on [LiveKit](https://livekit.io): one Docker Compose stack (app, LiveKit, Redis) with recording, live streaming, captions, and host controls built in. See [MiroTalk LK](../mirotalk-lk/index.md).

---

## Products

??? question "Which MiroTalk product should I choose?"

    | Product | Best For | Max Users | Architecture |
    |---------|----------|-----------|--------------|
    | **SFU** | Large meetings, webinars, conferences | 50–1000+ (with scaling) | Selective Forwarding Unit |
    | **LK** | Meetings and webinars on LiveKit (self-hosted or LiveKit Cloud) | Up to 100 per room by default (more with LiveKit clusters) | Selective Forwarding Unit (LiveKit) |
    | **P2P** | Small group calls, embedded apps | 2–4 participants | Peer-to-Peer (Mesh) |
    | **C2C** | Private cam-2-cam, direct messaging | 2 participants | Peer-to-Peer (Mesh) |
    | **RND** | Random one-to-one video chat with new people | 2 participants x Match | Peer-to-Peer (Mesh) |
    | **BRO** | Live broadcasting, one-to-many streaming | 1 broadcaster + viewers | P2P (Mesh) or SFU |
    | **CME** | Instant 1:1 video calls, support, consultations | 2 participants x Call | Peer-to-Peer (Mesh) |
    | **WEB** | Meeting scheduling and management | N/A (scheduler) | Web-based |

    For large group calls and scalability, choose **SFU**. For group meetings on a LiveKit media server (your own or LiveKit Cloud), choose **LK**. For lightweight, low-latency small calls, choose **P2P**. For random one-to-one matching, choose **RND**.

    Not sure yet? Use the [interactive product chooser](../sites/projects.html) or see the [ecosystem overview](../sites/overview.html).

    Product pages: [SFU](../sites/sfu.html), [LK](../sites/lk.html), [P2P](../sites/p2p.html), [C2C](../sites/c2c.html), [RND](../sites/rnd.html), [BRO](../sites/bro.html), [CME](../sites/cme.html), [WEB](../sites/web.html), [ADMIN](../sites/admin.html).

??? question "How many users can MiroTalk SFU handle?"

    MiroTalk SFU supports both **vertical** and **horizontal** scaling:

    **Vertical Scaling (Single Server):**

    - 4-core CPU: ~400 users
    - 8-core CPU: ~800 users
    - 16-core CPU: ~1600 users
    - Formula: `numWorkers × ~100 users`

    **Horizontal Scaling (Multiple Servers):**

    - Multiple SFU servers behind a load balancer (Nginx/HAProxy)
    - Uses consistent hashing on room parameters for sticky sessions
    - Example: 3 servers × 800 users = 2400+ total users

??? question "What is MiroTalk LK, and how is it different from MiroTalk SFU?"

    Both are group meeting apps that route media through a **Selective Forwarding Unit**. The difference is the media server behind them and how you run it:

    | | **MiroTalk SFU** | **MiroTalk LK** |
    |---|---|---|
    | Media server | [mediasoup](https://mediasoup.org), built into the Node.js app | [LiveKit](https://livekit.io), run next to the app or as LiveKit Cloud |
    | Deployment | One Node.js app or Docker container | Docker Compose: app, LiveKit, and Redis (plus optional Egress and captions) |
    | Media ports | `40000-40100` TCP & UDP | `7881/tcp` and `7882/udp` |
    | Scaling | Workers per CPU core, servers behind a load balancer with room hashing | Stateless app instances sharing Redis, LiveKit clusters and regions |
    | Extras | WHIP ingest and publish, RTMP, SIP phone, RustDesk remote control, REST API | Server or in-browser recording, RTMP streaming, live captions, optional end-to-end encryption, single sign-on for hosts |

    Choose **LK** if you already run (or prefer) LiveKit, want to use LiveKit Cloud, or want a focused meeting app with host controls, a waiting room, webinar mode, recording, and captions. Choose **SFU** for the widest feature set in a single self-contained app.

    See the [MiroTalk LK docs](../mirotalk-lk/index.md) and the [LK product page](../sites/lk.html).

??? question "Do MiroTalk LK participants need to install anything or create an account?"

    No. Everyone joins from the browser with the invite link (`/?room=my-room`). The app can optionally be [installed as a PWA](../mirotalk-lk/features.md#installable-app-pwa) for its own window and icon. Only hosts may need to sign in, and only if [host sign-in](../mirotalk-lk/host-controls.md#host-sign-in-optional) is turned on.

??? question "Which browsers does MiroTalk LK support?"

    Current versions of Chrome, Edge, Firefox, and Safari, on desktop and mobile. A few extras depend on the browser: [picture-in-picture](../mirotalk-lk/features.md#picture-in-picture) needs Document Picture-in-Picture (not in Firefox or Safari), and [in-browser recording](../mirotalk-lk/recording.md#in-the-hosts-browser) produces WebM in Chrome, Edge, and Firefox and MP4 in Safari.

??? question "How many people can join a MiroTalk LK meeting?"

    Up to 100 by default (`room.max_participants` in [`livekit.yaml`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/livekit.yaml)), view-only [webinar](../mirotalk-lk/host-controls.md#webinar-mode) attendees included. In practice the limit is your server's CPU and bandwidth. For bigger meetings, use webinar mode so only the people on stage send video, or see [LK scaling](../mirotalk-lk/scaling.md).

??? question "Can MiroTalk BRO handle large-scale broadcasts?"

    Yes. MiroTalk BRO supports both **P2P** and **SFU** broadcasting modes.

    - **P2P** (default) uses direct peer-to-peer WebRTC connections and works best for **small audiences**.
    - **SFU** routes media through a built-in **mediasoup** server and is better suited for **larger broadcasts** and **100+ viewers**, depending on server capacity and network setup.

    For large-scale broadcasts, use **MiroTalk BRO in SFU mode**. See the [MiroTalk BRO](../sites/bro.html) page for details.

??? question "What is MiroTalk WEB?"

    MiroTalk WEB is a browser-based **meeting room scheduler** that lets you organize and manage meetings. It integrates links to all MiroTalk products, uses a MongoDB backend for storing meeting/room data, and optionally supports email verification. Default port: `9000`. See the [MiroTalk WEB](../sites/web.html) page for details.

??? question "What is MiroTalk ADMIN?"

    MiroTalk ADMIN is a centralized dashboard for managing all your MiroTalk instances. It supports:

    - Starting, stopping, and restarting services
    - Updating all products
    - Editing configurations
    - Managing via **SSH**, **Docker**, or **PM2**

    See the [MiroTalk ADMIN](../sites/admin.html) page for details.

??? question "Is there a MiroTalk desktop app?"

    Yes. [MiroTalk Desktop](../mirotalk-desktop/index.md) is a tiny open-source tray app for **Windows**, **macOS**, and **Linux**. It lets you:

    - Create, join, and rejoin meetings on your **SFU**, **LK**, **P2P**, **C2C**, **BRO**, **CME**, and **WEB** servers in one click
    - Add as many self-hosted servers as you like and see whether they are online
    - See who is online on **CME** and call them directly
    - Use a global shortcut (`Ctrl/⌘+Shift+M`) and launch at login

    Meetings open in your browser. Desktop does not replace any MiroTalk server. Download it from [GitHub Releases](https://github.com/miroslavpejic85/mirotalk-desktop/releases/latest).

---

## Self-Hosting & Deployment

??? question "How can I self-host MiroTalk?"

    MiroTalk supports multiple deployment methods:

    1. **Manual (Node.js):** Clone the repo, configure `.env` and `config.js`, run with `npm start`. Recommended OS: Ubuntu 22.04 LTS.
    2. **Docker / Docker Compose:** Pre-built images on Docker Hub. Recommended for production.
    3. **PM2 Process Manager:** Keeps services running with auto-restart on failure.
    4. **Cloudron:** One-click deployment with automatic updates and backups.
    5. **Bash Scripts:** Automated install/uninstall/update scripts available for each product.

??? question "Are there automated install scripts for MiroTalk?"

    Yes. For a clean **Ubuntu 22.04 / 24.04 LTS** server with root access and a domain pointing to its public IPv4, ready-made **install, update and uninstall** scripts are available for:

    - **MiroTalk:** SFU, LK, P2P, C2C, RND, BRO, WEB, CME
    - **Extras:** Coturn, Whisper, RustDesk

    Example (MiroTalk SFU):

    ```bash
    wget -qO sfu-install.sh https://docs.mirotalk.com/scripts/sfu/sfu-install.sh \
      && chmod +x sfu-install.sh \
      && ./sfu-install.sh
    ```

    When prompted, enter your domain or subdomain and wait for the installation to finish. RustDesk is the exception: no domain is needed, since the server public IP is detected automatically. See the [Setup Guide](../scripts/about.md) for all scripts.

??? question "What are the server requirements?"

    - **OS:** Ubuntu 22.04 LTS (recommended)
    - **Runtime:** Node.js LTS + npm
    - **SFU additional:** Ports `40000-40100` (TCP & UDP) for media traffic
    - **LK additional:** Node.js 22.18+ or Docker Compose (app, LiveKit, Redis); ports `7881/tcp` and `7882/udp` for media traffic
    - **Reverse proxy:** Nginx or Apache with SSL (Let's Encrypt via Certbot)
    - **TURN server:** Recommended for production (coturn)

    Default ports:

    | Product | Port |
    |---------|------|
    | P2P     | 3000 |
    | SFU     | 3010 |
    | LK      | 3030 |
    | BRO     | 3016 |
    | C2C     | 8080 |
    | RND     | 4010 |
    | CME     | 8000 |
    | WEB     | 9000 |

    **MiroTalk LK** on a server needs Ubuntu 22.04 or 24.04 with at least 2 vCPUs, 2 GB RAM, and 20 GB disk, plus two DNS records: one for the app (`https://meet.example.com`) and one for LiveKit signalling (`wss://livekit.example.com`, set in `LIVEKIT_URL`). The [install script](../mirotalk-lk/self-hosting.md#automated-setup) sets up Docker, Nginx, and Let's Encrypt for you. See [LK requirements and ports](../mirotalk-lk/self-hosting.md#requirements).

??? question "Can MiroTalk LK use LiveKit Cloud instead of my own LiveKit server?"

    Yes. Skip the LiveKit container and set `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` from your [LiveKit Cloud](https://cloud.livekit.io) project. See [Try MiroTalk LK locally](../mirotalk-lk/self-hosting.md#try-it-locally).

??? question "Can I run MiroTalk LK without Docker?"

    The app itself runs on Node.js 22.18 or later (`npm install && npm start`), but it needs a LiveKit server (your own or LiveKit Cloud). Docker Compose is the supported way to run the app, LiveKit, Redis, and the optional services together. See [Development](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/development.md).

??? question "How do I deploy MiroTalk with Docker Compose?"

    Each MiroTalk product provides a `docker-compose.yml` template. For SFU, note that `network_mode: 'host'` is required for optimal WebRTC performance. Pull the pre-built images from Docker Hub, configure your `.env` file, and run:

    ```bash
    docker-compose up -d
    ```

    Refer to the [Docker Compose](../utility/docker-compose.md) utility page for details.

    **MiroTalk LK** ships its own `docker-compose.yml` that runs the app, LiveKit, and Redis together. Optional services (recording with LiveKit Egress, live captions, self-hosted Whisper) are turned on with `COMPOSE_PROFILES` in `.env`. See the [LK self-hosting](../mirotalk-lk/self-hosting.md) and [production deployment](../mirotalk-lk/deployment.md) guides.

??? question "Can I deploy MiroTalk on Cloudron?"

    Yes. MiroTalk supports **Cloudron** for one-click deployment with automatic updates, backups, and integrated user management. See the [Cloudron](../cloudron/cloudron.md) guide for setup instructions.

??? question "How do I use a reverse proxy (Nginx/Apache) with MiroTalk?"

    Configure Nginx or Apache as a reverse proxy to:

    - Run MiroTalk on any port while accessing it without a port number
    - Enable **SSL/TLS** encryption (via Let's Encrypt / Certbot)
    - Support **WebSocket** connections (required for signaling)
    - Enable **HTTP/2** for better performance

    Each product's self-hosting guide includes sample Nginx configuration.

    **MiroTalk LK** needs two hostnames behind the proxy: one for the app (`https://meet.example.com`) and one for LiveKit signalling (`wss://livekit.example.com`). Media still goes straight to LiveKit on `7881/tcp` and `7882/udp`, not through the proxy. See [LK manual setup (Nginx)](../mirotalk-lk/self-hosting.md#4-nginx-and-lets-encrypt).

---

## STUN & TURN Servers

??? question "What are STUN and TURN servers, and why do I need them?"

    - **STUN** (Session Traversal Utilities for NAT): Discovers your public IP and port to help establish direct peer-to-peer connections. It does **not** relay media traffic.
    - **TURN** (Traversal Using Relays Around NAT): Acts as an intermediary to relay media traffic when a direct connection fails (e.g., behind restrictive firewalls or symmetric NATs).

    For production deployments, a **TURN server** is recommended to ensure connectivity for all users. See the [STUN & TURN](../coturn/stun-turn.md) guide for more details.

    **MiroTalk LK** falls back to TCP when UDP is blocked, which covers most networks. For networks that block both, it runs coturn too (the optional `turn` profile, or a coturn you already run), or LiveKit's own TURN server, or both, and LiveKit hands out short-lived credentials for them. In the lobby, **Test your connection** shows whether media goes over UDP, TCP, or a TURN relay. See [LK TURN relay](../mirotalk-lk/deployment.md#turn).

??? question "How do I set up a TURN server with coturn?"

    [Coturn](../coturn/installation.md) is the recommended open-source STUN/TURN server:

    1. Install coturn on your server (Docker or manual installation)
    2. Obtain an SSL certificate (Let's Encrypt / Certbot)
    3. Configure `/etc/turnserver.conf` with your domain, credentials, and ports
    4. Secure it by blocking private IPs, using strong credentials, and running as a dedicated user

    Ports used:

    - STUN: `3478` (UDP/TCP)
    - TURNS: `5349` (TLS-encrypted)

---

## Configuration

??? question "What configuration files does MiroTalk use?"

    All MiroTalk products use two main configuration files:

    1. **`config.js`** — Non-sensitive settings: application behavior, features, branding, API settings.
    2. **`.env`** — Sensitive credentials: API keys, secrets, database URLs. Stored in `.gitignore`.

    Refer to each product's [configurations](../mirotalk-sfu/configurations.md) page for available options.

    **MiroTalk LK** is configured only through **`.env`** (there is no `config.js`); the LiveKit server has its own `livekit.yaml`. After editing `.env`, run `docker compose up -d` so the containers pick up the change. See the [LK configuration](../mirotalk-lk/configuration.md) reference.

??? question "What are the critical SFU configuration settings?"

    Key `.env` settings for MiroTalk SFU:

    ```bash
    ENVIRONMENT=production
    SFU_ANNOUNCED_IP=Your_Server_IP_or_Domain
    SFU_MIN_PORT=40000
    SFU_MAX_PORT=40100
    SFU_NUM_WORKERS=<CPU_core_count>
    SFU_SERVER=true
    JWT_SECRET=your_random_secret       # required: openssl rand -hex 32
    API_KEY_SECRET=your_own_api_key     # required to use the REST API: openssl rand -hex 32
    ```

    Ensure firewall rules allow:

    - Port `3010/TCP` (HTTP/signaling)
    - Ports `40000-40100` (TCP & UDP, RTC media)

??? question "What are the critical LK configuration settings?"

    Key `.env` settings for MiroTalk LK:

    ```bash
    LIVEKIT_URL=wss://livekit.example.com
    LIVEKIT_API_KEY=your_key
    LIVEKIT_API_SECRET=your_secret_at_least_32_chars
    LIVEKIT_NODE_IP=Your_Server_Public_IPv4
    SESSION_SECRET=another_secret_at_least_32_chars
    HOST_USERS=alice:StrongPassword   # optional: only these hosts can start meetings
    ```

    `LIVEKIT_NODE_IP` must be the server's **public** IPv4, never a Docker or LAN address. Open `80/tcp`, `443/tcp`, `7881/tcp`, and `7882/udp`, and keep `3030`, `6379`, and `7880` closed to the internet. With LiveKit Cloud, set only the `LIVEKIT_*` values from your project. See the [LK configuration](../mirotalk-lk/configuration.md) reference.

---

## API & Integration

??? question "Does MiroTalk have a REST API?"

    Yes. Most MiroTalk products expose a **REST API** with endpoints such as:

    - `/api/v1/stats` — Get active rooms and user count
    - `/api/v1/meetings` — List active meetings
    - `/api/v1/whip` — Create a WHIP endpoint and token for a room (SFU)
    - Swagger docs at `/api/v1/docs`

    Requests are authenticated with your `API_KEY_SECRET` in the `authorization` header. Code examples are provided in JavaScript, PHP, Python, and Bash.

    **MiroTalk SFU**, **P2P**, **C2C**, **BRO** and **CME** refuse every request with `403` while `API_KEY_SECRET` is empty or still the default one. Set your own key first ([SFU](../mirotalk-sfu/api.md#api-key), [P2P](../mirotalk-p2p/api.md#api-key), [C2C](../mirotalk-c2c/api.md#api-key), [BRO](../mirotalk-bro/api.md#api-key), [CME](../mirotalk-cme/api.md#api-key)).

    **MiroTalk LK** has its own HTTP API: `POST /api/token` issues LiveKit access tokens, and `/api/host/*` endpoints run host actions (mute, remove, lock, waiting room, webinar mode, recording, live streaming, captions). Host endpoints are authorized with the caller's LiveKit token and role. See the [LK HTTP API](../mirotalk-lk/api.md).

??? question "How can I embed MiroTalk in my website?"

    MiroTalk supports multiple integration methods:

    **Simple iframe:**

    ```html
    <iframe
      allow="camera; microphone; speaker-selection; display-capture; fullscreen; clipboard-read; clipboard-write; web-share; autoplay; picture-in-picture; screen-wake-lock"
      src="https://your-domain.com/newroom"
      style="width: 100vw; height: 100vh; border: 0px;">
    </iframe>
    ```

    **IframeAPI:** Full programmatic control with JavaScript.

    **Widget.js:** A support-style widget with drag, online status, and custom headers.

    Configurable parameters include: `room`, `name`, `avatar`, `audio`, `video`, `screen`, `chat`, `hide`, `notify`, `token`.

    See each product's [integration](../mirotalk-sfu/integration.md) page for details.

    **MiroTalk LK** only allows embedding from origins you list in `EMBED_ALLOWED_ORIGINS` (for example `https://app.example.com`). Then embed `https://meet.example.com/?room=my-room` with the same `allow` attributes. See [LK embedding in other apps](../mirotalk-lk/integration.md). For a "Need help?" button that starts a call with your team, add the [LK support widget](../mirotalk-lk/integration.md#support-widget).

---

## Features

??? question "Can I live stream to YouTube or Twitch with MiroTalk?"

    Yes, **MiroTalk SFU** supports **RTMP streaming** to platforms like YouTube, Twitch, and others. Two server options are available:

    1. **Node Media Server** — With admin dashboard and API
    2. **Nginx RTMP** — Lightweight option

    Both require **FFmpeg**. See the [RTMP](../mirotalk-sfu/rtmp.md) guide for setup.

    For sub-second latency to WHIP-ready platforms and media servers, use [WHIP publish](../mirotalk-sfu/whip-publish.md) instead: it needs no RTMP server and no FFmpeg.

    **MiroTalk LK** streams to YouTube, Twitch, Facebook, or any RTMP/RTMPS server through **LiveKit Egress**: a host or co-host starts the stream from the meeting, with no extra RTMP server. See [LK live streaming](../mirotalk-lk/streaming.md).

??? question "Can MiroTalk record meetings and show live captions?"

    Yes, in **MiroTalk LK**:

    - **Recording:** the host or a co-host records **on the server** (LiveKit Egress, `RECORDING_ENABLED=true`) or **in their browser** (no setup). Server recordings and uploaded in-browser recordings are saved to `./recordings` (`/root/mirotalk-lk/recordings` with the install script) or to S3-compatible storage when `S3_BUCKET` is set. In-browser recordings kept _On this device_ are downloaded by the host and never uploaded. See [LK recording](../mirotalk-lk/recording.md).
    - **Live captions:** speech-to-text with self-hosted **Whisper**, **OpenAI**, or **Deepgram**, turned on by the host during the meeting. See [LK live captions](../mirotalk-lk/captions.md).

    Recording on the server, live streaming, and captions are unavailable when a meeting uses end-to-end encryption.

??? question "Can I stream OBS, FFmpeg, or GStreamer into a MiroTalk SFU room?"

    Yes. **MiroTalk SFU** supports **WHIP ingest** ([RFC 9725](https://www.rfc-editor.org/rfc/rfc9725.html)). The stream shows up in the room as a regular participant tile with **sub-second latency**, with no RTMP server and no transcoding.

    **Compatible clients:** OBS Studio 30+, FFmpeg 8+ (`-f whip`), GStreamer (`whipclientsink`), Larix Broadcaster, vMix, browser WHIP libraries, and another MiroTalk SFU room.

    **Setup overview:**

    1. Enable it in the SFU `.env` and restart MiroTalk:

    ```env
    WHIP_ENABLED=true
    API_ALLOW_WHIP=true
    ```

    2. Get the endpoint and a token: call `POST /api/v1/whip` with your `API_KEY_SECRET`, or have a presenter open **Settings → WHIP publish → Receive in this room** and click **Create token**.
    3. In the encoder, set the server to `https://your.domain/whip/room-name` and paste the token. In OBS, choose **Service: WHIP** and the **Opus** audio encoder.

    The room must be **active** (at least one participant joined): WHIP never creates rooms. A token is always required, while the room password and lobby do not apply. Presenters can **eject** or **ban** a WHIP stream like any participant. Supported codecs are Opus audio and H.264, VP8, or VP9 video. See the [WHIP ingest](../mirotalk-sfu/whip.md) guide.

??? question "Can I publish from a MiroTalk SFU room to another room or a media server?"

    Yes. Presenters can use **Settings → WHIP publish** to send their **camera** or **screen** and **microphone** to any WHIP endpoint, straight from the browser: **another MiroTalk room**, a **media server** (MediaMTX, LiveKit, Janus), or a **streaming platform** (Cloudflare Stream, Dolby.io).

    The stream runs on its own send-only WebRTC connection, separate from the meeting, with no extra software. Publishing to an external endpoint needs no server setup. Authentication can be **None**, a **Bearer token**, or **Username and password**, and credentials are never saved in the browser.

    To publish into another MiroTalk room, create a token in the destination room (**Receive in this room → Create token**) and paste the endpoint and token in the source room. The destination server needs WHIP ingest enabled and must allow your origin in `CORS_ORIGIN` when the rooms are on different domains. **Test with this room** checks the setup without a second server. See the [WHIP publish](../mirotalk-sfu/whip-publish.md) guide.

??? question "Can a presenter remotely control a participant's computer in MiroTalk SFU?"

    Yes. **MiroTalk SFU** supports consent-based **remote control** powered by [RustDesk](https://rustdesk.com). MiroTalk only brokers the handshake (RustDesk ID + one-time password); the remote session itself runs through the RustDesk clients and **your own self-hosted RustDesk server**. No MiroTalk code changes are needed.

    **Setup overview:**

    1. Deploy the RustDesk server (`hbbs` + `hbbr`) with Docker, or use the automated `rustdesk-install.sh` script (no domain required).
    2. Open the firewall ports: `21115-21119/tcp` and `21116/udp` (plus `21114/tcp` for Pro).
    3. Configure **every** RustDesk client (presenter and participant) with the same ID/Relay server and public key (`id_ed25519.pub`).
    4. Enable it in the SFU `.env` and restart MiroTalk:

    ```env
    REMOTE_CONTROL_ENABLED=true
    REMOTE_CONTROL_SERVER_HOST=rustdesk.yourdomain.com   # ID server (or IP), shown on /remote-control/setup
    REMOTE_CONTROL_SERVER_KEY=<contents of id_ed25519.pub>  # PUBLIC key only
    ```

    Optional: `REMOTE_CONTROL_SERVER_RELAY`, `REMOTE_CONTROL_SERVER_API`, `REMOTE_CONTROL_DOWNLOAD_URL`, `REMOTE_CONTROL_DOWNLOAD_URL_PUBLIC`.

    **Usage:** the presenter opens the participants menu and selects **Remote control**, the participant accepts and shares their RustDesk ID + one-time password, then the presenter clicks **Open RustDesk** and enters the password.

    Keep the RustDesk data volume, because deleting it changes the key and breaks all configured clients. See the [RustDesk + SFU Remote Control](../mirotalk-sfu/rustdesk.md) guide.

??? question "Does MiroTalk SFU support SIP phone calls?"

    Yes, as an **experimental** feature. The built-in **SIP phone** panel (**Settings → SIP phone**) lets you register SIP users inside a room and place extension-to-extension calls. It is compatible with most SIP servers exposing **WSS (WebSocket Secure)** transport, such as Kamailio, Asterisk, FreeSWITCH, and OpenSIPS. A Docker-based Kamailio demo is included in the SFU repository. See the [SIP phone](../mirotalk-sfu/sip.md) guide.

??? question "What is Host Protection?"

    Host Protection adds authentication to your MiroTalk rooms:

    - `HOST_PROTECTED=true` — Require login to create rooms
    - `HOST_USER_AUTH=true` — Require login for all participants
    - **JWT tokens** for direct room access (configurable expiration, default: 1 hour)

    See the host protection guides for [P2P](../mirotalk-p2p/host-protection.md) and [SFU](../mirotalk-sfu/host-protection.md).

    **MiroTalk LK** uses **host sign-in** instead: only users in `HOST_USERS` and/or users signed in with **single sign-on (OpenID Connect)** can start meetings, while guests join from the invite link without an account. Combine it with room passwords, a waiting room, and optional end-to-end encryption. See [LK host controls & room access](../mirotalk-lk/host-controls.md).

??? question "Can I choose what guests can use in a meeting, or lock features for privacy?"

    Yes, in **MiroTalk SFU** and **MiroTalk P2P**:

    - **Presenters** choose what guests can use (chat, screen sharing, files, recording, transcription and more) in the moderator settings, or pick a preset: **Open**, **Webinar** or **Private**.
    - **Server owners** lock features for every room with `POLICY_*` in the `.env`, or from the **Feature Policy** page of [MiroTalk Admin](../mirotalk-admin/index.md#feature-policy). A locked feature can't be changed by the presenters.
    - **Developers** set the permissions of a room in the API token.

    See the guest permissions guides for [SFU](../mirotalk-sfu/guest-permissions.md) and [P2P](../mirotalk-p2p/guest-permissions.md). For **MiroTalk LK**, see [Moderation](../mirotalk-lk/host-controls.md#moderation).

??? question "Does MiroTalk support Webhooks?"

    Yes. MiroTalk can send HTTP POST notifications to a configured endpoint on events such as:

    - `join` — A user joins a room
    - `disconnect` — A user leaves a room

    The payload includes event type and relevant data in JSON format. See the webhook guides for [P2P](../mirotalk-p2p/webhook.md) and [SFU](../mirotalk-sfu/webhook.md).

    **MiroTalk LK** sends `room.started`, `room.ended`, `recording.finished`, and `stream.finished` to the URLs in `WEBHOOK_URLS`, signed with HMAC-SHA256 when `WEBHOOK_SECRET` is set. See [LK webhooks](../mirotalk-lk/webhooks.md).

??? question "Can I rebrand MiroTalk with my own logo and colors?"

    Yes, rebranding is available with a **Regular** or **Extended** license:

    - **HTML Injection mode:** Customize text and labels via `.env` (`BRAND_HTML_INJECTION=true`)
    - **Full customization:** Edit frontend files directly (landing page, room pages, Open Graph tags)

    See the rebranding guides for [P2P](../mirotalk-p2p/rebranding.md) and [SFU](../mirotalk-sfu/rebranding.md).

??? question "Is MiroTalk white-label? Can I remove MiroTalk branding?"

    Yes. With a **Regular** or **Extended** license, you can white-label MiroTalk and run it under your own name, domain, and brand.

    Branding is configured in **`.env`**. `config.js` (created from `config.template.js`) reads these variables and supplies the defaults. Always edit `.env` rather than `config.js`, so your branding survives updates:

    ```bash
    BRAND_HTML_INJECTION=true
    APP_NAME="Acme Meetings"
    APP_TITLE="<h1>Acme Meetings</h1>Private browser-based video calls."
    APP_DESCRIPTION="Start a video call with one click."
    OG_SITE_NAME="Acme Meetings"
    OG_IMAGE_URL=https://meet.example.com/images/preview.png
    OG_URL=https://meet.example.com
    SHOW_POWERED_BY=false
    SHOW_SPONSORS=false
    SHOW_FOOTER=false
    ```

    - **Text and labels:** landing, new-room, and login/waiting pages (`APP_*`, `NEW_ROOM_*`, `WHO_ARE_YOU_*`, and similar)
    - **Landing sections:** hide sponsors, powered-by badge, footer, and more with `SHOW_*=false`
    - **Social previews:** Open Graph tags (`OG_*`)
    - **Logos, colors, and layout:** set `BRAND_HTML_INJECTION=false` and edit the frontend views directly

    See the rebranding guides for [P2P](../mirotalk-p2p/rebranding.md) and [SFU](../mirotalk-sfu/rebranding.md). To keep frontend changes safe across upgrades, see the update guides for [P2P](../mirotalk-p2p/updates.md) and [SFU](../mirotalk-sfu/updates.md).

---

## Licensing

??? question "Can I keep my source code private?"

    Yes. Both the **Regular** and **Extended** licenses allow you to keep your source code private.

??? question "Does one purchase cover multiple products?"

    Yes, when purchasing [MiroTalk ULTIMATE](../sites/ultimate.html), which includes all MiroTalk projects. Purchases of individual products cover only that product.

??? question "What are the licensing options for MiroTalk?"

    MiroTalk offers **three licensing tiers**:

    | License | Price | Use Case | Source Code |
    |---------|-------|----------|-------------|
    | **AGPLv3** | Free | Open-source, modifications must be shared publicly | Public |
    | **Regular** | $29–$299 | One closed-source end product; end users are not charged | Private |
    | **Extended** | $149–$1499 | One closed-source end product; end users can be charged | Private |

    **Pricing by product:**

    | Product | Regular | Extended |
    |---------|---------|----------|
    | ULTIMATE Bundle | $299 | $1499 |
    | SFU | $99 | $499 |
    | LK | $129 | $599 |
    | P2P | $79 | $499 |
    | C2C | $69 | $249 |
    | RND | $29 | $149 |
    | BRO | $59 | $249 |
    | CME | $39 | $199 |
    | WEB | $39 | $199 |

    See the [Licensing Options](../license/index.md) page for full details and the [commercial license terms](../license/terms.md) for the complete Regular and Extended terms.

??? question "Does MiroTalk have an affiliate or referral program?"

    Yes. The [MiroTalk Partner Program](https://partners.mirotalk.com/) pays a **20% commission** on every MiroTalk Ultimate sale you refer: $59.80 per Regular license and $299.80 per Extended license. It is free to join, includes a 60-day attribution window and optional discount codes, and pays out through Stripe Connect after the 30-day refund window. See [Partner with MiroTalk](../partners/index.md) for details.

---

## Room Customization

??? question "How do I protect a room with a password?"

    MiroTalk SFU supports room passwords via the `roomPassword` URL parameter:

    ```
    https://YOUR-DOMAIN-NAME/join?room=test&roomPassword=MySecret123
    ```

    Set `roomPassword=0` to disable password protection. When a password is set, participants must enter it before joining the room.

    See the join room guides for [SFU](../mirotalk-sfu/join-room.md) for details.

    In **MiroTalk LK**, the host sets a password in the lobby (under **Security options**) when starting the meeting, or with **Room access** during it. The host can also turn on a **waiting room**. See [LK host & room passwords](../mirotalk-lk/host-controls.md#host-room-passwords).

??? question "Who is the host in a MiroTalk LK meeting?"

    The first person to join an empty room. The host can make others co-host or hand the host role over. On a public server, turn on [host sign-in](../mirotalk-lk/host-controls.md#host-sign-in-optional) (`HOST_USERS` and/or single sign-on) so only your hosts can start meetings. See [LK host controls & room access](../mirotalk-lk/host-controls.md).

??? question "Can I schedule a MiroTalk LK meeting in advance?"

    Yes. _Schedule for later_ in the lobby creates the link, a calendar invitation (`.ics`, Google Calendar, or Outlook), and a QR code without joining. Rooms aren't reserved: whoever joins first becomes the host, unless host sign-in is on.

??? question "Can I set a session duration limit for rooms?"

    Yes. Use the `duration` URL parameter when joining a room:

    ```
    https://YOUR-DOMAIN-NAME/join?room=test&duration=01:00:00
    ```

    - Format: `HH:MM:SS` (e.g., `01:30:00` for 1 hour 30 minutes)
    - Set to `unlimited` for no time limit

    When the duration expires, the session ends automatically. Available in both [SFU](../mirotalk-sfu/join-room.md) and [P2P](../mirotalk-p2p/join-room.md).

    **MiroTalk LK** sets one server-wide limit with `MAX_MEETING_MINUTES` in `.env`. Everyone is warned 5 minutes and 1 minute before the end. See [LK meeting time limit](../mirotalk-lk/host-controls.md#meeting-time-limit-optional).

??? question "What URL parameters can I use to customize room join links?"

    Both SFU and P2P support a full set of URL parameters for customizing the join experience:

    | Parameter      | Type           | Description                                                  |
    |----------------|----------------|--------------------------------------------------------------|
    | `room`         | string         | Room ID. Set to `random` for auto-generated ID.              |
    | `roomPassword` | string/boolean | Room password (`0` to disable). SFU only.                    |
    | `name`         | string         | Display name. Set to `random` for auto-generated.            |
    | `avatar`       | URL/boolean    | Avatar image URL (shown when camera is off). `0` to disable. |
    | `audio`        | boolean        | `1` to enable, `0` to disable audio on join.                 |
    | `video`        | boolean        | `1` to enable, `0` to disable video on join.                 |
    | `screen`       | boolean        | `1` to enable, `0` to disable screen sharing on join.        |
    | `chat`         | boolean        | `1` to enable, `0` to disable chat on join.                  |
    | `hide`         | boolean        | `1` to hide self from room view.                             |
    | `notify`       | boolean        | `1` to show welcome message.                                 |
    | `duration`     | string         | Max session time (`HH:MM:SS` or `unlimited`).                |
    | `token`        | string         | JWT token for host-protected rooms.                          |

    See the join room guides for [SFU](../mirotalk-sfu/join-room.md) and [P2P](../mirotalk-p2p/join-room.md).

---

## Scaling & Architecture

??? question "How does horizontal scaling work with a load balancer?"

    MiroTalk SFU supports horizontal scaling using multiple servers behind a load balancer (Nginx or HAProxy) with **consistent hashing** on the room parameter for sticky sessions.

    **Architecture:**

    ```
                Load Balancer (Nginx/HAProxy)
                           |
            ┌──────────────┼──────────────┐
            |              |              |
         SFU #1         SFU #2         SFU #3
        ~800 users     ~800 users     ~800 users
    ```

    **Key configuration** (Nginx):

    ```nginx
    upstream mirotalk_backend {
        hash $arg_room consistent;  # Same room → same server
        server 1.1.1.1:3010 max_fails=3 fail_timeout=30s;
        server 2.2.2.2:3010 max_fails=3 fail_timeout=30s;
    }
    ```

    **Hash strategy matters:**

    - `hash $arg_room consistent` — Hashes only the `room` query param. **Recommended**.
    - `hash $uri consistent` — Hashes only the path. Fails for query-string URLs.
    - `hash $request_uri consistent` — Hashes the full URI. Users with different names in the same room may land on different servers.

    See the [Scalability](../mirotalk-sfu/scalability.md) guide for full details.

??? question "How many ports does MiroTalk SFU need per participant?"

    Each participant requires **2 ports** (one for audio, one for video). The default port range `40000-40100` provides ~50 ports, supporting approximately **50 concurrent participants** across all rooms on that server.

    For larger deployments, expand the range:

    ```bash
    SFU_MIN_PORT=40000
    SFU_MAX_PORT=49999
    ```

    Ensure your firewall allows the full range on both TCP and UDP.

??? question "How does MiroTalk LK scale?"

    One server is enough by default (`SCALING_MODE=standalone`). When it is not, each part of MiroTalk LK scales on its own:

    - **App instances:** set `SCALING_MODE=distributed` and `REDIS_URL`, then run any number of instances behind any load balancer. Shared state lives in Redis, so **no sticky sessions** are needed.
    - **LiveKit:** add nodes to a LiveKit cluster, optionally in several regions, or use LiveKit Cloud.
    - **Recording and captions:** run LiveKit Egress and captions workers on their own machines, with recordings in S3.

    Media never passes through the app, so meetings in progress continue while app instances restart. Up to 100 participants per meeting by default (`room.max_participants` in `livekit.yaml`); use webinar mode for larger audiences. See the [LK scaling](../mirotalk-lk/scaling.md) guide.

??? question "How many participants can MiroTalk LK handle?"

    It depends on the server's CPU and bandwidth and on the kind of meeting, so there is no fixed number. LiveKit's [own benchmarks](https://docs.livekit.io/transport/self-hosting/benchmark/) on a 16-core server, for a **single room**, give a rough idea:

    | Scenario                                | Participants     |
    | --------------------------------------- | ---------------- |
    | Video meeting, everyone publishing 720p | ~150             |
    | Audio-only room, ~10 speakers           | ~3,000           |
    | Livestream, 1 publisher                 | ~3,000 watchers  |

    These are indicative: your own hardware, network, and video quality change them, so load-test with `lk load-test` before a big event.

    - **Per-room cap:** `room.max_participants` in `livekit.yaml` (`100` by default) limits one meeting; raise it if your server can take it.
    - **Many meetings:** a room lives on a single LiveKit node, so more nodes mean more meetings at the same time, not bigger ones.
    - **Larger audiences:** use webinar mode, where most people only watch.

    See the [LK scaling](../mirotalk-lk/scaling.md) guide.

??? question "How many participants can MiroTalk P2P handle?"

    MiroTalk P2P uses a **mesh**: every participant sends their audio and video directly to every other participant. With N people, each browser uploads N-1 streams, so the limit is each participant's **upload bandwidth and CPU**, not the server.

    - **2–4 participants:** the recommended range, with the best quality and lowest latency.
    - **5–8 participants:** works on good connections and devices, with lower video quality.
    - **More than that:** use [MiroTalk SFU](../mirotalk-sfu/index.md) or [MiroTalk LK](../mirotalk-lk/index.md), where each participant uploads only once.

    The server only handles signaling, so one P2P server can host many small rooms at the same time. Participants behind strict NATs relay through your [TURN server](../coturn/stun-turn.md), which then carries their media.

??? question "How many participants can MiroTalk C2C handle?"

    **Two per room.** C2C is built for private camera-to-camera calls, so each room is a single one-to-one call over a direct P2P connection. The server only handles signaling, so it can host many such calls at the same time; calls relayed through [TURN](../coturn/stun-turn.md) use your TURN server's bandwidth.

??? question "How many viewers can MiroTalk BRO handle?"

    It depends on the broadcasting mode:

    - **P2P (default):** the broadcaster sends a separate stream to every viewer, so the audience is limited by the broadcaster's **upload bandwidth**. Best for small audiences.
    - **SFU:** the broadcaster uploads once and a built-in mediasoup server forwards the stream to viewers. Suited to **100+ viewers**, depending on the server's CPU, bandwidth, and `MEDIASOUP_RTC_MIN_PORT`-`MEDIASOUP_RTC_MAX_PORT` range.

    See [BRO self-hosting](../mirotalk-bro/self-hosting.md) to switch modes.

??? question "How many users can MiroTalk RND handle?"

    Each call is **one-to-one** (2 participants over P2P), and the server matches users. Per instance, the defaults are:

    | Variable                 | Default | Meaning                                |
    | ------------------------ | ------- | -------------------------------------- |
    | `MAX_ACTIVE_USERS`       | `200`   | Concurrent connected users             |
    | `MAX_QUEUE_USERS`        | `200`   | Users waiting to be matched            |
    | `MAX_CONNECTIONS_PER_IP` | `5`     | Parallel connections from one IP       |

    Raise them if your server can take it, or run several instances sharing `REDIS_URL` to match users across instances. See [RND configuration](../mirotalk-rnd/configurations.md).

??? question "How many participants can MiroTalk CME handle?"

    Each call is **one-to-one** (2 participants), with media sent directly between the two browsers over P2P (or relayed through [TURN](../coturn/stun-turn.md) when needed). The server only tracks who is online and handles signaling, so it can run many calls at the same time. See the [MiroTalk CME docs](../mirotalk-cme/index.md).

---

## Updates & Maintenance

??? question "How do I preserve custom branding during updates?"

    When updating MiroTalk, custom files (branding, views) may be overwritten. Three strategies to preserve your changes:

    **Option 1: `git stash` (small edits)**

    ```bash
    git stash push -m "My branding changes"
    git pull
    git stash pop
    ```

    **Option 2: Custom branch (ongoing customizations)**

    ```bash
    git checkout -b custom-branding
    # Commit your changes, then on update:
    git checkout main && git pull origin main
    git checkout custom-branding && git merge main
    ```

    **Option 3: Docker volumes (Docker deployments)**

    ```yaml
    volumes:
      - ./custom/views:/app/public/views
    ```

    Also check for changes in `.env` and `config.js` after each update. See the update guides for [SFU](../mirotalk-sfu/updates.md) and [P2P](../mirotalk-p2p/updates.md).

??? question "How do I keep MiroTalk running after a server reboot?"

    Use **PM2** (Process Manager) with auto-startup:

    ```bash
    npm install -g pm2
    pm2 start app/src/server.js --name mirotalk
    pm2 startup
    pm2 save
    ```

    `pm2 startup` generates a system service that automatically restarts your MiroTalk processes on boot. Each product's self-hosting guide includes PM2 setup instructions.

---

## Internationalization

??? question "Does MiroTalk support multiple languages?"

    Yes. The in-room UI of **MiroTalk SFU**, **MiroTalk LK**, and **MiroTalk P2P** can be shown in many languages, and **MiroTalk CME** has its own built-in translations.

    | Product | Native languages | Where translations live |
    |---------|------------------|-------------------------|
    | **SFU** | 28 | `public/lang/` |
    | **LK** | 19 | Built in, picked from the browser language |
    | **P2P** | 27 | `public/lang/` |
    | **CME** | 13 | `app/locales/` |

    **SFU and P2P** include English, Spanish, French, German, Italian, Portuguese, Russian, Ukrainian, Polish, Chinese, Japanese, Korean, Arabic, Hindi, Turkish, Vietnamese, Thai, Indonesian, Hungarian, Serbian, and more. **P2P** switches Arabic, Urdu, and Persian to right-to-left automatically.

    Choose how translations are applied with the **translation mode**:

    - **`google`** (default): uses Google Translate and ignores the native files.
    - **`auto`**: uses the native language file when available, otherwise Google Translate.
    - **`native`**: uses native files only. Missing translations stay in English.

    Set the default language and mode as follows:

    - **SFU:** `UI_LANGUAGE` and `UI_TRANSLATION_MODE` in `.env`.
    - **P2P:** `brand.app.language` and `brand.app.translationMode` in `app/src/config.js`.

    Users can also change the language and the mode in a room from **Settings > Language**. The choice is saved in the browser.

    To add a language, copy `en.json` to `<code>.json`, translate the values, and register it in `LANG_DISPLAY`. Run `npm run lang` to keep the files in sync after UI changes.

    **MiroTalk CME** detects the browser language automatically, remembers it in `localStorage`, and lets users switch language from the settings panel.

    **MiroTalk LK** picks one of its 19 languages from the browser, including Arabic with a right-to-left layout. See [LK languages](../mirotalk-lk/features.md#languages).

    See the [SFU](../mirotalk-sfu/i18n.md), [P2P](../mirotalk-p2p/i18n.md), and [CME](../mirotalk-cme/I18n.md) i18n guides for details.

---

## Database & Email

??? question "Does MiroTalk WEB require a database?"

    Yes. MiroTalk WEB uses **MongoDB** to store meeting and room data. Two deployment options:

    **Local (Docker):**

    ```bash
    npm run mongo:up    # Start MongoDB container
    npm run mongo:down  # Stop MongoDB container
    ```

    **Cloud (MongoDB Atlas):**

    Update the credentials in `.env`:

    ```bash
    MONGO_URL=mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOST}:${MONGO_PORT}
    MONGO_DATABASE=mirotalk
    ```

    See the [MiroTalk WEB self-hosting](../mirotalk-web/self-hosting.md) guide for setup.

??? question "Does MiroTalk WEB support email verification?"

    Yes. Email verification is **disabled by default**. To enable it, set `EMAIL_VERIFICATION=true` in `.env` and configure SMTP settings:

    ```bash
    EMAIL_VERIFICATION=true
    EMAIL_HOST=yourEmailHost
    EMAIL_PORT=yourEmailPort
    EMAIL_USERNAME=yourEmailUsername
    EMAIL_PASSWORD=yourEmailPassword
    EMAIL_FROM=yourEmailFrom
    ```

    See the [MiroTalk WEB self-hosting](../mirotalk-web/self-hosting.md) guide for details.

---

## Security

??? question "How do I secure my coturn TURN server?"

    Key hardening recommendations for your [coturn](../coturn/installation.md) server:

    - **Block private IP ranges** using `denied-peer-ip` (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`)
    - **Enable TLS** with strong cipher lists on port `5349`
    - **Use strong credentials** with `lt-cred-mech`, or [temporary credentials](../coturn/installation.md#temporary-credentials) that expire
    - **Set `no-multicast-peers` and `no-loopback-peers`**
    - **Limit quotas** with `user-quota` and `total-quota`
    - **Run as a dedicated user** (avoid running as root in production)

    See the [Coturn Security Configuration Guide](https://www.enablesecurity.com/blog/coturn-security-configuration-guide/) for in-depth recommendations.

??? question "How do I keep uninvited people out of a MiroTalk LK meeting?"

    Use [host sign-in](../mirotalk-lk/host-controls.md#host-sign-in-optional) so only your hosts can start meetings, then a [room password](../mirotalk-lk/host-controls.md#host-room-passwords) and/or the [waiting room](../mirotalk-lk/host-controls.md#waiting-room) for each meeting. Removed participants can rejoin an unlocked room, so lock it or use the waiting room to keep them out.

??? question "Are MiroTalk LK meetings end-to-end encrypted?"

    They can be. Media is always encrypted in transit (WebRTC with DTLS-SRTP, signalling over `wss://`) and, by default, decrypted by your LiveKit server, as with most meeting apps. Turn on **End-to-end encryption** in the lobby when starting a meeting and everyone's browser encrypts the audio, video, chat, files, and whiteboard with a key that is only in the invite link (`#key=...`), which never reaches the server. Recording on the server, live streaming, and captions are then unavailable. See [LK end-to-end encryption](../mirotalk-lk/host-controls.md#end-to-end-encryption-optional).

??? question "What does the MiroTalk LK server store?"

    Very little. Chat, files, the whiteboard, and captions go between the participants' browsers over LiveKit and are gone when the meeting ends. Private notes and uploaded background images stay in your browser. The server keeps only what you turn on: recordings, plus the host accounts and settings in `.env`.

??? question "Does MiroTalk LK send any data outside my server?"

    Only if you set it up: a cloud speech-to-text provider for captions, S3 storage, live streams, webhooks, Sentry-compatible error tracking, or analytics. Clients load the background and noise suppression models from `https://cdn.longpipe.dev` when those effects are turned on (see [LK virtual backgrounds & noise suppression](../mirotalk-lk/features.md#virtual-backgrounds-noise-suppression)).

---

## Troubleshooting

??? question "My video/audio is not working. What should I check?"

    1. **Browser permissions:** Ensure the browser has granted camera and microphone access.
    2. **HTTPS:** WebRTC requires a secure context (`https://` or `localhost`). Make sure your server has a valid SSL certificate.
    3. **TURN server:** If connections fail behind firewalls or NATs, configure a TURN server (coturn recommended).
    4. **Firewall rules:** Ensure the required ports are open (signaling port + media port range for SFU, `7881/tcp` and `7882/udp` for LK).
    5. **Browser compatibility:** Use a modern browser (Chrome, Firefox, Edge, Safari).

??? question "In MiroTalk SFU I see only one side of the video call (or no video) when running with Docker or a reverse proxy. How do I fix it?"

    This almost always means the **media ports** are unreachable. In SFU, the reverse proxy (Nginx, Nginx Proxy Manager, Traefik, Cloudflare) only carries signaling on port `3010`. Audio/video goes **directly** between the browser and the SFU on the `SFU_MIN_PORT`-`SFU_MAX_PORT` range.

    1. **`SFU_ANNOUNCED_IP`:** Set it to the server **public IPv4** (or a non-proxied domain), not a Docker/LAN IP.
    2. **Open the ports:** `40000-40100` TCP **and** UDP in the host firewall, cloud security group, and router.
    3. **Docker networking:** Use `network_mode: 'host'` (Linux) **or** publish `3010/tcp` and `40000-40100/tcp+udp` with `ports:`. The range must match `.env`.
    4. **Reverse proxy:** Terminate SSL at the proxy and forward to `http://<host>:3010` with **WebSockets enabled**. Set `TRUST_PROXY=1` (number of proxies in front) and `SERVER_HOST_URL=https://your.domain`. Don't proxy the media ports.
    5. **Cloudflare:** Don't proxy the `SFU_ANNOUNCED_IP` domain (use DNS-only), because Cloudflare doesn't forward WebRTC media.
    6. **TURN:** Not required for SFU to work. Add [coturn](../coturn/installation.md) only for users behind restrictive firewalls.

    See the [SFU self-hosting](../mirotalk-sfu/self-hosting.md#using-docker) guide for full Docker examples.

    In **MiroTalk LK** the cause is the same: set `LIVEKIT_NODE_IP` to the server's **public** IPv4 and open `7881/tcp` and `7882/udp` in both the host and cloud provider firewalls. See [LK troubleshooting](../mirotalk-lk/self-hosting.md#troubleshooting).

??? question "MiroTalk LK shows Could not connect or is stuck on joining. What should I check?"

    Check that `https://<LiveKit domain>` answers `OK`, that `LIVEKIT_URL` is `wss://<LiveKit domain>`, and that the reverse proxy passes WebSocket `Upgrade` / `Connection` headers for it. See [LK troubleshooting](../mirotalk-lk/self-hosting.md#troubleshooting).

??? question "Live captions in MiroTalk LK don't appear or lag behind. What can I do?"

    Self-hosted Whisper needs CPU. On a slow machine, use a smaller model (`STT_MODEL=Systran/faster-whisper-base` or `-tiny`) and/or `WHISPER_INTERIM_S=0`, or switch to a cloud provider (`STT_PROVIDER=openai` or `deepgram`). See [LK live captions](../mirotalk-lk/captions.md).

??? question "Where are the MiroTalk LK logs?"

    Run `docker compose logs -f app livekit` in the project folder. `GET /healthz` checks the app and `GET /readyz` checks the app and LiveKit (see [LK monitoring](../mirotalk-lk/deployment.md#monitoring)).

??? question "Why do I see a Connection lost message during a meeting, and will it reconnect?"

    Short drops are normal, and MiroTalk **reconnects automatically**. The two most common causes are:

    1. **Network change:** switching between Wi-Fi and mobile data, turning a VPN on or off, waking a laptop from sleep, or a weak signal.
    2. **Server update or restart:** MiroTalk is actively developed and updated often. Restarting the server (manual update, `docker compose up -d`, update scripts, or MiroTalk ADMIN) briefly disconnects everyone in the meeting.

    **What happens next:**

    - **SFU:** it first tries to restore only the media (**Media connection lost, reconnecting...** → **Media reconnected**) without leaving the room. If the server connection drops too, a **Connection lost / Reconnecting** banner shows the attempt count (up to 10 attempts, at most 15 s apart). When the server is back, **Back online** appears and the page reloads into the same room. An active recording is saved as soon as the connection drops. If all attempts fail, click **Join Room** to rejoin.
    - **P2P:** a **Connection lost, reconnecting to signaling server...** banner appears, and the client keeps retrying until the server is reachable. It then rejoins the same room automatically, keeping your camera and microphone, and reconnects to the other participants.

    Usually the meeting resumes within a few seconds, with no action needed.

    **Tips for administrators:**

    - Run updates outside meeting hours, or tell users first. With Docker, `docker compose pull` while the server is running, then `docker compose up -d` to keep the restart short.
    - With several instances behind a load balancer, update them one at a time.
    - If connections drop often **without** a network change or update, check that the reverse proxy forwards **WebSockets**, the media ports are open, and a [TURN server](../coturn/installation.md) is available for restrictive networks.

??? question "My WHIP stream from OBS or FFmpeg does not show up in the MiroTalk SFU room. What should I check?"

    Check the HTTP status returned by the encoder:

    - **`404 Room not found or not active`:** Join the room from a browser first. WHIP never creates rooms.
    - **`401 Unauthorized`:** Check the token, its room, and its expiry. `WHIP_API_SECRET` must be at least 16 characters.
    - **`403 Forbidden`:** The room is join-locked or full, or the token was banned in that room.
    - **`422 No supported video codec`:** Use H.264, VP8, or VP9 video and Opus audio.
    - **`503` / `429`:** Raise `WHIP_MAX_SESSIONS`, `WHIP_MAX_SESSIONS_PER_ROOM`, or `WHIP_RATE_LIMIT_MAX`, or stop another stream.
    - **Connects, but no video:** Open the WebRTC UDP/TCP ports and set `SFU_ANNOUNCED_IP` to the public IP, exactly as for browser participants.
    - **OBS has no audio:** Set the audio encoder to **Opus**.

    When publishing from the browser with **WHIP publish**, a **network or CORS error** means the destination must allow your origin (`CORS_ORIGIN` on MiroTalk), and the endpoint must use `https://`. See the [WHIP ingest](../mirotalk-sfu/whip.md#troubleshooting) and [WHIP publish](../mirotalk-sfu/whip-publish.md#troubleshooting) troubleshooting tables.

??? question "How do I update MiroTalk to the latest version?"

    **Manual installation:**

    ```bash
    git pull
    npm ci
    ```

    **Docker:**

    ```bash
    docker-compose pull
    docker-compose up -d
    ```

    **Scripts:** Use the provided update scripts (e.g., `sfu-update.sh`, `lk-update.sh`, `p2p-update.sh`).

    **MiroTalk ADMIN:** Use the centralized dashboard to update all instances at once.

    **MiroTalk LK:** run [`lk-update.sh`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/scripts/lk-update.sh) as root (see [LK update and uninstall](../mirotalk-lk/self-hosting.md#update-and-uninstall)). It pulls the latest code, lists new settings from `.env.example`, rebuilds and restarts the containers, and waits until the app is healthy. Your `.env`, `docker-compose.override.yml`, recordings, and `COMPOSE_PROFILES` are kept.

    Updating restarts the server, so participants in active meetings are briefly disconnected and then reconnect automatically. Update outside meeting hours when possible.

??? question "How do I test MiroTalk locally without a domain or SSL?"

    Use **ngrok** to create a secure tunnel from your local machine to a public HTTPS URL:

    ```bash
    ngrok http 3000
    ```

    This is useful for development, webhook testing, and sharing demos. See the [Ngrok](../ngrok/ngrok.md) guide for setup.
