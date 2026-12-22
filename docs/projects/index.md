---
title: Which MiroTalk Product Should I Choose?
description: Compare MiroTalk products by purpose, audience size, media architecture, infrastructure needs, and trade-offs.
social_image: images/social/projects.jpg
social_image_alt: "Which MiroTalk project is right for you? Nine open-source projects to self-host or use in the cloud"
---

# Which MiroTalk product should I choose?

<div class="product-chooser-marker" aria-hidden="true"></div>

Start with what you want to do, how people participate, and how much infrastructure you want to operate. You do not need to understand WebRTC before choosing a useful starting point.

[Find your product](#choose-by-goal){ .md-button .md-button--primary }
[Open the visual project guide](../sites/projects.html){ .md-button }
[Compare architectures](../overview/index.md){ .md-button }

## Choose by goal

<div class="chooser-grid">
    <a class="chooser-choice choice-sfu" href="/mirotalk-sfu/">
        <span class="chooser-code">SFU</span>
        <span class="chooser-copy"><strong>Complete group meetings</strong><small>Classes, webinars, conferences, and room to grow</small></span>
    </a>
    <a class="chooser-choice choice-lk" href="/mirotalk-lk/">
        <span class="chooser-code">LK</span>
        <span class="chooser-copy"><strong>Simple meetings on LiveKit</strong><small>Clean group meetings on the LiveKit media server</small></span>
    </a>
    <a class="chooser-choice choice-p2p" href="/mirotalk-p2p/">
        <span class="chooser-code">P2P</span>
        <span class="chooser-copy"><strong>Private or small meetings</strong><small>Direct participant connections and lower routine server demand</small></span>
    </a>
    <a class="chooser-choice choice-c2c" href="/mirotalk-c2c/">
        <span class="chooser-code">C2C</span>
        <span class="chooser-copy"><strong>Simple two-person video</strong><small>A focused camera-to-camera experience</small></span>
    </a>
    <a class="chooser-choice choice-rnd" href="/mirotalk-rnd/">
        <span class="chooser-code">RND</span>
        <span class="chooser-copy"><strong>Random one-to-one matching</strong><small>Pair users instantly for direct conversations</small></span>
    </a>
    <a class="chooser-choice choice-cme" href="/mirotalk-cme/">
        <span class="chooser-code">CME</span>
        <span class="chooser-copy"><strong>Click to call a user</strong><small>Incoming calls for support and direct communication</small></span>
    </a>
    <a class="chooser-choice choice-bro" href="/mirotalk-bro/">
        <span class="chooser-code">BRO</span>
        <span class="chooser-copy"><strong>Broadcast to an audience</strong><small>One presenter with many viewers</small></span>
    </a>
    <a class="chooser-choice choice-web" href="/mirotalk-web/">
        <span class="chooser-code">WEB</span>
        <span class="chooser-copy"><strong>Schedule and organize</strong><small>Accounts, rooms, invitations, and a meeting workspace</small></span>
    </a>
    <a class="chooser-choice choice-admin" href="/mirotalk-admin/">
        <span class="chooser-code">ADMIN</span>
        <span class="chooser-copy"><strong>Manage installations</strong><small>Configure and operate services on your servers</small></span>
    </a>
    <a class="chooser-choice choice-desktop" href="/mirotalk-desktop/">
        <span class="chooser-code">DESKTOP</span>
        <span class="chooser-copy"><strong>Meet from the tray</strong><small>Create and join meetings on your servers in one click</small></span>
    </a>
</div>

Do not want to operate the service yourself? [Start with MiroTalk Cloud](../cloud/index.md), the managed service powered by MiroTalk WEB.

![MiroTalk video communication products on desktop and laptop](../images/mirotalk/preview.png){ .chooser-preview }

## Understand the three product layers

MiroTalk products solve related problems, but they are not nine competing versions of the same application.

| Layer | Products | Purpose |
| --- | --- | --- |
| **Communication** | SFU, LK, P2P, C2C, RND, CME, BRO | Where people meet, call, or broadcast |
| **User workspace** | WEB | Accounts, rooms, schedules, and invitations |
| **Infrastructure administration** | ADMIN | Management of services running on your servers |
| **Desktop client** | DESKTOP | One-click access to meetings on your servers |

Choose the communication experience first. Add WEB, ADMIN, or DESKTOP only when you need the workflow around it.

## Communication products

### MiroTalk SFU

![MiroTalk SFU group meeting interface](../images/mirotalk/sfu.png){ .product-shot }

Use SFU for group meetings, classes, webinars, conferences, and other workflows that need a complete meeting experience. Each participant sends media to a Selective Forwarding Unit, which forwards the required streams.

**Best fit:** growing groups and richer meeting workflows.  
**Infrastructure:** the media server consumes CPU, memory, and bandwidth as usage grows.  
**Main trade-off:** better room scalability requires more server resources than direct peer-to-peer calls.

[Learn about SFU](../mirotalk-sfu/index.md){ .md-button .md-button--primary }
[View the SFU product page](../sites/sfu.html){ .md-button }
[Try the SFU demo](https://sfu.mirotalk.com){ .md-button }

### MiroTalk LK

![MiroTalk LK video meeting interface](../images/mirotalk/lk.png){ .product-shot }

Use LK for simple, production-ready group meetings on the open-source LiveKit media server. A small Node.js app issues access tokens and runs host actions, while LiveKit routes the media. Run LiveKit yourself with Docker Compose, or point the app at LiveKit Cloud.

**Best fit:** clean meetings and webinars with host controls, recording, and live captions.  
**Infrastructure:** the LiveKit server consumes CPU and bandwidth as usage grows, and scales out with LiveKit clusters.  
**Main trade-off:** you operate a LiveKit server (or use LiveKit Cloud) next to the app.

[Learn about LK](../mirotalk-lk/index.md){ .md-button .md-button--primary }
[View the LK product page](../sites/lk.html){ .md-button }
[Try the LK demo](https://lk.miro.talk){ .md-button }

### MiroTalk P2P

![MiroTalk P2P small group meeting interface](../images/mirotalk/p2p.png){ .product-shot }

Use P2P for private calls and small group meetings where participants can exchange media directly. The application server coordinates the room but does not normally forward every media stream.

**Best fit:** private calls and small groups.  
**Infrastructure:** routine server demand is lower when media remains between participants.  
**Main trade-off:** every additional participant increases work on participant devices, and TURN relay traffic can add server bandwidth.

[Learn about P2P](../mirotalk-p2p/index.md){ .md-button .md-button--primary }
[View the P2P product page](../sites/p2p.html){ .md-button }
[Try the P2P demo](https://p2p.mirotalk.com){ .md-button }

### MiroTalk C2C

![MiroTalk C2C one-to-one call interface](../images/mirotalk/c2c.png){ .product-shot }

Use C2C when the experience should remain a focused camera-to-camera call between two people. It is a practical base for embedding or adapting one-to-one video without the surface area of a group meeting product.

**Best fit:** exactly two participants.  
**Infrastructure:** media normally travels between the two participants.  
**Main trade-off:** it is not designed for group meetings or one-to-many broadcasts.

[Learn about C2C](../mirotalk-c2c/index.md){ .md-button .md-button--primary }
[View the C2C product page](../sites/c2c.html){ .md-button }
[Try the C2C demo](https://c2c.mirotalk.com){ .md-button }

### MiroTalk RND

Use RND for random one-to-one conversations where users should be matched quickly without selecting rooms. It keeps the experience intentionally simple: queue, match, chat, then continue to the next peer.

**Best fit:** random social matching and lightweight chat platforms.  
**Infrastructure:** signaling and matchmaking on the server, media between participants when direct paths succeed.  
**Main trade-off:** intentionally focused workflow and no room-based API surface.

[Learn about RND](../mirotalk-rnd/index.md){ .md-button .md-button--primary }
[View the RND product page](../sites/rnd.html){ .md-button }
[Try the RND demo](https://rnd.mirotalk.com){ .md-button }

### MiroTalk CME

![MiroTalk CME click-to-call interface](../images/mirotalk/cme.png){ .product-shot }

Use CME for click-to-call workflows where a caller needs to reach a specific available user. The workflow is centered on incoming calls rather than conventional meeting rooms.

**Best fit:** support, consultation, and direct-calling workflows.  
**Infrastructure:** the call media normally uses a peer-to-peer path.  
**Main trade-off:** the specialized caller/user flow is not intended to replace group meetings.

[Learn about CME](../mirotalk-cme/index.md){ .md-button .md-button--primary }
[View the CME product page](../sites/cme.html){ .md-button }
[Try the CME demo](https://cme.mirotalk.com){ .md-button }

### MiroTalk BRO

![MiroTalk BRO broadcasting interface](../images/mirotalk/bro.png){ .product-shot }

Use BRO when one presenter needs to reach an audience. P2P mode can suit smaller audiences; SFU mode moves distribution work to the server when the audience grows.

**Best fit:** live broadcasts and one-to-many events.  
**Infrastructure:** demand varies with the selected P2P or SFU mode.  
**Main trade-off:** the audience size and distribution mode directly affect server bandwidth and cost.

[Learn about BRO](../mirotalk-bro/index.md){ .md-button .md-button--primary }
[View the BRO product page](../sites/bro.html){ .md-button }
[Try the BRO demo](https://bro.mirotalk.com){ .md-button }

## Supporting products

### MiroTalk WEB organizes meetings

![MiroTalk WEB scheduling and room-management workspace](../images/mirotalk/web.png){ .product-shot }

WEB provides a user-facing workspace for accounts, rooms, schedules, and invitations. It organizes communication workflows; it is not itself a replacement for every communication architecture.

[Learn about WEB](../mirotalk-web/index.md){ .md-button }
[View the WEB product page](../sites/web.html){ .md-button }
[Use the managed service]({{ links.cloud }}){ .md-button .md-button--primary }

### MiroTalk ADMIN manages infrastructure

![MiroTalk ADMIN service-management dashboard](../images/mirotalk/admin.png){ .product-shot }

ADMIN helps operators configure and manage MiroTalk services running on their servers. It is an infrastructure tool rather than a meeting or calling experience.

[Learn about ADMIN](../mirotalk-admin/index.md){ .md-button }
[View ADMIN on GitHub](https://github.com/miroslavpejic85/mirotalk-admin){ .md-button }

### MiroTalk DESKTOP brings meetings to the tray

![MiroTalk DESKTOP tray popup with services, quick links, and recent meetings](../images/mirotalk/desktop.png){ .product-shot }

DESKTOP is a tiny tray app for Windows, macOS, and Linux. It creates, joins, and rejoins meetings on your SFU, LK, P2P, C2C, BRO, CME, and WEB servers in one click. Meetings open in the browser; it is a launcher, not a media engine.

[Learn about DESKTOP](../mirotalk-desktop/index.md){ .md-button }
[Download DESKTOP](https://github.com/miroslavpejic85/mirotalk-desktop/releases/latest){ .md-button }

## Compare products

This is relative guidance, not a capacity promise or hosting quote. Actual infrastructure depends on concurrent users, media quality, traffic, region, network conditions, and TURN relaying.

| Product | Primary job | Typical participation | Media path | Relative server demand | Main trade-off |
| --- | --- | --- | --- | --- | --- |
| **SFU** | Meetings and webinars | Small to larger groups | Through a media server | Higher | More infrastructure to operate |
| **LK** | Meetings and webinars | Small to larger groups | Through the LiveKit media server | Higher | Runs a LiveKit server next to the app |
| **P2P** | Private and small meetings | Small groups | Between participants, or TURN when required | Lower | More participants increase device and network load |
| **C2C** | Camera-to-camera calls | Two people | Between participants, or TURN when required | Lower | Limited to two participants |
| **RND** | Random one-to-one matching | Two matched people | Between participants, or TURN when required | Lower | Matchmaking flow is not room-oriented |
| **CME** | Direct click-to-call | Caller and user | Between participants, or TURN when required | Lower | Specialized calling workflow |
| **BRO** | One-to-many broadcast | Presenter and viewers | P2P or SFU | Variable | Audience size changes infrastructure needs |
| **WEB** | Meeting workspace | Any supported workflow | Not a media engine | Additional application services | Requires a communication product |
| **ADMIN** | Infrastructure management | Multiple services | Not a media engine | Additional application service | Not required for simple deployments |
| **DESKTOP** | Desktop meeting launcher | Any supported product | Not a media engine | None (runs on your computer) | Meetings still open in the browser |

!!! note "TURN can change P2P costs"

    Restrictive networks can force peer-to-peer media through a TURN relay. Relayed traffic consumes server bandwidth, so a P2P deployment is not always free of media infrastructure costs.

## Where does the video travel?

### P2P: between participants

Each participant sends media directly to the others when the network permits it. This reduces routine media-server work but limits practical room size because every device handles more streams as participants join.

### SFU: through your media server

Each participant sends one upstream media feed to the SFU. The server forwards selected streams to the other participants. Server demand is higher, but participant devices do less distribution work.

### BRO: from one presenter to many viewers

The broadcaster sends to viewers directly in P2P mode or through an SFU. The best mode depends on audience size and the infrastructure available.

[Read the WebRTC architecture guide](../webrtc/architectures.md){ .md-button }
[Compare product architectures](../overview/index.md){ .md-button }
[Review SFU scalability](../mirotalk-sfu/scalability.md){ .md-button }

## Why separate products?

1. **Different workloads need different architectures.** P2P minimizes routine server media work, SFU makes larger rooms practical, and BRO centers a presenter/audience flow.
2. **Self-hosting makes infrastructure a real decision.** A two-person call and a large group meeting should not require identical deployments.
3. **Focused codebases are easier to understand and adapt.** A smaller C2C or CME application exposes less unrelated behavior when the workflow is narrow.
4. **Products can work together.** WEB can organize an SFU meeting, while ADMIN can help operate the deployed service.

## Still unsure?

Start with MiroTalk SFU when you need a complete group meeting experience and room to grow. Choose MiroTalk Cloud when you do not want to manage the infrastructure.

[Explore MiroTalk SFU](../mirotalk-sfu/index.md){ .md-button .project-action }
[Start MiroTalk Cloud]({{ links.cloud }}){ .md-button .md-button--primary .project-action }

## Choose how to use MiroTalk

MiroTalk source is available under AGPLv3. For commercial licensing requirements, use the official licensing page as the source of truth.

[Explore the complete MiroTalk Ultimate bundle](../sites/ultimate.html){ .md-button .project-action }
[Read the AGPLv3 terms](https://www.gnu.org/licenses/agpl-3.0.html){ .md-button .project-action }
[Compare licensing options](../license/index.md){ .md-button .md-button--primary .project-action }
[Contact MiroTalk](mailto:miroslav.pejic.85@gmail.com){ .md-button .project-action }