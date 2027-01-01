# MiroTalk SFU - Self Hosting

![mirotalk-sfu](../images/mirotalk/sfu.png)

## Description

MiroTalk SFU is a scalable WebRTC solution for multi-party calls, using a Selective Forwarding Unit to forward streams efficiently and reduce bandwidth. Perfect for team meetings, webinars, and online classrooms.

**Live demo**: [https://sfu.mirotalk.com](https://sfu.mirotalk.com)

## Requirements

!!! tip "Recommended server: Netcup Root Server"
    For the best price-to-performance, we recommend a **[Netcup Root Server](https://www.netcup.com/en/?ref=309627)**: dedicated CPU cores, plenty of RAM, and fast storage at a great price, ideal for running MiroTalk in production.

- Server Selection:
    - ⭐ **[Netcup](https://www.netcup.com/en/?ref=309627)** (Root Server) **Recommended**
    - [Hetzner](https://www.hetzner.com/cloud)
    - [Hostinger](https://hostinger.com/?REFERRALCODE=MIROTALK)
- OS: Ubuntu 22.04 LTS.
- [Node.js](https://nodejs.org/en/) (LTS) and npm
- [FFmpeg](https://ffmpeg.org/download.html) for optional [RTMP](../mirotalk-sfu/rtmp.md) streaming support.
- Domain or Subdomain Name (e.g., `YOUR.DOMAIN.NAME`) with a DNS A record pointing to your server's IPv4 address.

---

## Automated Setup

!!! tip "Quick Automated Installation"

    You can automate the entire setup (Node.js, Nginx, SSL, Docker) using our installation scripts on a clean Ubuntu server. Check out the [MiroTalk SFU Setup Script](https://docs.mirotalk.com/scripts/about/#mirotalk-sfu) for details.

---

## Installation

!!! note

    Many of the installation steps require `root` or `sudo` access

```bash
# Run all apt commands in non-interactive mode (no prompts)
export DEBIAN_FRONTEND=noninteractive

# Update package lists
apt-get update -y

# Install required system packages
apt-get install -y \
    build-essential \
    git \
    curl \
    wget \
    unzip \
    tzdata \
    software-properties-common \
    ffmpeg

# Install Python 3.8 and pip
add-apt-repository -y ppa:deadsnakes/ppa
apt-get update -y
apt-get install -y python3.8 python3-pip
```

---

![nodejs](../images/nodejs.png)

Install `NodeJS` and `npm` using [Node Version Manager](../utility/nvm.md)

---

## Quick start

```bash
# Clone the repository
git clone https://github.com/miroslavpejic85/mirotalksfu.git

# Navigate to the project directory
cd mirotalksfu

# Copy the config template
cp app/src/config.template.js app/src/config.js

# Copy the environment template
cp .env.template .env
```

!!! warning "Edit .env Configuration"

    Edit `.env` now (see section below) before running `npm install` or `npm start`.

```bash
ENVIRONMENT=production
SFU_ANNOUNCED_IP=Your-Server-Public-IPv4-or-Domain
SFU_MIN_PORT=40000
SFU_MAX_PORT=40100              # With 40000-40100 (~100 ports), supports about ~50 participants
SFU_NUM_WORKERS=4               # Optional: if unset, defaults to CPU core count (`nproc`)
JWT_SECRET=                     # Required, generate it with: openssl rand -hex 32
API_KEY_SECRET=                 # Required to use the REST API, generate another one with: openssl rand -hex 32
```

| Setting                         | What it does                                                                                                                                                                                                                                                                                    |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ENVIRONMENT`                   | Use `production` for server deployments. Enables production-ready behavior including proper HTTPS and WebRTC configuration.                                                                                                                                                                     |
| `SFU_ANNOUNCED_IP`              | Public IPv4 address or domain name announced to clients for ICE/WebRTC connectivity. Required when the server is behind NAT, Docker, or cloud infrastructure.                                                                                                                                   |
| `SFU_NUM_WORKERS`               | Number of parallel media workers. Typically set to the number of CPU cores for best performance. As a rough estimate, 1 worker can handle ~100 participants depending on video quality, bandwidth, and system load.                                                                             |
| `SFU_MIN_PORT` / `SFU_MAX_PORT` | UDP port range used for WebRTC media traffic. Each participant consumes multiple dynamic ports for audio/video streams. A larger range allows more concurrent participants and connections. For reduced port exposure and easier scaling, you can enable `SFU_SERVER=true` ([WebRTCServer mode](#webrtcserver-optional)). |
| `JWT_SECRET`                    | Signs login and meeting tokens, at least 32 characters. The server won't start without it. |
| `API_KEY_SECRET`                | Key for the [REST API](api.md#api-key). While it is empty or still the old default, the server starts but every REST API request is refused. |

### Firewall

If ports `40000-40100` are blocked, SFU media will fail. Set inbound rules as needed.

| Port range  | Protocol | Source    | Description         |
| ----------- | -------- | --------- | ------------------- |
| 3010        | TCP      | 0.0.0.0/0 | APP listen on TCP   |
| 40000-40100 | TCP      | 0.0.0.0/0 | RTC port ranges TCP |
| 40000-40100 | UDP      | 0.0.0.0/0 | RTC port ranges UDP |

??? note "UFW"

    ```bash
    # Check firewall status (active/inactive)
    ufw status

    # If active, allow traffic
    ufw allow 3010/tcp
    ufw allow 40000:40100/tcp
    ufw allow 40000:40100/udp

    # ssh, http, https
    ufw allow 22/tcp
    ufw allow 80/tcp
    ufw allow 443/tcp
    ```

??? note "iptables"

    ```bash
    # Allow established traffic and loopback
    iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
    iptables -A INPUT -i lo -j ACCEPT

    # Keep SSH open first (avoid lockout)
    iptables -A INPUT -p tcp --dport 22 -j ACCEPT

    # App + web ports
    iptables -A INPUT -p tcp --dport 3010 -j ACCEPT
    iptables -A INPUT -p tcp --dport 80 -j ACCEPT
    iptables -A INPUT -p tcp --dport 443 -j ACCEPT

    # SFU media ports
    iptables -A INPUT -p tcp --dport 40000:40100 -j ACCEPT
    iptables -A INPUT -p udp --dport 40000:40100 -j ACCEPT

    # Default policies
    iptables -P INPUT DROP
    iptables -P FORWARD DROP
    iptables -P OUTPUT ACCEPT

    # Save rules (Ubuntu/Debian)
    apt-get install -y iptables-persistent
    netfilter-persistent save
    ```

---

### WebRTCServer (optional)

You can activate the `WebRTCServer` option in the `.env` file:

```bash
SFU_SERVER=true
```

Here's how it works:

- MiroTalk instantiates a `Worker` for each `CPU`.
- Each `Worker` has its own `WebRTCServer`, which listens on a single port starting from `40000`.
- This setup simplifies port management because you only need to open ports for the number of `Workers` you have.

---

### Install dependencies and start the server

```bash
# Install dependencies (first run may take a few minutes)
npm ci

# Start the server
npm start
```

Verify the installation: [http://YOUR.DOMAIN.NAME:3010](http://YOUR.DOMAIN.NAME:3010)

---

## Using [PM2](https://pm2.keymetrics.io) (Process Manager)

![pm2](../images/pm2.png)

```bash
# Install PM2
npm install -g pm2

# Start the server
pm2 start app/src/Server.js --name mirotalksfu

# Save the process list
pm2 save

# Enable auto-start on boot
pm2 startup
```

---

## Using Docker

![docker](../images/docker.png)

```bash
# Install Docker and Docker Compose
sudo apt install -y docker.io
sudo apt install -y docker-compose

# Clone the repository
git clone https://github.com/miroslavpejic85/mirotalksfu.git

# Navigate to the project directory
cd mirotalksfu

# Copy and customize the config template
cp app/src/config.template.js app/src/config.js

# Copy and customize the environment template (set JWT_SECRET and API_KEY_SECRET, see the table above)
cp .env.template .env

# Copy and customize the Docker Compose template
cp docker-compose.template.yml docker-compose.yml
```

Example of `docker-compose.yml`:

```yaml 
services:
    mirotalksfu:
        image: mirotalk/sfu:latest
        container_name: mirotalksfu
        hostname: mirotalksfu
        user: '1000:1000'
        restart: unless-stopped
        # Forward signals and reap child processes (e.g. ffmpeg)
        init: true
        # Allow the graceful shutdown (notify clients, close rooms/workers) to finish before SIGKILL
        stop_grace_period: 35s
        # Linux: expose all ports directly
        network_mode: 'host'
        # Docker Desktop (Mac/Windows) or custom Docker networks:
        # remove network_mode above and use this instead
        # ports:
        #     - '3010:3010/tcp'
        #     - '40000-40100:40000-40100/tcp'
        #     - '40000-40100:40000-40100/udp'
        volumes:
            - ./.env:/src/.env:ro
            - ./app/:/src/app/:ro
            - ./public/:/src/public/:ro
```

The published port range must match `SFU_MIN_PORT` / `SFU_MAX_PORT` in `.env`.

```bash
# Pull the official Docker image
docker-compose pull

# Create and start containers (add -d to run in background)
docker-compose up
```

Verify the installation: [http://YOUR.DOMAIN.NAME:3010](http://YOUR.DOMAIN.NAME:3010)

!!! warning "Media ports must be reachable (one-way or missing video)"

    Media (audio/video) does **not** pass through Nginx, Traefik, or Cloudflare. They only carry signaling to port `3010`. Clients connect **directly** to `SFU_ANNOUNCED_IP` on ports `SFU_MIN_PORT`-`SFU_MAX_PORT` (TCP + UDP).

    - Set `SFU_ANNOUNCED_IP` to the server **public IPv4**, never a Docker or LAN address (`172.x.x.x`, `192.168.x.x`).
    - Open `40000-40100` TCP + UDP in the host firewall, cloud security group, and router.
    - Use `network_mode: 'host'` (Linux only) **or** the `ports:` mapping from the compose example above.

    Still seeing one side or no video? See the [FAQ troubleshooting](../faq/index.md#troubleshooting).

### Docker behind a reverse proxy (Nginx Proxy Manager, Traefik, Caddy...)

Terminate SSL at the reverse proxy and forward to MiroTalk over plain HTTP, so you don't need to mount certificates in the container:

- **Forward to** `http://<docker-host-ip>:3010` (scheme `http`, not `https`).
- Enable **WebSockets Support** (Nginx Proxy Manager) or the equivalent, because signaling needs it.
- Set in `.env`:

```bash
SFU_ANNOUNCED_IP=Your-Server-Public-IPv4
SERVER_HOST_URL=https://your.domain.name
TRUST_PROXY=1
```

- `TRUST_PROXY` is the **number of proxies** in front of MiroTalk: `1` for a single reverse proxy, `2` for Cloudflare + Nginx. `true` is the same as `1`, but avoid it on older versions: clients could forge their IP. Make sure all requests pass through the configured proxy chain and block direct access to the app port.
- Forward the original protocol in `X-Forwarded-Proto` so HTTPS host-session cookies are marked `Secure`.
- Keep the media ports (`40000-40100` TCP + UDP) open and **not** proxied.
- A TURN server is **not** required for SFU to work. It is only recommended for clients behind restrictive firewalls, see [STUN & TURN](../coturn/stun-turn.md).

!!! tip "Kubernetes"

    To run on several bare-metal / VDS servers with k3s and cluster mode, see [MiroTalk SFU on Kubernetes (k3s)](kubernetes.md).

---

## Configuring Nginx & Certbot

![nginx](../images/nginx.png)

To use MiroTalk SFU without the port number and with encrypted communications (required for WebRTC to work correctly), install [Nginx](https://www.nginx.com) and [Certbot](https://certbot.eff.org):

```bash
# Install Nginx
sudo apt-get install -y nginx

# Install Certbot (SSL certificates)
sudo apt install -y snapd
sudo snap install core; sudo snap refresh core
sudo snap install --classic certbot
sudo ln -s /snap/bin/certbot /usr/bin/certbot

# Configure Nginx
sudo vim /etc/nginx/sites-enabled/default
```

Add the following:

```bash
# HTTP — redirect all traffic to HTTPS
server {
    listen 80;
    listen [::]:80;
    server_name YOUR.DOMAIN.NAME;

    return 301 https://$host$request_uri;
}
```

```bash
# Test Nginx configuration
sudo nginx -t

# Enable HTTPS with Certbot (follow the prompts)
sudo certbot certonly --nginx

# Add Let's Encrypt configuration to Nginx
sudo vim /etc/nginx/sites-enabled/default
```

Add the following:

```bash
# MiroTalk SFU - HTTPS — proxy all requests to the Node app
server {
    # Enable HTTP/2
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name YOUR.DOMAIN.NAME;

    # Use the Let’s Encrypt certificates
    ssl_certificate /etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem;

    location / {
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Host $host;
        proxy_pass http://localhost:3010/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";

        # Optional: increase buffers to accommodate large headers/cookies.
        # May be required with some OIDC / SSO providers (e.g. Azure AD/Entra,
        # Keycloak with many group claims) whose tokens exceed nginx defaults.
        proxy_buffer_size       128k;
        proxy_buffers         8 256k;
        proxy_busy_buffers_size 512k;
    }
}
```

```bash
# Test Nginx configuration again
sudo nginx -t

# Restart Nginx
service nginx restart
service nginx status

# Set up auto-renewal for SSL certificates
sudo certbot renew --dry-run --cert-name YOUR.DOMAIN.NAME

# Show certificates
sudo certbot certificates
```

Set the number of trusted proxies in `.env`, then restart MiroTalk. This resolves client IPs for the IP allow-list and rate limits, and lets the app recognize HTTPS for secure host-session cookies:

```bash
TRUST_PROXY=1
```

`1` is for this Nginx only; use `2` with Cloudflare in front of it. Ensure all requests pass through the configured number of trusted proxies, and block direct access to the app port. A higher count than the actual proxy chain can allow clients to spoof their IP.

Verify your MiroTalk SFU instance: [https://YOUR.DOMAIN.NAME](https://YOUR.DOMAIN.NAME)

---

## Apache Virtual Host (Alternative to Nginx)

![apache](../images/apache.png)

If you prefer `Apache`, configure it with the equivalent settings provided in this guide.

```bash
# Install Apache with Certbot
apt install python3-certbot-apache -y

# Set up SSL
certbot --apache --non-interactive --agree-tos -d YOUR.DOMAIN.NAME -m your.email.address

# Edit the Apache site configuration
sudo vim /etc/apache2/sites-enabled/YOUR.DOMAIN.NAME.conf
```

Add the following:

```bash
# HTTP — redirect all traffic to HTTPS
<VirtualHost *:80>
    ServerName YOUR.DOMAIN.NAME
    Redirect permanent / https://YOUR.DOMAIN.NAME/
</VirtualHost>

# MiroTalk SFU - HTTPS — proxy all requests to the Node app
<VirtualHost *:443>
    ServerName YOUR.DOMAIN.NAME

    # SSL Configuration
    SSLEngine on
    SSLCertificateFile /etc/letsencrypt/live/YOUR.DOMAIN.NAME/fullchain.pem
    SSLCertificateKeyFile /etc/letsencrypt/live/YOUR.DOMAIN.NAME/privkey.pem
    Include /etc/letsencrypt/options-ssl-apache.conf

    # Enable HTTP/2 support
    Protocols h2 http/1.1

    ProxyPreserveHost On
    RequestHeader set X-Forwarded-Proto "https"

    # WebSocket proxy support for Socket.IO (must come before ProxyPass)
    RewriteEngine On
    RewriteCond %{HTTP:Upgrade} websocket [NC]
    RewriteCond %{HTTP:Connection} upgrade [NC]
    RewriteRule ^/?(.*) "ws://localhost:3010/$1" [P,L]

    # Proxy all other requests to the Node.js app
    ProxyPass        / http://localhost:3010/
    ProxyPassReverse / http://localhost:3010/
</VirtualHost>
```

```bash
# Enable the required modules
sudo a2enmod proxy          # core proxy engine
sudo a2enmod proxy_http     # proxy HTTP requests to the Node.js app
sudo a2enmod proxy_wstunnel # WebSocket tunneling for Socket.IO
sudo a2enmod rewrite        # for the RewriteCond / RewriteRule WebSocket rules
sudo a2enmod headers        # for the RequestHeader line
sudo a2enmod ssl            # for SSLEngine
sudo a2enmod http2          # for "Protocols h2 http/1.1"

# Check configuration
sudo apache2ctl configtest

# Restart apache
sudo systemctl restart apache2
```

---

## Updating Your Instance

To keep your MiroTalk SFU instance up to date, create an update script:

```bash
cd
# Create a file sfuUpdate.sh
vim sfuUpdate.sh
```

---

For `PM2`:

```bash
#!/bin/bash

cd mirotalksfu
git pull
sudo npm ci
pm2 restart app/src/Server.js
```

---

For `Docker`:

```bash
#!/bin/bash

cd mirotalksfu
git pull
docker-compose down
docker-compose pull
docker image prune -f
docker-compose up -d
```

---

Make the script executable

```bash
chmod +x sfuUpdate.sh
```

To update your MiroTalk SFU instance to the latest version, run the script:

```bash
./sfuUpdate.sh
```

---

## Changelogs

Stay informed about project updates by following the commits of the MiroTalk SFU project [here](https://github.com/miroslavpejic85/mirotalksfu/commits/main)

---
