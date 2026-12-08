---
title: MiroTalk LK - LiveKit Video Meetings
description: Explore MiroTalk LK, simple self-hosted WebRTC video meetings powered by LiveKit, with host controls, recording, captions, webhooks, and Docker deployment.
---

# MiroTalk LK

Simple, production-ready WebRTC video meetings powered by [LiveKit](https://livekit.io). Self-host it with Docker, or point it at LiveKit Cloud. LK suits teams that want a clean meeting experience on a proven open-source media server, with the controls hosts expect.

[Try the live demo](https://lk.miro.talk){ .md-button .md-button--primary }
[Self-host MiroTalk LK](self-hosting.md){ .md-button }
[View product page](../sites/lk.html){ .md-button }

![MiroTalk LK video meeting in grid view](../images/mirotalk-lk/meeting-grid.webp){ .product-shot }

## How LK works

A small Node.js server issues LiveKit access tokens and runs host actions. Audio, video, and screen sharing travel through the LiveKit SFU, which forwards each stream to the other participants with simulcast, adaptive stream, and dynacast.

| Concern | LK behavior |
| --- | --- |
| Participation | Group meetings and webinars |
| Media | Routed through the LiveKit server (SFU) |
| Network fallback | WebRTC over TCP, plus LiveKit's built-in TURN, including TURN/TLS on port 443 |
| Server role | App: tokens, host actions, waiting room, webhooks. LiveKit: media routing |
| Scaling | Several app instances with Redis, LiveKit clusters and regions, dedicated Egress and captions workers |
| Primary trade-off | Runs a LiveKit server (or LiveKit Cloud) next to the app |

[Compare product architectures](../overview/index.md){ .md-button }
[Read the scaling guide](scaling.md){ .md-button }

## Meeting capabilities

- HD video, audio, and screen sharing, in grid or speaker view
- Shared whiteboard and drawing on screen shares
- Chat with private messages, an emoji picker, and file sharing
- Emoji reactions, raised hands, and picture-in-picture
- Host controls, co-hosts, moderation, room passwords, a waiting room, and webinar mode
- Optional host sign-in with passwords or single sign-on (OpenID Connect)
- Optional end-to-end encryption per meeting
- Recording on the server (LiveKit Egress) or in the host's browser, saved locally or to S3
- Live streaming to YouTube, Twitch, Facebook, or any RTMP server
- Live captions with self-hosted Whisper, OpenAI, or Deepgram
- Virtual backgrounds and AI noise suppression in the browser
- Responsive UI in 19 languages, installable as an app (PWA)
- A support widget for your website: visitors call your team in one click

[See all features](features.md){ .md-button }

## Quick start

Requirements: Node.js 22.18 or later and Docker (for a local LiveKit server).

```bash
git clone https://github.com/miroslavpejic85/mirotalk-lk.git
cd mirotalk-lk
npm install
cp .env.example .env

# terminal 1 – LiveKit dev server (devkey / secret)
npm run livekit:dev

# terminal 2 – app
npm run dev
```

Open `http://localhost:3030`, then open the invite link in another tab or browser.

!!! tip "Using LiveKit Cloud?"

    Skip the LiveKit server and set `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` from your [LiveKit Cloud](https://cloud.livekit.io) project settings.

## Use and manage meetings

| Goal | Documentation |
| --- | --- |
| Explore everything participants can do | [Features](features.md) |
| Configure hosts, moderation, passwords, waiting room, webinars, and sign-in | [Host controls & room access](host-controls.md) |
| Record meetings | [Recording](recording.md) |
| Stream meetings over RTMP | [Live streaming](streaming.md) |
| Show live captions | [Live captions](captions.md) |

## Build with LK

| Goal | Documentation |
| --- | --- |
| Request tokens and run host actions programmatically | [HTTP API](api.md) |
| Receive room, recording, and stream events | [Webhooks](webhooks.md) |
| Embed meetings in another application | [Integration](integration.md) |
| Add a support widget that starts a call with your team | [Support widget](integration.md#support-widget) |
| Understand the code and customize it | [Development](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/development.md) |

## Self-host and operate

| Stage | Documentation |
| --- | --- |
| Install on Ubuntu with one script, or manually | [Self-hosting guide](self-hosting.md) |
| Run in production with Docker Compose, HTTPS, and TURN/TLS | [Production deployment](deployment.md) |
| Configure every environment variable | [Configuration reference](configuration.md) |
| Grow beyond one server | [Horizontal scaling](scaling.md) |
| Install, update, or uninstall from docs.mirotalk.com | [Automated installation scripts](../scripts/about.md) |

!!! note "Open the media ports"

    Media does not pass through the reverse proxy: browsers connect to the server's public IP on `7881/tcp` and `7882/udp`. Open those ports in the server firewall and in your cloud provider's security group.

## Help and roadmap

- [FAQ and troubleshooting](faq.md)
- [Roadmap](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/docs/roadmap.md)
- [Source code on GitHub](https://github.com/miroslavpejic85/mirotalk-lk)

## Licensing and support

MiroTalk LK is open source under [AGPLv3](https://www.gnu.org/licenses/agpl-3.0.html). Regular and Extended commercial licenses let you keep your source code private, and LK is also included in [MiroTalk ULTIMATE](../mirotalk-ultimate/index.md).

[Compare licensing options](../license/index.md){ .md-button .md-button--primary }
[View LK commercial options](../sites/lk.html){ .md-button }
[Contact MiroTalk Enterprise](../enterprise/index.md){ .md-button }
