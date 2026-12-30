---
title: MiroTalk P2P REST API
description: Query, create, or end meetings, manage participants, and create direct join and token resources with the MiroTalk P2P REST API.
---

# MiroTalk P2P REST API

![MiroTalk P2P REST API documentation](../images/api.png)

Read and try every request in the [interactive API reference](https://p2p.mirotalk.com/api/v1/docs/). A self-hosted instance has the same page at `https://YOUR-DOMAIN-NAME/api/v1/docs`.

| Method | Path | Authentication | Purpose |
| --- | --- | --- | --- |
| `GET` | `/stats` | `Authorization: YOUR_API_KEY_SECRET` | Return aggregate room and user statistics. |
| `GET` | `/meetings` | `Authorization: YOUR_API_KEY_SECRET` | List active meetings. |
| `POST` | `/meeting` | `Authorization: YOUR_API_KEY_SECRET` | Create a meeting URL. |
| `GET` | `/meeting/{room}` | `Authorization: YOUR_API_KEY_SECRET` | Check if a meeting is active and who is in it. |
| `DELETE` | `/meeting/{room}` | `Authorization: YOUR_API_KEY_SECRET` | End an active meeting. |
| `DELETE` | `/meeting/{room}/peer/{peerId}` | `Authorization: YOUR_API_KEY_SECRET` | Remove a participant. |
| `POST` | `/meeting/{room}/peer/{peerId}/action` | `Authorization: YOUR_API_KEY_SECRET` | Mute a participant, or stop their camera or screen share. |
| `POST` | `/join` | `Authorization: YOUR_API_KEY_SECRET` | Create a direct meeting join URL. |
| `POST` | `/token` | `Authorization: YOUR_API_KEY_SECRET` | Create a meeting token. |

!!! warning "Protect the API secret"
  Replace `YOUR_API_KEY_SECRET` with the value configured in `.env`. Keep it on a trusted backend and never ship it in public browser code.

### Set your API key { #api-key }

Generate a random key with `openssl rand -hex 32`, set it in `.env` and restart the server:

```bash
API_KEY_SECRET=your_generated_key
```

!!! danger "The default key is refused"
    While `API_KEY_SECRET` is empty or still an old default (`mirotalkp2p_default_secret` or `mirotalk_default_secret`), every endpoint in the table above answers `403`:

    ```json
    { "error": "Set your own API_KEY_SECRET to use the REST API." }
    ```

    The server also logs a warning at startup. If your integration used the default key, set your own in `.env` and use the same value in your requests.

---


## `GET /stats`

Upon a successful request, the API response will provide the total of Rooms and Users. The authorization for this request is determined by [`API_KEY_SECRET`](#api-key) in your `.env` file.

### JavaScript Example

```javascript
"use strict";

// npm i node-fetch

async function getStats() {
  try {
    // Use dynamic import with await
    const { default: fetch } = await import("node-fetch");

    const API_KEY_SECRET = "YOUR_API_KEY_SECRET";
    const MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/stats";

    const response = await fetch(MIROTALK_URL, {
      method: "GET",
      headers: {
        authorization: API_KEY_SECRET,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (data.error) {
      console.log("Error:", data.error);
    } else {
      if (data) {
        const formattedData = JSON.stringify(data, null, 2);
        console.log(formattedData);
      }
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getStats();
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/stats";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $MIROTALK_URL);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_HTTPGET, true);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";

if ($response) {
    echo json_encode(json_decode($response), JSON_PRETTY_PRINT);
} else {
    echo "Failed to retrieve data.\n";
}
```

### Python Example

```python
# pip3 install requests
import requests
import json

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/stats"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

response = requests.get(
    MIROTALK_URL,
    headers=headers
)

print("Status code:", response.status_code)

if response.status_code == 200:
    data = response.json()
    pretty_printed_data = json.dumps(data, indent=4)
    print(data)
else:
    print("Failed to retrieve data. Error:", response.text)
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/stats"

curl $MIROTALK_URL \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --request GET
```

---

## `GET /meetings`

Upon a successful request, the API response will provide the active Meetings. The authorization for this request is determined by [`API_KEY_SECRET`](#api-key) in your `.env` file.

### JavaScript Example

```javascript
"use strict";

// npm i node-fetch

async function getMeetings() {
  try {
    // Use dynamic import with await
    const { default: fetch } = await import("node-fetch");

    const API_KEY_SECRET = "YOUR_API_KEY_SECRET";
    const MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meetings";

    const response = await fetch(MIROTALK_URL, {
      method: "GET",
      headers: {
        authorization: API_KEY_SECRET,
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    if (data.error) {
      console.log("Error:", data.error);
    } else {
      if (data && data.meetings) {
        const meetings = data.meetings;
        const formattedData = JSON.stringify({ meetings }, null, 2);
        console.log(formattedData);
      }
    }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getMeetings();
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meetings";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $MIROTALK_URL);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_HTTPGET, true);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";

if ($response) {
    echo json_encode(json_decode($response), JSON_PRETTY_PRINT);
} else {
    echo "Failed to retrieve data.\n";
}
```

### Python Example

```python
# pip3 install requests
import requests
import json

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meetings"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

response = requests.get(
    MIROTALK_URL,
    headers=headers
)

print("Status code:", response.status_code)

if response.status_code == 200:
    data = response.json()
    pretty_printed_data = json.dumps(data, indent=4)
    print(data)
else:
    print("Failed to retrieve data. Error:", response.text)
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/meetings"

curl $MIROTALK_URL \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --request GET
```

---

## `POST /meeting`

Upon a successful request, the API response will provide a Meeting Entry Point or Room URL. The authorization for this request is determined by [`API_KEY_SECRET`](#api-key) in your `.env` file.

### JavaScript Example

```javascript
"use strict";

// npm i node-fetch

try {
  // Dynamically import 'node-fetch' with 'await'
  const { default: fetch } = await import("node-fetch");

  const API_KEY_SECRET = "YOUR_API_KEY_SECRET";
  const MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting";

  const response = await fetch(MIROTALK_URL, {
    method: "POST",
    headers: {
      authorization: API_KEY_SECRET,
      "Content-Type": "application/json",
    },
  });

  const data = await response.json();

  if (data.error) {
    console.log("Error:", data.error);
  } else {
    console.log("Meeting:", data.meeting);
  }
} catch (error) {
  console.error("Error fetching data:", error);
}
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $MIROTALK_URL);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_POST, 1);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "HTTP Status Code: $httpcode \n";
$data = json_decode($response);
echo "Meeting: ", $data->{'meeting'}, "\n";
```

### Python Example

```python
# pip3 install requests

import requests
import json

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

response = requests.post(
    MIROTALK_URL,
    headers=headers
)

print("HTTP Status Code:", response.status_code)
data = json.loads(response.text)
print("Meeting:", data["meeting"])
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/meeting"

curl $MIROTALK_URL \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --request POST
```

---

## `GET /meeting/{room}`

Check if a meeting is active and who is in it. Disabled by default: remove `meetings` from `API_DISABLED` in the `.env` to use it.

```json
{
  "success": true,
  "meeting": {
    "roomId": "test",
    "peers": [
      {
        "id": "R9xjNIH3j8idWjaZzbam",
        "name": "Guest",
        "presenter": false,
        "video": true,
        "audio": true,
        "screen": false,
        "hand": false,
        "os": "macOS 10.15.7",
        "browser": "Chrome 143"
      }
    ]
  }
}
```

Use the `id` to [remove a participant](#remove-participant) or [mute them](#participant-action). It changes when they rejoin. A room that is not active returns `404`.

### JavaScript Example

```javascript
'use strict';

async function getMeeting() {
    try {
        // Use dynamic import with await
        const { default: fetch } = await import('node-fetch');

        const API_KEY_SECRET = 'YOUR_API_KEY_SECRET';
        const MIROTALK_URL = 'https://p2p.mirotalk.com/api/v1/meeting';
        // const MIROTALK_URL = 'http://localhost:3000/api/v1/meeting';

        const ROOM = 'test';

        const response = await fetch(`${MIROTALK_URL}/${ROOM}`, {
            method: 'GET',
            headers: {
                authorization: API_KEY_SECRET,
                'Content-Type': 'application/json',
            },
        });
        const data = await response.json();
        if (data.error) {
            console.log('Error:', data.error);
        } else {
            console.log('result:', JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

getMeeting();
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting";
// $MIROTALK_URL = "http://localhost:3000/api/v1/meeting";

$ROOM = "test";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "$MIROTALK_URL/$ROOM");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";
echo "result: ";
print_r(json_decode($response));
echo "\n";
```

### Python Example

```python
# pip3 install requests
import requests

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL = "http://localhost:3000/api/v1/meeting"

ROOM = "test"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

response = requests.get(
    f"{MIROTALK_URL}/{ROOM}",
    headers=headers,
)

print("Status code:", response.status_code)
print("result:", response.json())
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL="http://localhost:3000/api/v1/meeting"

ROOM="test"

curl "$MIROTALK_URL/$ROOM" \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --request GET
```

---

## `DELETE /meeting/{room}`

End an active meeting: everyone is removed, also from its breakout rooms. Disabled by default: set `API_MANAGE_MEETINGS=true` in the `.env` to use it.

The optional `message` (max 200 characters) is shown to the participants as the reason.

### JavaScript Example

```javascript
'use strict';

async function endMeeting() {
    try {
        // Use dynamic import with await
        const { default: fetch } = await import('node-fetch');

        const API_KEY_SECRET = 'YOUR_API_KEY_SECRET';
        const MIROTALK_URL = 'https://p2p.mirotalk.com/api/v1/meeting';
        // const MIROTALK_URL = 'http://localhost:3000/api/v1/meeting';

        const ROOM = 'test'; // Room name to end

        const response = await fetch(`${MIROTALK_URL}/${ROOM}`, {
            method: 'DELETE',
            headers: {
                authorization: API_KEY_SECRET,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: 'The session time has expired', // Optional: reason shown to the participants
            }),
        });
        const data = await response.json();
        if (data.error) {
            console.log('Error:', data.error);
        } else {
            console.log('result:', data);
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

endMeeting();
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting";
// $MIROTALK_URL = "http://localhost:3000/api/v1/meeting";

$ROOM = "test";

// Optional: reason shown to the participants
$data = json_encode([
    'message' => 'The session time has expired',
]);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "$MIROTALK_URL/$ROOM");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";
$data = json_decode($response);
echo "result: ";
print_r($data);
echo "\n";
```

### Python Example

```python
# pip3 install requests
import requests
import json

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL = "http://localhost:3000/api/v1/meeting"

ROOM = "test"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

# Optional: reason shown to the participants
data = {
    "message": "The session time has expired",
}

response = requests.delete(
    f"{MIROTALK_URL}/{ROOM}",
    headers=headers,
    json=data
)

print("Status code:", response.status_code)
data = json.loads(response.text)
print("result:", data)
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL="http://localhost:3000/api/v1/meeting"

ROOM="test"

# Optional: reason shown to the participants
BODY='{"message": "The session time has expired"}'

curl "$MIROTALK_URL/$ROOM" \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --data "$BODY" \
    --request DELETE
```

---

## `DELETE /meeting/{room}/peer/{peerId}` { #remove-participant }

Remove a participant from an active meeting. Get the `peerId` from [`GET /meeting/{room}`](#get-meetingroom). Disabled by default: set `API_MANAGE_MEETINGS=true` in the `.env` to use it.

The optional `message` (max 200 characters) is shown to the participant as the reason. They are not banned and can join again.

### JavaScript Example

```javascript
'use strict';

async function removePeer() {
    try {
        // Use dynamic import with await
        const { default: fetch } = await import('node-fetch');

        const API_KEY_SECRET = 'YOUR_API_KEY_SECRET';
        const MIROTALK_URL = 'https://p2p.mirotalk.com/api/v1/meeting';
        // const MIROTALK_URL = 'http://localhost:3000/api/v1/meeting';

        const ROOM = 'test';
        const PEER_ID = 'participant_id'; // The id returned by GET /meeting/{room}

        const response = await fetch(`${MIROTALK_URL}/${ROOM}/peer/${PEER_ID}`, {
            method: 'DELETE',
            headers: {
                authorization: API_KEY_SECRET,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: 'Class is over', // Optional: reason shown to the participant
            }),
        });
        const data = await response.json();
        if (data.error) {
            console.log('Error:', data.error);
        } else {
            console.log('result:', JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

removePeer();
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting";
// $MIROTALK_URL = "http://localhost:3000/api/v1/meeting";

$ROOM = "test";
$PEER_ID = "participant_id"; // The id returned by GET /meeting/{room}

// Optional: reason shown to the participant
$data = json_encode([
    'message' => 'Class is over',
]);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "$MIROTALK_URL/$ROOM/peer/$PEER_ID");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";
echo "result: ";
print_r(json_decode($response));
echo "\n";
```

### Python Example

```python
# pip3 install requests
import requests

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL = "http://localhost:3000/api/v1/meeting"

ROOM = "test"
PEER_ID = "participant_id"  # The id returned by GET /meeting/{room}

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

data = {
    "message": "Class is over",  # Optional: reason shown to the participant
}

response = requests.delete(
    f"{MIROTALK_URL}/{ROOM}/peer/{PEER_ID}",
    headers=headers,
    json=data,
)

print("Status code:", response.status_code)
print("result:", response.json())
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL="http://localhost:3000/api/v1/meeting"

ROOM="test"
PEER_ID="participant_id" # The id returned by GET /meeting/{room}

# Optional: reason shown to the participant
BODY='{"message": "Class is over"}'

curl "$MIROTALK_URL/$ROOM/peer/$PEER_ID" \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --data "$BODY" \
    --request DELETE
```

---

## `POST /meeting/{room}/peer/{peerId}/action` { #participant-action }

Mute a participant, or stop their camera or screen share. Get the `peerId` from [`GET /meeting/{room}`](#get-meetingroom). Disabled by default: set `API_MANAGE_MEETINGS=true` in the `.env` to use it.

| `action` | What it does |
| --- | --- |
| `mute` | Turn off the microphone |
| `stopVideo` | Turn off the camera |
| `stopScreen` | Stop the screen share |

It works like the same action from a presenter: the participant's app applies it, and the participant can turn it back on.

### JavaScript Example

```javascript
'use strict';

async function peerAction() {
    try {
        // Use dynamic import with await
        const { default: fetch } = await import('node-fetch');

        const API_KEY_SECRET = 'YOUR_API_KEY_SECRET';
        const MIROTALK_URL = 'https://p2p.mirotalk.com/api/v1/meeting';
        // const MIROTALK_URL = 'http://localhost:3000/api/v1/meeting';

        const ROOM = 'test';
        const PEER_ID = 'participant_id'; // The id returned by GET /meeting/{room}

        const response = await fetch(`${MIROTALK_URL}/${ROOM}/peer/${PEER_ID}/action`, {
            method: 'POST',
            headers: {
                authorization: API_KEY_SECRET,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: 'mute', // mute, stopVideo or stopScreen
            }),
        });
        const data = await response.json();
        if (data.error) {
            console.log('Error:', data.error);
        } else {
            console.log('result:', JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

peerAction();
```

### PHP Example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting";
// $MIROTALK_URL = "http://localhost:3000/api/v1/meeting";

$ROOM = "test";
$PEER_ID = "participant_id"; // The id returned by GET /meeting/{room}

// mute, stopVideo or stopScreen
$data = json_encode([
    'action' => 'mute',
]);

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "$MIROTALK_URL/$ROOM/peer/$PEER_ID/action");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";
echo "result: ";
print_r(json_decode($response));
echo "\n";
```

### Python Example

```python
# pip3 install requests
import requests

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL = "http://localhost:3000/api/v1/meeting"

ROOM = "test"
PEER_ID = "participant_id"  # The id returned by GET /meeting/{room}

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

data = {
    "action": "mute",  # mute, stopVideo or stopScreen
}

response = requests.post(
    f"{MIROTALK_URL}/{ROOM}/peer/{PEER_ID}/action",
    headers=headers,
    json=data,
)

print("Status code:", response.status_code)
print("result:", response.json())
```

### Bash Example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/meeting"
# MIROTALK_URL="http://localhost:3000/api/v1/meeting"

ROOM="test"
PEER_ID="participant_id" # The id returned by GET /meeting/{room}

# mute, stopVideo or stopScreen
BODY='{"action": "mute"}'

curl "$MIROTALK_URL/$ROOM/peer/$PEER_ID/action" \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --data "$BODY" \
    --request POST
```

---

## `POST /join`

Upon a successful request, the API response will provide a Meeting Entry Point for the direct join to the room. The authorization for this request is determined by [`API_KEY_SECRET`](#api-key) in your `.env` file.

The `token` can also set what guests can use in the room, see [Guest permissions](#guest-permissions).

### JavaScript Join example

```javascript
"use strict";

// npm i node-fetch

try {
  // Use dynamic import with await
  const { default: fetch } = await import("node-fetch");

  const API_KEY = "YOUR_API_KEY_SECRET";
  const MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/join";

  const response = await fetch(MIROTALK_URL, {
    method: "POST",
    headers: {
      authorization: API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      room: "test",
      name: "mirotalk",
      avatar: false, // https://p2p.mirotalk.com/images/mirotalk-logo.png
      audio: true,
      video: true,
      screen: false,
      chat: false,
      hide: false,
      notify: true,
      duration: 'unlimited', // HH:MM:SS (e.g. 00:30:00) or unlimited
      // Token configuration is required if the host system is protected, user authentication is needed, or a room presenter is specified
      token: {
        username: "username",
        password: "password",
        presenter: true,
        expire: "1h",
      },
    }),
  });
  const data = await response.json();
  if (data.error) {
    console.log("Error:", data.error);
  } else {
    console.log("join:", data.join);
  }
} catch (error) {
  console.error("Error fetching data:", error);
}
```

---

### PHP Join example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/join";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $MIROTALK_URL);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_POST, 1);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

$data = array(
    "room"          => "test",
    "name"          => "mirotalk",
    "avatar"        => false, // https://p2p.mirotalk.com/images/mirotalk-logo.png
    "audio"         => false,
    "video"         => false,
    "screen"        => false,
    "chat"          => false,
    "hide"          => false,
    "notify"        => true,
    "duration"      => "unlimited", // HH:MM:SS (e.g. 00:30:00) or unlimited
    // Token configuration is required if the host system is protected, user authentication is needed, or a room presenter is specified
    "token"         => array(
        "username"      => "username",
        "password"      => "password",
        "presenter"     => true,
        "expire"        => "1h",
    ),
);
$data_string = json_encode($data);

curl_setopt($ch, CURLOPT_POSTFIELDS, $data_string);
$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";
$data = json_decode($response);
echo "join: ", $data->{'join'}, "\n";
```

---

### Python Join example

```py
# pip3 install requests

import requests
import json

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/join"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

data = {
    "room": "test",
    "name": "mirotalk",
    "avatar": "false", # https://p2p.mirotalk.com/images/mirotalk-logo.png
    "audio": "false",
    "video": "false",
    "screen": "false",
    "chat": "false",
    "hide": "false",
    "notify": "true",
    "duration": "unlimited", # HH:MM:SS (e.g. 00:30:00) or unlimited
    # Token configuration is required if the host system is protected, user authentication is needed, or a room presenter is specified
    "token": {
        "username": "username",
        "password": "password",
        "presenter": "true",
        "expire": "1h",
    }
}

response = requests.post(
    MIROTALK_URL,
    headers=headers,
    json=data,
)

print("Status code:", response.status_code)
data = json.loads(response.text)
print("join:", data["join"])
```

---

### Bash Join example

```bash
#!/bin/bash

# Configuration
API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/join"

# Join request data
REQUEST_DATA='{
  "room": "test",
  "name": "mirotalk",
  "avatar": false,
  "audio": false,
  "video": false,
  "screen": false,
  "chat": false,
  "hide": false,
  "notify": true,
  "duration": "unlimited",
  "token": { 
    "username": "username",
    "password": "password",
    "presenter": true,
    "expire": "1h"
  }
}' # Token configuration is required if the host system is protected, user authentication is needed, or a room presenter is specified

# Make the API request
curl -X POST "$MIROTALK_URL" \
  -H "authorization: $API_KEY_SECRET" \
  -H "Content-Type: application/json" \
  -d "$REQUEST_DATA"
```

---

## `POST /token`

Upon a successful request, the API response will provide a valid Token for the meeting. The authorization for this request is determined by [`API_KEY_SECRET`](#api-key) in your `.env` file.

### Guest permissions

Add the optional `permissions` to the token to choose what guests, everyone who is not a presenter, can use in the room:

```json
{
  "username": "username",
  "password": "password",
  "presenter": true,
  "expire": "1h",
  "permissions": { "preset": "webinar", "chat": false }
}
```

Use a preset name (`"open"`, `"webinar"`, `"private"`), an object with the single permissions, or both. An unknown name returns `400`. See [Guest permissions](guest-permissions.md#set-the-permissions-with-the-api) for all the names and how they apply.

### JavaScript Token example

```javascript
"use strict";

// npm i node-fetch

try {
  // Use dynamic import with await
  const { default: fetch } = await import("node-fetch");

  const API_KEY_SECRET = "YOUR_API_KEY_SECRET";
  const MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/token";

  const response = await fetch(MIROTALK_URL, {
    method: "POST",
    headers: {
      authorization: API_KEY_SECRET,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: "username",
      password: "password",
      presenter: true,
      expire: "1h",
    }),
  });
  const data = await response.json();
  if (data.error) {
    console.log("Error:", data.error);
  } else {
    console.log("token:", data.token);
  }
} catch (error) {
  console.error("Error fetching data:", error);
}
```

---

### PHP Token example

```php
<?php

$API_KEY_SECRET = "YOUR_API_KEY_SECRET";
$MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/token";

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $MIROTALK_URL);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
curl_setopt($ch, CURLOPT_POST, 1);

$headers = [
    'authorization:' . $API_KEY_SECRET,
    'Content-Type: application/json'
];

curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

$data = array(
    "username"      => "username",
    "password"      => "password",
    "presenter"     => true,
    "expire"        => "1h",
);

$data_string = json_encode($data);

curl_setopt($ch, CURLOPT_POSTFIELDS, $data_string);

$response = curl_exec($ch);
$httpcode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

curl_close($ch);

echo "Status code: $httpcode \n";
$data = json_decode($response);
echo "token: ", $data->{'token'}, "\n";
```

---

### Python Token example

```py
# pip3 install requests

import requests
import json

API_KEY_SECRET = "YOUR_API_KEY_SECRET"
MIROTALK_URL = "https://p2p.mirotalk.com/api/v1/token"

headers = {
    "authorization": API_KEY_SECRET,
    "Content-Type": "application/json",
}

data = {
    "username": "username",
    "password": "password",
    "presenter": "true",
    "expire": "1h"
}

response = requests.post(
    MIROTALK_URL,
    headers=headers,
    json=data
)

print("Status code:", response.status_code)
data = json.loads(response.text)
print("token:", data["token"])
```

---

### Bash Token example

```bash
#!/bin/bash

API_KEY_SECRET="YOUR_API_KEY_SECRET"
MIROTALK_URL="https://p2p.mirotalk.com/api/v1/token"

curl $MIROTALK_URL \
    --header "authorization: $API_KEY_SECRET" \
    --header "Content-Type: application/json" \
    --data '{"username":"username","password":"password","presenter":"true", "expire":"1h"}' \
    --request POST
```

---

!!! note

    - Replace `p2p.mirotalk.com` in the code snippets with `YOUR-DOMAIN-NAME`.
    - In the `.env` file, you can specify a list of disabled endpoints using the `API_DISABLED` variable.

```bash
# Put the endpoint that you want to be disabled
API_DISABLED='["token", "meetings"]'

# End meetings, remove, mute or stop camera/screen of participants
API_MANAGE_MEETINGS=true
```

---
