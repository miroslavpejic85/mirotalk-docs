# MiroTalk CME Integration

## Iframe

Easily integrate MiroTalk CME into your website by embedding it with a simple `iframe` as Landing Page Mode.

```html
<!doctype html>
<html lang="en">
    <head>
        <meta charset="utf-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>MiroTalk CME - Video Call</title>
    </head>
    <body>
        <iframe
            id="mirotalkCME"
            allow="camera; microphone; speaker-selection; display-capture; fullscreen; clipboard-read; clipboard-write; web-share; autoplay; picture-in-picture"
            src="https://YOUR-DOMAIN-NAME"
            style="height: 100vh; width: 100vw; border: 0px;"
        ></iframe>
    </body>
</html>
```

> **Important:** Replace `YOUR-DOMAIN-NAME` with your actual MiroTalk CME server URL.

**Use Case:** Customer support, telehealth, online tutoring, consultations, or any scenario requiring instant one-to-one video calls.

---

## Call Now Page

Turn the home page into a simple contact page: visitors only see the `Call Now` button, with optional `Video` and `Email` buttons below it. There is no name or room to fill in, they join as a random guest and call the user you choose.

Set `callNow` in your `public/config.js`:

```js
callNow: {
    enable: true,
    user: 'support', // name to call, required
    room: 'Support', // room of the called user, empty for the default Public room
    video: true, // add a "Video" button
    email: 'support@example.com', // add an "Email" button, empty hides it
},
```

| Button     | Action                                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------------------------- |
| `Call Now` | Calls `user` with voice only. Without the `Video` button, visitors choose with the microphone and camera switches. |
| `Video`    | Calls `user` with the camera on.                                                                            |
| `Email`    | Opens the visitor's email app, addressed to `email`.                                                        |

To receive the calls, `user` must be online in the same `room`. Sign in with a [direct link](join-room.md):

`https://YOUR-DOMAIN-NAME/join?user=support&room=Support`

> **Note:** Room names are case-sensitive. Links with a `user` or `room` parameter keep the full sign-in form, so invite links still work. This only simplifies the page, it is not a security feature.

**Use Case:** Contact pages, support desks, or an embedded [iframe](#iframe) where visitors should reach one person or team in one click.

---

## Click-to-Call Widget

Add a **click-to-call widget** to your website so visitors can start or join a call in one click. The call opens inside an embedded `iframe`.

![widget](https://raw.githubusercontent.com/miroslavpejic85/call-me/main/integration/widget.png)

Ready-to-use examples are available in the repository:

- [widget.html](https://github.com/miroslavpejic85/call-me/blob/main/integration/widget.html) — the caller types the username to call.
- [widgetHttps.html](https://github.com/miroslavpejic85/call-me/blob/main/integration/widgetHttps.html) — auto-fetches connected users from the [REST API](api.md) (requires HTTPS) and shows them in a dropdown.

> **Important:** Replace the `domain` value with your actual MiroTalk CME server URL, and replace `your_api_key_secret` with [your own API key](api.md#api-key). Never expose a production API key in publicly accessible client code, use a backend proxy when appropriate.

**Use Case:** Support desks, call centers, or any landing page where visitors should start or join a call with an available agent.