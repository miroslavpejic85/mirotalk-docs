# Host Protection

![mirotalk-hp](../images/mirotalk-p2p-login.png)

Host protection requires a host to authenticate before opening a room. Guests can join an existing room; use `HOST_USER_AUTH` to require participants to authenticate too.

## Configuration

Set these parameters in your `.env` file:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `HOST_PROTECTED` | `false` | Require a host to authenticate before opening a room |
| `HOST_USER_AUTH` | `false` | Require participants to authenticate before joining |
| `HOST_USERS` | — | Define host users in the format: `username:password:displayName:allowedRooms` (comma-separated rooms, or `*` for all) |

**Example:**

```bash
HOST_PROTECTED=true
HOST_USER_AUTH=false
HOST_USERS="alice:<strong-password>:Alice:*|bob:<another-strong-password>:Bob:room1,room2"
```

### `HOST_USERS` format

`HOST_USERS` uses the same format as [MiroTalk SFU](../mirotalk-sfu/host-protection.md). Separate users with `|`, fields with `:`, and rooms with `,`.

| Field | Required | Description |
| :--- | :--- | :--- |
| `username` | Yes | Login username |
| `password` | Yes | Login password (1–36 characters) |
| `displayName` | No | Name used in the room. Users cannot change it. If omitted, users can choose their own name |
| `allowedRooms` | No | Rooms this login can open or join, comma-separated. `*` (default) allows all rooms |

If a value contains `:`, `|` or `,`, use the JSON format instead:

```bash
HOST_USERS='[{"username":"alice","password":"<strong-password>","displayname":"Alice","allowed_rooms":["*"]},{"username":"bob","password":"<another-strong-password>","displayname":"Bob","allowed_rooms":["room1","room2"]}]'
```

!!! warning "Use strong credentials"
    Use your own unique, strong credentials. The server refuses to start with well-known defaults such as `admin/admin`, `guest/guest` or `MiroTalk/P2P`.

!!! note
    If a user tries to open or join a room that is not in their `allowedRooms`, access is denied.

---

## How It Works

When `HOST_PROTECTED` is `true`:

1. The host must log in with a username and password.
2. On success, the server creates a browser session using an `HttpOnly`, `SameSite=Lax` cookie. Host authentication is no longer based on the IP address.
3. The host can create rooms, join rooms, and share links. Another browser on the same network must log in separately.
4. Guests can join an existing room while `HOST_USER_AUTH` is disabled.
5. The host session ends on logout, when the host's meeting connection disconnects or after 24 hours. The browser also treats the cookie as a session cookie.
6. To regain host access, log in again. Standalone server restarts also clear host sessions.

When `HOST_USER_AUTH` is also `true`, **participants** are additionally required to authenticate before joining.

!!! note "Upgrading from IP-based host login"
    Hosts must log in again after updating. A login no longer grants host access to other devices sharing the same IP address.

!!! note "HTTPS and embedded meetings"
    Use HTTPS and allow cookies for the MiroTalk site. Behind an HTTPS reverse proxy, configure `TRUST_PROXY` and forward the original protocol so the session cookie is marked `Secure`. See [self-hosting](self-hosting.md).

    In an iframe, browsers may block the session cookie. When joining a room after login in an iframe, the login page includes the login token in the join URL as a fallback. Treat that URL as a credential.

---

## Token

After authentication, a JWT token is stored in `window.sessionStorage.peer_token`. This is separate from the host session cookie. The token expiration defaults to **1 hour**, configurable via `JWT_EXP` in the `.env` file. Tokens can also be generated through the [REST API](./api.md).

!!! warning "Keep token links private"
    Anyone with a valid token can use it until it expires. Logging out of the host session does not revoke an already issued JWT.

---

## Room Initialization

Bypass the login page and join a room directly with a token:

```
https://YOUR-DOMAIN-NAME/join/?room=test&token=TOKEN
```

---

## Participant Room Entry

### With `HOST_PROTECTED` enabled

After the host authenticates, participants can join using the room path:

```
https://YOUR-DOMAIN-NAME/join/test
```

Or with additional query parameters:

```
https://YOUR-DOMAIN-NAME/join/?room=test&name=mirotalk&audio=0&video=0&screen=0&hide=0&notify=0
```

---

### With `HOST_USER_AUTH` enabled

Participants are prompted to log in before accessing the room:

![user-auth](../images/user-auth.png)

To skip the login prompt, pass a valid token in the URL:

```
https://YOUR-DOMAIN-NAME/join/?room=test&token=TOKEN
```

Or with additional participant settings:

```
https://YOUR-DOMAIN-NAME/join/?room=test&name=mirotalk&audio=0&video=0&screen=0&hide=0&notify=0&token=TOKEN
```

---

## Presenters

By default, the **first participant** to join a room becomes its presenter. Use `PRESENTERS` in your `.env` file to add more presenters:

```bash
PRESENTERS='["alice", "presenter@example.com"]'
```

`PRESENTERS` only matches identities the server can verify. It **never** matches the name someone types in the join form. Otherwise, anyone could type a listed name and become presenter.

| Setup | How to make someone presenter |
| :--- | :--- |
| **No authentication** | `PRESENTERS` has no effect. The first participant to join the room becomes presenter |
| **Host login** (`HOST_PROTECTED` or `HOST_USER_AUTH`) | Add the **login username** to `PRESENTERS`, not the display name. In `HOST_USERS="alice:<pass>:Alice:*"`, the login username is `alice` |
| **OIDC** | Add the verified **email** or the **`sub`** claim to `PRESENTERS` |
| **JWT token** | Join with a token created with `presenter: true` (see the [REST API](./api.md)) |

!!! tip
    To make a specific person presenter every time, use host login, OIDC or a token. In open rooms without login, the first participant to join becomes presenter.

### Moderator in open rooms

To keep rooms open to everyone and still have a fixed moderator, use a presenter token. Guests join without logging in. The server checks the moderator's token before granting presenter rights.

```bash
HOST_PROTECTED=false
HOST_USER_AUTH=false
HOST_USERS="mod:<strong-password>:Moderator:*"
API_KEY_SECRET=<your-secret>
API_DISABLED='["meetings"]'
```

The `/token` endpoint is disabled by default, so remove `token` from `API_DISABLED`. Generate the token with the [REST API](./api.md):

```bash
curl -X POST "https://YOUR-DOMAIN-NAME/api/v1/token" \
  -H "authorization: <your-secret>" \
  -H "Content-Type: application/json" \
  -d '{"username":"mod","password":"<strong-password>","presenter":true,"expire":"8h"}'
```

Then the moderator joins with:

```
https://YOUR-DOMAIN-NAME/join/?room=myroom&name=Moderator&token=TOKEN
```

!!! note
    MiroTalk P2P has no `PRESENTER_JOIN_FIRST` option. The first participant to join a room always becomes presenter, so the moderator should open the room before guests join.

!!! warning
    Keep the token link private, because anyone who has it becomes presenter until the token expires. If the moderator is already in the room as a guest, they must leave and rejoin with the token link.

---
