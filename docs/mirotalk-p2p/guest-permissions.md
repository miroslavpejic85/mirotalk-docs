---
title: MiroTalk P2P Guest Permissions and Feature Policy
description: Choose what guests can use in MiroTalk P2P rooms, lock features for every room from the .env, and set room permissions with the API.
---

# MiroTalk P2P - Guest permissions

![MiroTalk settings with what guests can use, and the Feature Policy page of MiroTalk Admin](../images/mirotalk/feature-policy.png)

Decide who can use chat, screen sharing, recording, transcription and the other features of a room. There are three levels, and what the server owner locks always wins:

1. **The server owner** locks features for every room with `POLICY_*` in the `.env`.
2. **The API token** sets the permissions a room starts with.
3. **The presenter** chooses what guests can use during the meeting.

Guests are all the participants who are not presenters. See [Host protection](host-protection.md#presenters) for who becomes presenter.

---

## In the room

Presenters open **Settings → Moderation → What guests can use**. Each feature has a switch: what is turned off disappears from the guests' screen right away, and what they are using ends.

Saving the chat, the editor and the whiteboard is limited further down in the same tab.

| Preset | What it does |
| :--- | :--- |
| **Open** | Guests can use everything |
| **Webinar** | Guests watch, chat, answer polls and raise their hand. They can't unmute, turn on the camera, share screens, files and media, create polls, or use the whiteboard and the editor |
| **Private** | Guests can't save, record, transcribe, take snapshots or share files |

A preset replaces all the restrictions. Microphones and cameras that are already on are not turned off.

- The choices are saved in the presenter's browser and applied to the next rooms they open. They never replace the rules of a room that already has its own.
- Breakout rooms follow the rules of the main room, except for microphone and camera, so people can talk to each other there.

---

## Lock features for every room

Set the policy in the `.env` and restart MiroTalk P2P:

```bash
# .env
POLICY_RECORDING=presenters
POLICY_FILE_SHARING=off
```

| Value | Who can use the feature |
| :--- | :--- |
| `host` | The presenters decide in the room (default) |
| `on` | Guests can always use it, presenters can't change it |
| `presenters` | Only presenters, and they can't change it |
| `off` | Nobody, presenters included |

A locked feature is shown to the presenters as _Managed by your administrator_ or _Turned off for everyone by your administrator_.

| Feature | `.env` | API permission | When it is off for guests |
| :--- | :--- | :--- | :--- |
| Screen sharing | `POLICY_SCREEN_SHARING` | `screen` | Guests can't share, and the screens they are sharing stop |
| Chat | `POLICY_CHAT` | `chat` | Guests can't write or read messages, AI assistants included |
| File sharing | `POLICY_FILE_SHARING` | `files` | Guests can't send files, but can still receive them |
| Media sharing | `POLICY_MEDIA_SHARING` | `media` | Guests can't share videos and audio by link. What is already playing continues |
| Polls and quizzes | `POLICY_POLLS` | `polls` | Guests don't see them and can't answer |
| Whiteboard | `POLICY_WHITEBOARD` | `whiteboard` | Guests can watch it, but not draw |
| Shared editor | `POLICY_EDITOR` | `editor` | Guests can read it, but not write |
| Snapshots | `POLICY_SNAPSHOT` | `snapshot` | The snapshot buttons are hidden |
| Reactions | `POLICY_REACTIONS` | `reactions` | Guests can't send emoji and GIFs to the room |
| Raise hand | `POLICY_RAISE_HAND` | `raiseHand` | Guests can't raise their hand, and raised hands are lowered |
| Transcription | `POLICY_TRANSCRIPTION` | `transcription` | Guests can't transcribe or read the transcripts |
| Recording | `POLICY_RECORDING` | `recording` | Guests can't record in the browser, and their running recordings stop |
| Saving the chat | `POLICY_CHAT_SAVE` | `chatSave` | Guests can't save the messages |
| Saving the shared editor | `POLICY_EDITOR_SAVE` | `editorSave` | Guests can't save or copy the text |
| Saving the whiteboard | `POLICY_WHITEBOARD_SAVE` | `whiteboardSave` | Guests can't save it as an image |
| AI assistants | `POLICY_AI_CHAT` | – | Guests can't use ChatGPT. `CHATGPT_ALLOWED_USERS` still applies |

!!! note
    - An unknown value counts as `presenters`, so a typo never opens what you wanted to restrict. A warning is logged at startup.
    - A button hidden with `SHOW_*=false` stays hidden, whatever the policy.

!!! tip "No file editing"
    [MiroTalk Admin](../mirotalk-admin/index.md#feature-policy) has a **Feature Policy** page to set all of these from the browser.

---

## Set the permissions with the API

Add `permissions` to the token of [`POST /join`](api.md#post-join) or [`POST /token`](api.md#post-token). They are encrypted in the token, so nobody can change them in the link.

```bash
curl -X POST "https://YOUR-DOMAIN-NAME/api/v1/token" \
  -H "authorization: YOUR_API_KEY_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"username":"username","password":"password","presenter":true,"expire":"1h","permissions":"webinar"}'
```

`permissions` can be:

- a preset: `"open"`, `"webinar"` or `"private"`
- an object, `true` = guests can use it: `{"chat": false, "screen": false}`
- both: `{"preset": "webinar", "chat": false}`

The names are in the table above, plus `microphone` and `camera`. An unknown name returns `400`.

!!! warning "Add them to every link"
    The first token with `permissions` that joins sets the rules of the room, so guests who arrive before it are not limited. Presenters can change the rules later, and `POLICY_*` always wins.

The `/token` endpoint is disabled by default: remove `token` from `API_DISABLED` to use it.

---

## What can and can't be enforced

- **Enforced by the server:** polls, whiteboard, reactions, raised hands, file and media sharing requests, AI assistants and server-side (Whisper) transcription.
- **Enforced by the apps:** video, audio, chat, editor and captions go directly between the browsers. The app of each participant hides what is blocked and ignores it when it comes from someone who is not allowed, but the server can't inspect it.
- **Hidden in the app:** snapshots, saving and recordings are made on the user's device. The buttons are hidden, but nothing stops a modified client.

If you need the server to enforce screen sharing and chat too, use [MiroTalk SFU](../mirotalk-sfu/guest-permissions.md).

No app can block a screenshot taken with the device, or an external screen recorder.
