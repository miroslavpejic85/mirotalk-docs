# Coturn STUN/TURN Server

![stunTurn](../images/stun-turn.png)

## Requirements

| Requirement | Details |
| :--- | :--- |
| **Server** | ⭐ **[Netcup](https://www.netcup.com/en/?ref=309627)** (VPS or Root Server, **recommended**), [Hetzner](https://www.hetzner.com/cloud) (CX11), or [Hostinger](https://hostinger.com/?REFERRALCODE=MIROTALK) (KVM 2) |
| **OS** | Ubuntu 22.04 LTS |
| **Domain** | A domain or subdomain (e.g., `YOUR.DOMAIN.NAME`) with a DNS **A record** pointing to your server's IPv4 address |
| **SSL** | [Certbot](https://certbot.eff.org/) to generate the certificate and private key for `/etc/turnserver.conf` |

## Step 1 — Install Coturn and Certbot

Install [Coturn](https://github.com/coturn/coturn) and [Certbot](https://certbot.eff.org/):

![certbot](../images/certbot.png)

```bash
sudo apt-get -y update
sudo apt-get -y install coturn certbot
```

## Step 2 — Request an SSL Certificate

Replace `YOUR.DOMAIN.NAME` with your actual domain or subdomain.

```bash
# Generate the certificate (files saved to /etc/letsencrypt/live/YOUR.DOMAIN.NAME/)
sudo certbot certonly --standalone -d YOUR.DOMAIN.NAME

# Set up automatic renewal
sudo certbot renew
# If Nginx is running, use:
sudo certbot renew --nginx
```

## Step 3 — Configure the TURN Server

Edit `/etc/turnserver.conf`, replacing `YOUR.DOMAIN.NAME`, `YOUR.USERNAME`, and `YOUR.PASSWORD` with your actual values.

See the [official configuration reference](https://github.com/coturn/coturn/wiki/turnserver) for all available options.

```ini
listening-port=3478
tls-listening-port=5349

# Required on VPS/cloud servers where the public IP is not directly on the network interface.
# Replace with your server's actual public IP address.
# To find it run: curl -s -4 ifconfig.me
listening-ip=YOUR.PUBLIC.IP
external-ip=YOUR.PUBLIC.IP
relay-ip=YOUR.PUBLIC.IP

min-port=10000
max-port=20000

fingerprint
lt-cred-mech

user=YOUR.USERNAME:YOUR.PASSWORD

server-name=YOUR.DOMAIN.NAME
realm=YOUR.DOMAIN.NAME

total-quota=500
stale-nonce=600

cert=/etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem
pkey=/etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem

simple-log
no-stdout-log
```

Enable the Coturn system service by uncommenting the following line in `/etc/default/coturn`:

```ini
TURNSERVER_ENABLED=1
```

!!! tip "Can't reach the TLS port?"
    If Coturn is unreachable on the `tls-listening-port`, edit `/etc/systemd/system/multi-user.target.wants/coturn.service`:

    ```ini
    [Service]
    User=root
    Group=root
    ```

    Then reload the daemon:

    ```bash
    sudo systemctl daemon-reload
    ```

---

## Security

![sheild](../images/shield.png)

Harden your Coturn server to prevent abuse. See the [Coturn Security Configuration Guide](https://www.enablesecurity.com/blog/coturn-security-configuration-guide/) by Enable Security for details.

Key recommendations:

- Use `denied-peer-ip` to block private IP ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`)
- Enable `lt-cred-mech` with strong credentials, or use [temporary credentials](#temporary-credentials)
- Set `no-multicast-peers` and `no-loopback-peers`
- Limit quotas with `user-quota` and `total-quota`
- Enable TLS with strong cipher lists

---

## Temporary Credentials (optional) { #temporary-credentials }

The browser needs the TURN login to connect, so everyone in a call can read it. With a fixed `user`, someone can copy it and use your server for their own traffic until you change the password.

With a **shared secret**, the app gives each participant a login that expires instead (after 24 hours in P2P, C2C, BRO, CME and RND). The secret itself never leaves your servers.

| | Fixed user (default) | Temporary credentials |
| :--- | :--- | :--- |
| **Coturn** | `lt-cred-mech` + `user` | `use-auth-secret` + `static-auth-secret` |
| **P2P, C2C, BRO, CME** | `TURN_SERVER_USERNAME` + `TURN_SERVER_CREDENTIAL` | `TURN_SERVER_SECRET` |
| **RND** | `TURN_USERNAME` + `TURN_PASSWORD` | `TURN_SECRET` |
| **LK** | `TURN_USERNAME` + `TURN_PASSWORD` | `TURN_SECRET`, see [LK TURN relay](../mirotalk-lk/deployment.md#turn) |

!!! warning "The fixed user stops working"
    Once Coturn uses a shared secret, every app that still uses the fixed user loses TURN. Update all your MiroTalk apps first, then set the secret in Coturn and in every app at the same time. If you share the server with an app that isn't in the table, keep the fixed user or run a second Coturn server.

**1. Generate a secret**

```bash
openssl rand -hex 32
```

**2. Configure Coturn**

In `/etc/turnserver.conf`, remove `lt-cred-mech` and `user=...`, then add:

```ini
use-auth-secret
static-auth-secret=YOUR.SECRET
```

**3. Configure MiroTalk**

Set the same secret in `.env` of P2P, C2C, BRO (`BROADCASTING=p2p`) or CME. It replaces `TURN_SERVER_USERNAME` and `TURN_SERVER_CREDENTIAL`:

```ini
TURN_SERVER_ENABLED=true
TURN_SERVER_URL=turn:YOUR.DOMAIN.NAME:3478
TURN_SERVER_SECRET=YOUR.SECRET
```

In RND the names are shorter:

```ini
TURN_URLS=turn:YOUR.DOMAIN.NAME:3478
TURN_SECRET=YOUR.SECRET
```

!!! note "Updating an existing P2P install"
    If you have your own `app/src/config.js`, it must also contain this line under `webrtc.turn`, otherwise the secret is ignored:

    ```js
    secret: process.env.TURN_SERVER_SECRET,
    ```

**4. Restart Coturn and the app**, then [test it](#testing-temporary-credentials).

---

## Service Commands

```bash
sudo service coturn status
sudo service coturn stop
sudo service coturn start
sudo service coturn restart
```

---

## Docker

![docker](../images/docker.png)

Pull the image from [Docker Hub](https://hub.docker.com/r/coturn/coturn) and run it:

```bash
docker pull coturn/coturn

docker run -d \
  --network=host \
  --user root \
  -v /etc/turnserver.conf:/etc/coturn/turnserver.conf \
  -v /etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem:/etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem \
  -v /etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem:/etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem \
  coturn/coturn
```

Manage the container:

```bash
docker ps                          # List running containers
docker stop <container_name>       # Stop the Coturn container
docker start <container_name>      # Start the Coturn container
```

### Docker Compose

Alternatively, use a `docker-compose.yml`:

```yaml
services:
  coturn:
    image: coturn/coturn
    container_name: coturn
    network_mode: "host"
    user: "root"
    restart: unless-stopped
    volumes:
      - /etc/turnserver.conf:/etc/coturn/turnserver.conf
      - /etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem:/etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem
      - /etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem:/etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem
```

```bash
docker-compose up -d
```

## Testing

Verify your setup with these tools:

- [Trickle ICE](https://webrtc.github.io/samples/src/content/peerconnection/trickle-ice/)
- [ICE Test](https://icetest.info/)

Or use MiroTalk's built-in tester — replace `YOUR.DOMAIN.NAME`, `your.username`, and `your.password`:

```ini
# Default port (3478)
https://p2p.mirotalk.com/icetest?iceServers=[{"urls":"stun:YOUR.DOMAIN.NAME:3478"},{"urls":"turn:YOUR.DOMAIN.NAME:3478","username":"your.username","credential":"your.password"}]

# TLS port (5349)
https://p2p.mirotalk.com/icetest?iceServers=[{"urls":"stuns:YOUR.DOMAIN.NAME:5349"},{"urls":"turns:YOUR.DOMAIN.NAME:5349","username":"your.username","credential":"your.password"}]
```

### Temporary credentials { #testing-temporary-credentials }

With `use-auth-secret` there is no fixed login to test with. Generate one that is valid for an hour:

```bash
SECRET="YOUR.SECRET"
TURN_USER=$(( $(date +%s) + 3600 ))
TURN_PASS=$(printf '%s' "$TURN_USER" | openssl dgst -sha1 -hmac "$SECRET" -binary | base64)
echo "username: $TURN_USER"
echo "password: $TURN_PASS"
```

Enter `turn:YOUR.DOMAIN.NAME:3478` and these values in [Trickle ICE](https://webrtc.github.io/samples/src/content/peerconnection/trickle-ice/). A `relay` candidate in the results means it works.

## STUN vs. STUNS

| Protocol | Port | Transport | Best For |
| :--- | :--- | :--- | :--- |
| `stun:` | 3478 | Plain UDP/TCP (no encryption) | General use — fastest and most widely supported |
| `stuns:` | 5349 | TLS-encrypted (like HTTPS) | Restricted networks or VPNs that block plain UDP |

!!! note
    Not all browsers support `stuns:`, especially older ones and mobile WebViews. Prefer `stun:` unless your network requires TLS.