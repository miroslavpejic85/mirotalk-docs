# Joining Room Options

---

## Homepage

**URL**: [https://YOUR-DOMAIN-NAME](https://cme.mirotalk.com)

Users can access the homepage to sign in with a username. Once signed in, they can see connected users and initiate a video call with a single click.

To show only a `Call Now` button instead of the sign-in form, see [Call Now Page](integration.md#call-now-page).
 
---

## User 1 Join

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-1](https://cme.mirotalk.com/join?user=USER-1)

Allows a user to join directly with a username specified via URL parameter. Replace `USER-1` with the desired username to skip the sign-in step.

---

## User 2 auto-calls User 1

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-2&call=USER-1](https://cme.mirotalk.com/join?user=user2&call=user1)

Allows `USER-2` to join and automatically initiate a video call to `USER-1`. Both the caller username and the recipient are preconfigured in the URL.

---

## User 1 Join a specific Room

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-1&room=Support](https://cme.mirotalk.com/join?user=user1&room=Support)

By default everyone joins the shared `Public` room. Add a `room` parameter to group users into separate rooms (e.g. `Support`, `Reception`). Users only see and can call others in the same room.

---

## User 2 auto-calls User 1 in a Room

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-2&call=USER-1&room=Support](https://cme.mirotalk.com/join?user=user2&call=user1&room=Support)

Allows `USER-2` to join the `Support` room and automatically initiate a video call to `USER-1` in the same room.

> **Note:** The `call` target must be in the same `room` as the caller. If `room` is omitted, users join the default `Public` room.

---

## User 2 calls User 1 with voice only

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-2&call=USER-1&video=0](https://cme.mirotalk.com/join?user=user2&call=user1&video=0)

Allows `USER-2` to join with the camera off and automatically call `USER-1`.

---

## User 2 calls User 1 in a Room with voice only

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-2&call=USER-1&room=Support&video=0](https://cme.mirotalk.com/join?user=user2&call=user1&room=Support&video=0)

Allows `USER-2` to join the `Support` room with the camera off and automatically call `USER-1` in the same room. All parameters can be combined.

---

## User 1 Join without camera and microphone

**URL**: [https://YOUR-DOMAIN-NAME/join?user=USER-1&video=0&audio=0](https://cme.mirotalk.com/join?user=user1&video=0&audio=0)

Allows a user to join with both the camera and the microphone off. The browser doesn't ask for permission to use a device that is off, and the user can still turn it on later from the room.

---

## Parameters

| Params     | Type    | Description                                                                                  |
| ---------- | ------- | -------------------------------------------------------------------------------------------- |
| `user`     | string  | Username to join with. Skips the sign-in step.                                               |
| `call`     | string  | Username to call automatically after joining. Requires `user`.                               |
| `room`     | string  | Room to join. Defaults to `Public`.                                                          |
| `video`    | boolean | Join with the camera on (`1`) or off (`0`).                                                  |
| `audio`    | boolean | Join with the microphone on (`1`) or off (`0`).                                              |
| `password` | string  | Host password. Required if `HOST_PASSWORD_ENABLED` is enabled in `.env`.                     |

> **Note:** Without `video` and `audio`, the last choice made on the sign-in page is used (both on by default).

---

## Customization

Replace `USER-1` and `USER-2` in the URLs with your preferred usernames, and `Support` with your desired room name, to personalize the call experience.

---
