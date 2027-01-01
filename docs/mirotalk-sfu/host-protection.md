# Host Protection

![mirotalksfu-hp](../images/mirotalk-sfu-login.png)

Host protection requires a host to authenticate before opening a room. Guests can join an existing room; use `HOST_USER_AUTH` to require participants to authenticate too.

## Configuration

Set these parameters in your `.env` file:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `HOST_PROTECTED` | `false` | Require the host to provide valid credentials during room initialization |
| `HOST_USER_AUTH` | `false` | Require participants to authenticate before joining |
| `HOST_USERS` | — | Define host users in the format: `username:password:displayName:allowedRooms` (comma-separated rooms, or `*` for all) |

**Example:**

```bash
HOST_PROTECTED=true
HOST_USER_AUTH=false
HOST_USERS="alice:<strong-password>:Alice:*|bob:<another-strong-password>:Bob:room1,room2"
```

### `HOST_USERS` format

`HOST_USERS` uses the same format as [MiroTalk P2P](../mirotalk-p2p/host-protection.md). Separate users with `|`, fields with `:`, and rooms with `,`.

| Field | Required | Description |
| :--- | :--- | :--- |
| `username` | Yes | Login username |
| `password` | Yes | Login password (1–36 characters) |
| `displayName` | No | Name used in the room. Users cannot change it. If omitted, `HOST_PROTECTED` uses the login username; otherwise users choose their own name |
| `allowedRooms` | No | Rooms this login can open or join, comma-separated. `*` (default) allows all rooms |

If a value contains `:`, `|` or `,`, use the JSON format instead:

```bash
HOST_USERS='[{"username":"alice","password":"<strong-password>","displayname":"Alice","allowed_rooms":["*"]},{"username":"bob","password":"<another-strong-password>","displayname":"Bob","allowed_rooms":["room1","room2"]}]'
```

!!! warning "Use strong credentials"
    Use your own unique, strong credentials. The server refuses to start with well-known defaults such as `admin/admin`, `guest/guest` or `username/password`.

!!! note
    `HOST_USERS` is required when `HOST_PROTECTED` or `HOST_USER_AUTH` is `true`, unless OIDC or `HOST_USERS_FROM_DB=true` is used.

---

## How It Works

When `HOST_PROTECTED` is `true`:

1. The host must log in with a username and password.
2. On success, the server creates a browser session using an `HttpOnly`, `SameSite=Lax` cookie. Host authentication is no longer based on the IP address.
3. The host can create rooms, join rooms, and share links. Another browser on the same network must log in separately.
4. Guests can join an existing room while `HOST_USER_AUTH` is disabled.
5. The host session ends on logout, when the host leaves the room or after 24 hours. The browser also treats the cookie as a session cookie.
6. To regain host access, log in again. Standalone server restarts also clear host sessions.

When `HOST_USER_AUTH` is also `true`, **participants** are additionally required to authenticate before joining.

!!! note "Upgrading from IP-based host login"
    Hosts must log in again after updating. A login no longer grants host access to other devices sharing the same IP address.

!!! note "HTTPS and embedded meetings"
    Use HTTPS and allow cookies for the MiroTalk site. Behind an HTTPS reverse proxy, configure `TRUST_PROXY` and forward the original protocol so the session cookie is marked `Secure`. See [self-hosting](self-hosting.md).

    In an iframe, browsers may block the session cookie. When joining a room after login in an iframe, the login page includes the login token in the join URL as a fallback. Treat that URL as a credential.

In [SFU cluster mode](scalability.md#option-4-built-in-cluster-with-redis), host session identifiers are shared between nodes through Redis. Cookies are scoped to their hostname; the login page can include the login token in the join URL when a room is hosted on another node.

---

## Token

After authentication, a JWT token is stored in `window.sessionStorage.peer_token`. This is separate from the host session cookie. The token expiration defaults to **1 hour**, configurable via `JWT_EXPIRATION` in the `.env` file. Tokens can also be generated through the [REST API](./api.md).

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
https://YOUR-DOMAIN-NAME/join/?room=test&roomPassword=0&name=mirotalksfu&audio=0&video=0&screen=0&notify=0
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
https://YOUR-DOMAIN-NAME/join/?room=test&name=mirotalk&audio=0&video=0&screen=0&notify=0&token=TOKEN
```

---

## Presenters

Set these parameters in your `.env` file:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PRESENTERS` | — | Presenter login usernames, or OIDC verified emails / `sub` values (comma-separated) |
| `PRESENTER_JOIN_FIRST` | `true` | The first participant to join the room becomes presenter. When the last presenter leaves, the next one takes over |

**Example:**

```bash
PRESENTERS=alice,presenter@example.com
PRESENTER_JOIN_FIRST=true
```

`PRESENTERS` only matches identities the server can verify. It **never** matches the name someone types in the join form. Otherwise, anyone could type a listed name and become presenter.

| Setup | How to make someone presenter |
| :--- | :--- |
| **No authentication** | `PRESENTERS` has no effect. Use `PRESENTER_JOIN_FIRST=true`, so the first participant to join the room becomes presenter |
| **Host login** (`HOST_PROTECTED` or `HOST_USER_AUTH`) | Add the **login username** to `PRESENTERS`, not the display name. In `HOST_USERS="alice:<pass>:Alice:*"`, the login username is `alice` |
| **OIDC** | Add the verified **email** or the **`sub`** claim to `PRESENTERS` |
| **JWT token** | Join with a token created with `presenter: true` (see the [REST API](./api.md)) |

!!! note
    With `HOST_PROTECTED`, `HOST_USER_AUTH` or OIDC enabled, `PRESENTER_JOIN_FIRST` applies only to **logged-in** participants. Guests never become presenter automatically, not even when the host leaves: the room stays without a presenter until a logged-in participant joins.

!!! tip
    To make a specific person presenter every time, use host login, OIDC or a token. For open rooms without login, `PRESENTER_JOIN_FIRST=true` is the simplest choice.

### Moderator in open rooms

To keep rooms open to everyone and still have a fixed moderator, use a presenter token. Guests join without logging in. The server checks the moderator's token before granting presenter rights.

```bash
HOST_PROTECTED=false
HOST_USER_AUTH=false
HOST_USERS="mod:<strong-password>:Moderator:*"
PRESENTER_JOIN_FIRST=false
API_KEY_SECRET=<your-secret>
API_ALLOW_TOKEN=true
```

Generate the token with the [REST API](./api.md):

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

!!! warning
    Keep the token link private, because anyone who has it becomes presenter until the token expires. If the moderator is already in the room as a guest, they must leave and rejoin with the token link.

---
