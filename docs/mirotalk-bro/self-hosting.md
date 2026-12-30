# MiroTalk BRO - Self hosting

![mirotalk-bro](../images/mirotalk/bro.png)

## Description

MiroTalk BRO is a one-to-many WebRTC broadcast platform for live audio and video streaming, ideal for webinars, live events, or educational sessions with minimal delay.

It supports two broadcasting modes:

- **P2P** (default) — Direct peer-to-peer WebRTC connections, best suited for small audiences.
- **SFU** — Media routed through a [mediasoup](https://mediasoup.org) server, better for many viewers (100+ users).

**Live demo**: [https://bro.mirotalk.com](https://bro.mirotalk.com)

## Requirements

!!! tip "Recommended server: Netcup Root Server"
    For the best price-to-performance, we recommend a **[Netcup Root Server](https://www.netcup.com/en/?ref=309627)**: dedicated CPU cores, plenty of RAM, and fast storage at a great price, ideal for running MiroTalk in production.

- Server Selection:
    - ⭐ **[Netcup](https://www.netcup.com/en/?ref=309627)** (Root Server) **Recommended**
    - [Hetzner](https://www.hetzner.com/cloud)
    - [Hostinger](https://hostinger.com/?REFERRALCODE=MIROTALK)
- OS: Ubuntu 22.04 LTS.
- [Node.js](https://nodejs.org/en/) (LTS) and npm
- Domain or Subdomain Name (e.g., `YOUR.DOMAIN.NAME`) with a DNS A record pointing to your server's IPv4 address.
- It is recommended to use a [TURN Server](../coturn/stun-turn.md). Installation documentation is available [here](../coturn/installation.md).

---

## Automated Setup

!!! tip "Quick Automated Installation"

    You can automate the entire setup (Node.js, Nginx, SSL, Docker) using our installation scripts on a clean Ubuntu server. Check out the [MiroTalk BRO Setup Script](https://docs.mirotalk.com/scripts/about/#mirotalk-bro) for details.

---

## Installation

![nodejs](../images/nodejs.png)

Install `NodeJS` and `npm` using [Node Version Manager](../utility/nvm.md)

---

## Quick start

```bash
# Clone the repository
git clone https://github.com/miroslavpejic85/mirotalkbro.git

# Navigate to the project directory
cd mirotalkbro

# Copy and customize the environment template
cp .env.template .env

# Copy and customize the UI configuration template
cp public/js/config.template.js public/js/config.js

# Install dependencies
npm ci

# Start the server
npm start
```

Verify the installation: [http://YOUR.DOMAIN.NAME:3016](http://YOUR.DOMAIN.NAME:3016)

!!! note

    - Set your own `API_KEY_SECRET` in `.env` (`openssl rand -hex 32`) if you use the [REST API](api.md#api-key), every request is refused without it.
    - Edit `.env` for server settings and `public/js/config.js` to customize the UI (buttons, options, simulcast, SFU tuning).
    - `public/js/config.js` is git-ignored, so your changes are preserved on `git pull`. If it is missing, `public/js/config.template.js` is served instead.

---

## SFU Mode (mediasoup)

![mirotalk-bro-sfu](../images/mediasoup.png)

To enable SFU broadcasting, add the following to your `.env` file:

```bash
# Broadcasting mode: 'p2p' (default) or 'sfu'
BROADCASTING=sfu

# Mediasoup SFU Configuration
MEDIASOUP_NUM_WORKERS=            # Number of workers (default: number of CPU cores)
MEDIASOUP_RTC_MIN_PORT=20000      # Minimum RTC port for media
MEDIASOUP_RTC_MAX_PORT=20099      # Maximum RTC port for media
MEDIASOUP_LOG_LEVEL=error         # debug, warn, error, none

# Network settings (important for Docker/NAT deployments)
MEDIASOUP_LISTEN_IP=0.0.0.0       # IP to bind to (use 0.0.0.0 for all interfaces)
MEDIASOUP_ANNOUNCED_IP=           # Public IP to announce (required behind NAT/Docker)
```

!!! note

    - Set `MEDIASOUP_ANNOUNCED_IP` to your server's public IP when running behind NAT or Docker.
    - The RTC port range (`20000-20099`) must be open for both **UDP** and **TCP** in your firewall.

---

## Using [PM2](https://pm2.keymetrics.io) (Process Manager)

![pm2](../images/pm2.png)

```bash
# Install PM2
npm install -g pm2

# Start the server
pm2 start app/server.js --name mirotalkbro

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
git clone https://github.com/miroslavpejic85/mirotalkbro.git

# Navigate to the project directory
cd mirotalkbro

# Copy and customize the environment template
cp .env.template .env

# Copy and customize the Docker Compose template
cp docker-compose.template.yml docker-compose.yml

# Copy and customize the UI configuration template
cp public/js/config.template.js public/js/config.js
```

Example of `docker-compose.yml`:

```yaml 
services:
    mirotalkbro:
        image: mirotalk/bro:latest
        container_name: mirotalkbro
        hostname: mirotalkbro
        user: '1000:1000'
        restart: unless-stopped
        ports:
            - '${PORT}:${PORT}'
            - '${MEDIASOUP_RTC_MIN_PORT}-${MEDIASOUP_RTC_MAX_PORT}:${MEDIASOUP_RTC_MIN_PORT}-${MEDIASOUP_RTC_MAX_PORT}/udp'
            - '${MEDIASOUP_RTC_MIN_PORT}-${MEDIASOUP_RTC_MAX_PORT}:${MEDIASOUP_RTC_MIN_PORT}-${MEDIASOUP_RTC_MAX_PORT}/tcp'
        volumes:
            - .env:/src/.env:ro
            - ./public/js/config.js:/src/public/js/config.js:ro
            # Optional volumes for real-time updates:
            # - ./app/:/src/app/:ro
            # - ./public/:/src/public/:ro
```

!!! note

    - The mediasoup RTC port range is only needed when using SFU mode (`BROADCASTING=sfu`).
    - Make sure `public/js/config.js` exists before running `docker-compose up`, otherwise Docker will create an empty directory in its place.
    - Edit `.env`, `docker-compose.yml` and `public/js/config.js` to customize your setup.

```bash
# Pull the official Docker image
docker-compose pull

# Create and start containers (add -d to run in background)
docker-compose up
```

Verify the installation: [http://YOUR.DOMAIN.NAME:3016](http://YOUR.DOMAIN.NAME:3016)

---

## Configuring Nginx & Certbot

![nginx](../images/nginx.png)

To use MiroTalk BRO without the port number and with encrypted communications (required for WebRTC to work correctly), install [Nginx](https://www.nginx.com) and [Certbot](https://certbot.eff.org):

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
# MiroTalk BRO - HTTPS — proxy all requests to the Node app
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
        proxy_set_header Host $host;
        proxy_pass http://localhost:3016/;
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

Verify your MiroTalk BRO instance: [https://YOUR.DOMAIN.NAME](https://YOUR.DOMAIN.NAME)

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

# MiroTalk BRO - HTTPS — proxy all requests to the Node app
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
    RewriteRule ^/?(.*) "ws://localhost:3016/$1" [P,L]

    # Proxy all other requests to the Node.js app
    ProxyPass        / http://localhost:3016/
    ProxyPassReverse / http://localhost:3016/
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

To keep your MiroTalk BRO instance up to date, create an update script:

```bash
cd
# Create an update script
vim broUpdate.sh
```

---

For `PM2`:

```bash
#!/bin/bash

cd mirotalkbro
git pull
[ -f public/js/config.js ] || cp public/js/config.template.js public/js/config.js
sudo npm ci
pm2 restart app/server.js
```

---

For `Docker`:

```bash
#!/bin/bash

cd mirotalkbro
git pull
[ -f public/js/config.js ] || cp public/js/config.template.js public/js/config.js
docker-compose down
docker-compose pull
docker image prune -f
docker-compose up -d
```

---

Make the script executable:

```bash
chmod +x broUpdate.sh
```

To update your MiroTalk BRO instance to the latest version, run the script:

```bash
./broUpdate.sh
```

---

### Set your own API key

The [REST API](api.md#api-key) no longer accepts the default `API_KEY_SECRET`. If your `.env` still has `API_KEY_SECRET=mirotalkbro_default_secret` (or it is empty) and you use the API, set your own key (`openssl rand -hex 32`), restart MiroTalk BRO, and use the same key in every app or script that calls the API. Everything else keeps working without it.

---

## Changelogs

Stay informed about project updates by following the commits of the MiroTalk BRO project [here](https://github.com/miroslavpejic85/mirotalkbro/commits/main)

---
