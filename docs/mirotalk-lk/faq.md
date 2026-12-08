---
title: MiroTalk LK FAQ
description: Short answers to common MiroTalk LK questions about meetings, hosts, recording, captions, privacy, self-hosting, and troubleshooting.
---

# MiroTalk LK FAQ

Short answers to common questions, with links to the guides that cover each topic in full.

- [General](#general)
- [Meetings & hosts](#meetings-hosts)
- [Self-hosting](#self-hosting)
- [Recording, streaming & captions](#recording-streaming-captions)
- [Privacy & security](#privacy-security)
- [Troubleshooting](#troubleshooting)

## General

### What is MiroTalk LK?

A self-hostable video meeting app built on [LiveKit](https://livekit.io). A small Node.js server serves the web app, issues LiveKit access tokens and performs host actions; all audio and video flow through LiveKit (see [Architecture](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/development.md#architecture)).

### Do participants need to install anything or create an account?

No. Everyone joins from the browser with the invite link (`/?room=my-room`). The app can optionally be [installed as a PWA](features.md#installable-app-pwa) for its own window and icon. Only hosts may need to sign in, and only if [host sign-in](host-controls.md#host-sign-in-optional) is turned on.

### Which browsers are supported?

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. A few extras depend on the browser: [picture-in-picture](features.md#picture-in-picture) needs Document Picture-in-Picture (not in Firefox or Safari), and [in-browser recording](recording.md#in-the-hosts-browser) produces WebM in Chrome, Edge and Firefox and MP4 in Safari.

### Can I use LiveKit Cloud instead of running my own LiveKit server?

Yes. Skip the LiveKit container and set `LIVEKIT_URL`, `LIVEKIT_API_KEY` and `LIVEKIT_API_SECRET` from your LiveKit Cloud project (see [Quick start](index.md#quick-start)).

### What's the license?

[AGPL-3.0](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/LICENSE). You can use, modify and self-host it freely; if you run a modified version as a network service, you must offer its source code to its users.

## Meetings & hosts

### How many people can join a meeting?

Up to 100 by default (`room.max_participants` in [`livekit.yaml`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/livekit.yaml)), view-only [webinar](host-controls.md#webinar-mode) attendees included. In practice the limit is your server's CPU and bandwidth; for bigger meetings use webinar mode so only the people on stage send video.

### Who is the host?

The first person to join an empty room. The host can make others co-host or hand the host role over. On a public server, turn on [host sign-in](host-controls.md#host-sign-in-optional) (`HOST_USERS` and/or single sign-on) so only your hosts can start meetings. See [Host controls & room access](host-controls.md).

### How do I keep uninvited people out?

Use [host sign-in](host-controls.md#host-sign-in-optional) so only your hosts can start meetings, then a [room password](host-controls.md#host-room-passwords) and/or the [waiting room](host-controls.md#waiting-room) for each meeting. Removed participants can rejoin an unlocked room, so lock it or use the waiting room to keep them out.

### Can I schedule a meeting in advance?

Yes. _Schedule for later_ in the lobby creates the link, a calendar invitation (`.ics`, Google Calendar or Outlook) and a QR code without joining. Rooms aren't reserved: whoever joins first becomes the host, unless host sign-in is on.

### Can I limit how long meetings last?

Yes, with `MAX_MEETING_MINUTES` (see [Meeting time limit](host-controls.md#meeting-time-limit-optional)).

### Can I embed meetings in my own website or app?

Yes, in an `<iframe>`: allow your site's origin with `EMBED_ALLOWED_ORIGINS` (see [Integration](integration.md#iframe)). For a "Need help?" button that starts a call with your team, add the [support widget](integration.md#support-widget).

## Self-hosting

### What do I need to run it on a server?

An Ubuntu 22.04 or 24.04 server with at least 2 vCPUs, 2 GB RAM and 20 GB disk, plus two DNS records pointing to it. The [install script](self-hosting.md#automated-setup) sets up Docker, Nginx and Let's Encrypt for you. See [Self-hosting](self-hosting.md) or, for Caddy and other setups, [Production deployment](deployment.md).

### Why do I need two domains?

One is for the web app (`https://meet.example.com`), the other for LiveKit's signalling (`wss://livekit.example.com`, set in `LIVEKIT_URL`). Both run behind the same reverse proxy on port 443.

### Which ports must be open?

`80/tcp`, `443/tcp`, `7881/tcp` and `7882/udp`, in the server's firewall **and** in your cloud provider's firewall or security group. Keep `3030`, `6379` and `7880` closed to the internet. See [Ports](self-hosting.md#ports).

### How do I update?

Run [`lk-update.sh`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/scripts/lk-update.sh) as root (see [Update and uninstall](self-hosting.md#update-and-uninstall)). It pulls the latest code, lists new settings from `.env.example`, rebuilds and restarts the containers and waits until the app is healthy. Your `.env`, `docker-compose.override.yml`, recordings and `COMPOSE_PROFILES` are kept.

### How do I change a setting?

Edit `.env` (all settings are in [Configuration](configuration.md)), then run `docker compose up -d` in the project folder so the containers pick up the change.

### Can I run it without Docker?

The app itself runs on Node.js ≥ 22.18 (`npm install && npm start`), but it needs a LiveKit server (your own or LiveKit Cloud). Docker Compose is the supported way to run the app, LiveKit, Redis and the optional services together. See [Development](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/development.md).

### Can it run several app instances behind a load balancer?

Yes. By default one instance keeps rate limits, per-room locks, the waiting room and in-browser recording uploads in progress in memory. With `SCALING_MODE=distributed` and `REDIS_URL`, any number of instances share them in Redis, behind any load balancer (no sticky sessions), with uploads collecting in S3 or on a shared disk. [Scaling](scaling.md) also covers a LiveKit cluster (optionally in several regions) and dedicated Egress and captions workers.

## Recording, streaming & captions

### How do I record a meeting?

The host or a co-host clicks **Record** and chooses **In this browser** (on by default, nothing to set up) or **On the server** (needs `RECORDING_ENABLED=true` and the LiveKit Egress service). See [Recording](recording.md).

### Where are recordings saved?

Server recordings and uploaded in-browser recordings go to `./recordings` (`/root/mirotalk-lk/recordings` with the install script), or to S3-compatible storage when `S3_BUCKET` is set. In-browser recordings kept _On this device_ are downloaded by the host and never uploaded.

### Can I stream to YouTube, Twitch or Facebook?

Yes, to any RTMP / RTMPS server through LiveKit Egress. See [Live streaming](streaming.md).

### Live captions don't appear or lag behind. What can I do?

Self-hosted Whisper needs CPU: on a slow machine use a smaller model (`STT_MODEL=Systran/faster-whisper-base` or `-tiny`) and/or `WHISPER_INTERIM_S=0`, or switch to a cloud provider (`STT_PROVIDER=openai` or `deepgram`). See [Live captions](captions.md).

## Privacy & security

### What does the server store?

Very little. Chat, files, the whiteboard and captions go between the participants' browsers over LiveKit and are gone when the meeting ends; private notes and uploaded background images stay in your browser. The server keeps only what you turn on: recordings, plus the host accounts and settings in `.env`.

### Does anything leave my server?

Only if you set it up: a cloud speech-to-text provider for captions, S3 storage, live streams, webhooks, Sentry-compatible error tracking or analytics. Clients load the background and noise suppression models from `https://cdn.longpipe.dev` when those effects are turned on (see [Virtual backgrounds & noise suppression](features.md#virtual-backgrounds-noise-suppression)).

### Are meetings end-to-end encrypted?

They can be. Media is always encrypted in transit (WebRTC with DTLS-SRTP, signalling over `wss://`) and, by default, decrypted by your LiveKit server, as with most meeting apps. Turn on **End-to-end encryption** in the lobby when starting a meeting and everyone's browser encrypts the audio, video, chat, files and whiteboard with a key that is only in the invite link (`#key=...`), which never reaches the server. Recording on the server, live streaming and captions are then unavailable. See [End-to-end encryption](host-controls.md#end-to-end-encryption-optional).

## Troubleshooting

### The camera or microphone doesn't work

Browsers only allow the camera, microphone and screen sharing on `https://` pages (or `localhost`). Check that the site uses HTTPS and that the browser and operating system allow the camera and microphone. **Settings** lets you pick the camera, microphone and speaker, and play a test sound.

### "Could not connect" or stuck on joining

Check that `https://<LiveKit domain>` answers `OK`, that `LIVEKIT_URL` is `wss://<LiveKit domain>`, and that the reverse proxy passes WebSocket `Upgrade` / `Connection` headers for it. See [Troubleshooting](self-hosting.md#troubleshooting).

### Black or one-way video, or no audio

Media goes straight to LiveKit, not through the reverse proxy. `LIVEKIT_NODE_IP` must be the server's **public** IPv4 (never a Docker or LAN address), and `7881/tcp` and `7882/udp` must be open in both the host and the cloud provider's firewall.

### It works for most people but not on some corporate networks

Networks that only allow HTTPS need TURN over TLS on port 443. In the lobby, **Test your connection** shows whether media goes over UDP, TCP or a TURN relay. To set up TURN, see [Restrictive networks](deployment.md#restrictive-networks-turntls-optional).

### Where are the logs?

`docker compose logs -f app livekit` in the project folder. `GET /healthz` checks the app and `GET /readyz` checks the app and LiveKit (see [Monitoring](deployment.md#monitoring)).
