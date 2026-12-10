---
title: MiroTalk Desktop - Tray App for MiroTalk Meetings
description: A tiny open-source tray app for Windows, macOS, and Linux to create, join, and rejoin meetings on your own MiroTalk SFU, LK, P2P, C2C, BRO, CME, and WEB servers.
---

# MiroTalk Desktop

**Simple. Click. Meet.** A tiny tray app for Windows, macOS, and Linux that starts or joins meetings on **your own** MiroTalk servers in seconds.

Desktop is a launcher, not a media server and not a replacement for any MiroTalk product. Each product keeps running as its own server, and meetings open in your browser.

[Download the latest release](https://github.com/miroslavpejic85/mirotalk-desktop/releases/latest){ .md-button .md-button--primary }
[View on GitHub](https://github.com/miroslavpejic85/mirotalk-desktop){ .md-button }

![MiroTalk Desktop tray popup with MiroTalk services, quick links, the Create meeting view, and Recent meetings](../images/mirotalk/desktop.png){ .product-shot }

## How Desktop works

Desktop lives in the system tray and opens a compact popup. It builds each meeting link in the product's direct-join format and opens it in your default browser, so media always flows between the browser and your MiroTalk server.

| Concern | Desktop behavior |
| --- | --- |
| Role | Launcher for meetings on MiroTalk servers you choose |
| Media | Handled by the browser and the MiroTalk server, never by the app |
| Servers | Any number of personal, company, or public instances of each product |
| Account and data | No account and no telemetry; settings in a local JSON file, API keys in the OS keychain |
| Footprint | About 6 MB on macOS, no bundled browser |

[Compare MiroTalk products](../projects/index.md){ .md-button }
[Open all self-hosting guides](../self-host/index.md){ .md-button }

### Supported products

| Product | Create / join | Status check | Extra |
| --- | --- | --- | --- |
| [MiroTalk SFU](../mirotalk-sfu/index.md) | Name, mic, camera | `/stats` | |
| [MiroTalk LK](../mirotalk-lk/index.md) | Name, mic, camera | `/healthz` | |
| [MiroTalk P2P](../mirotalk-p2p/index.md) | Name, mic, camera | `/stats` | |
| [MiroTalk C2C](../mirotalk-c2c/index.md) | Name | `/` | |
| [MiroTalk BRO](../mirotalk-bro/index.md) | Broadcast and viewer link | `/api/v1/config` | |
| [MiroTalk CME](../mirotalk-cme/index.md) | Room | `/` | Who is online (API key) |
| [MiroTalk WEB](../mirotalk-web/index.md) | Open | `/` | |
| Custom service | Open | `/` | |

The join links follow each product's direct-join format, for example [SFU room links](../mirotalk-sfu/join-room.md) and [P2P room links](../mirotalk-p2p/join-room.md).

## Desktop capabilities

- **One click to meet.** Create, join, or rejoin a meeting from a compact popup.
- **All of MiroTalk in one place.** SFU, LK, P2P, C2C, BRO, CME, and WEB.
- **Feels native.** Global shortcut, launch at login, notifications, light and dark themes.

| Feature | What it does |
| --- | --- |
| Create meeting | Pick a server, keep the generated room name or rename it, set mic and camera, then copy or email the invite link |
| Instant meeting | Start from the tray menu on your default server; the invite link is copied to the clipboard |
| Join meeting | Paste any meeting link (opened exactly as shared, including passwords or encryption keys) or type a room name and pick a server |
| Recent meetings | Rejoin, copy the invite link, or remove entries; only clean invite links are stored, never your name |
| Servers | Any number of instances of each product, online/offline status, reordering, and a default server |
| Who is online (CME) | With the server API key, see who is online on [MiroTalk CME](../mirotalk-cme/index.md) and call them in one click |
| Quick links | Google Meet, Zoom, Teams, or any URL, app links such as `zoommtg:` and `msteams:`, or installed applications |
| Desktop integration | Notifications, launch at login (starts hidden in the tray), configurable global shortcut, single instance, light/dark/system themes |

## Install and operate

Download the installer for your platform from [GitHub Releases](https://github.com/miroslavpejic85/mirotalk-desktop/releases/latest).

| Platform | Package |
| --- | --- |
| Windows 10/11 | `.msi` or `-setup.exe` |
| macOS 10.15+ | `.dmg` (Apple Silicon and Intel) |
| Linux | `.deb`, `.rpm`, or `.AppImage` |

!!! note "First launch of unsigned builds"

    If a release is not code-signed, the operating system warns on first launch. On macOS, right-click the app and choose **Open**. On Windows, choose **More info** and then **Run anyway**.

??? info "Linux tray notes"

    - The tray needs an AppIndicator-capable desktop. On GNOME, install the *AppIndicator and KStatusNotifierItem Support* extension.
    - The Linux tray icon has no click event. Use the tray menu entry **Open MiroTalk Desktop**, or the global shortcut.

### Quick start

1. Open the app from the tray icon, or press `Ctrl+Shift+M` (`⌘+Shift+M` on macOS).
2. Choose **Add server…** and enter your server URL, or keep the public demo servers to try it out.
3. Click **Create Meeting**, copy the invite link, and start.

### Connect your self-hosted servers

Choose **Add server…** and enter the public URL of your deployment, for example `https://meet.example.com`.

- **HTTPS is required**, except for `http://localhost`, because browsers block camera and microphone on plain HTTP.
- **Sub-path deployments** such as `https://example.com/sfu` are supported.
- **Status checks** call only the endpoints listed above, only on servers you add, and only in the status-check mode you choose in Settings.

Don't have a server yet? Start with the [self-hosting overview](../self-host/index.md).

### Configuration

Everything is configurable in the app settings. Settings are stored as JSON in the OS config directory:

| OS | Path |
| --- | --- |
| Windows | `%APPDATA%\com.mirotalk.desktop\config.json` |
| macOS | `~/Library/Application Support/com.mirotalk.desktop/config.json` |
| Linux | `~/.config/com.mirotalk.desktop/config.json` |

The file never contains secrets: API keys are stored in the OS keychain. Invalid entries are dropped on load. If the file is corrupt, it is kept as `config.json.corrupt` and the app starts with defaults.

### Privacy and security

- No account and no telemetry.
- Network requests go only to servers you add.
- Strict URL validation before anything is opened.
- Minimal Tauri capabilities and a strict Content Security Policy.
- Atomic config writes, so a crash cannot leave a half-written file.

## Build with Desktop

Built with Rust and [Tauri 2](https://v2.tauri.app). You need [Rust](https://rustup.rs) 1.82+, Node.js 18+, and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS. On Linux you also need `libdbus-1-dev` for the keychain.

```bash
git clone https://github.com/miroslavpejic85/mirotalk-desktop.git
cd mirotalk-desktop
npm install    # Tauri CLI only
npm run dev    # run in development mode
npm run build  # build installers for the current OS
```

Read the [architecture notes](https://github.com/miroslavpejic85/mirotalk-desktop/blob/main/docs/ARCHITECTURE.md) before contributing, and the [integration notes](https://github.com/miroslavpejic85/mirotalk-desktop/blob/main/docs/INTEGRATIONS.md) for the exact URLs used by each product.

## Licensing and support

MiroTalk Desktop is open source under [AGPL-3.0](https://github.com/miroslavpejic85/mirotalk-desktop/blob/main/LICENSE), like the other MiroTalk projects.

[Join the community]({{ links.discord }}){ .md-button .md-button--primary }
[Read the changelog](https://github.com/miroslavpejic85/mirotalk-desktop/blob/main/CHANGELOG.md){ .md-button }
[Contact MiroTalk Enterprise](../enterprise/index.md){ .md-button }
