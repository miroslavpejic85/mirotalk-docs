# MiroTalk WEB - Self hosting

![mirotalk-web](../images/mirotalk/web.png)

## Description

MiroTalk WEB is a browser-based room scheduler for organizing and managing team meetings. Streamlines internal communication and collaboration for organizations.

**Live demo**: [https://webrtc.mirotalk.com](https://webrtc.mirotalk.com)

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

---

## Automated Setup

!!! tip "Quick Automated Installation"

    You can automate the entire setup (Node.js, Nginx, SSL, Docker) using our installation scripts on a clean Ubuntu server. Check out the [MiroTalk WEB Setup Script](https://docs.mirotalk.com/scripts/about/#mirotalk-web) for details.

---

## Installation

![nodejs](../images/nodejs.png)

Install `NodeJS` and `npm` using [Node Version Manager](../utility/nvm.md)

---

## Quick start

```bash
# Clone the repository
git clone https://github.com/miroslavpejic85/mirotalkwebrtc.git

# Navigate to the project directory
cd mirotalkwebrtc

# Create .env with random secrets, then set SERVER_URL, ADMIN_EMAIL and ADMIN_USERNAME in it
sh scripts/create-env.sh

# Copy and customize the config template
cp backend/config.template.js backend/config.js
```

!!! note "Admin account"

    Sign up with exactly the `ADMIN_EMAIL`, `ADMIN_USERNAME` and `ADMIN_PASSWORD` from your `.env` to get the admin account. MiroTalk WEB refuses to start while `JWT_KEY`, `API_SECRET_KEY` or `ADMIN_PASSWORD` is empty or still the public default from `.env.template`.

---

### Config.js

Customize the `backend/config.js` according to your needs:

```javascript
"use-strict";

module.exports = {
  //...
  MiroTalk: {
    P2P: {
        Visible: true,
        Home: "https://P2P-DOMAIN-NAME",
        Room: "https://P2P-DOMAIN-NAME/newcall",
        Join: "https://P2P-DOMAIN-NAME/join/",
        //...
    },
    SFU: {
        Visible: true,
        Home: "https://SFU-DOMAIN-NAME",
        Room: "https://SFU-DOMAIN-NAME/newroom",
        Join: "https://SFU-DOMAIN-NAME/join/",
        //...
    },
    C2C: {
        Visible: true,
        Home: "https://C2C-DOMAIN-NAME",
        Room: "https://C2C-DOMAIN-NAME/?room=",
        //...
    },
    BRO: {
        Visible: true,
        Home: "https://BRO-DOMAIN-NAME",
        Broadcast: "https://BRO-DOMAIN-NAME/broadcast?id=",
        Viewer: "https://BRO-DOMAIN-NAME/viewer?id=",
        //...
    },        
    CME: {
        Visible: true,
        Label: 'MiroTalk CME',
        Home: 'https://CME-DOMAIN-NAME',
        Room: 'https://CME-DOMAIN-NAME/?room=',
        //...
    },
    RND: {
        Visible: true,
        Label: 'MiroTalk RND',
        Home: 'https://RND-DOMAIN-NAME',
        //...
    },
  },
  //...
};
```

---

**Here's a breakdown of the structure:**

- `Visible`: Display on MiroTalk WEB dashboard (boolean).
- `Home`: Homepage URL.
- `Room`: URL for creating a new call/room.
- `Join`: URL for joining an existing call/room.
- `Broadcast`: URL for broadcasting.
- `Viewer`: URL for viewing a broadcast.

---

To use this configuration file, you would replace the placeholder values like `'https://P2P-DOMAIN-NAME'` with the actual domain or subdomain names where your MiroTalk instances are hosted. This ensures that the application correctly generates the URLs for different MiroTalk functionalities.

For example, if your P2P instance is hosted at `https://mirotalk-p2p.example.com`, you would replace `'https://P2P-DOMAIN-NAME'` with `'https://mirotalk-p2p.example.com'` in the `config.js` file. Repeat this process for each component and its corresponding URLs.

---

### MongoDb

![mongo-db](../images/mongodb.png)

#### Local MongoDB Deployment

Install `Docker` and `Docker Compose`:

```bash
# Install Docker
sudo apt install -y docker.io

# Install Docker Compose
sudo apt install -y docker-compose
```

To run MongoDB locally with [Docker Compose](https://docs.docker.com/compose/install/):

Start the MongoDB container:

```bash
npm run mongo:up
```

Stop the MongoDB container:

```bash
npm run mongo:down
```

<details>
<summary>Cloud MongoDB Deployment (Optional)</summary>

<br />

For cloud MongoDB deployments, such as with <a href="https://www.mongodb.com/" target="_blank">MongoDB Atlas</a>, make sure to update the credentials in the `.env` file accordingly.

```bash
# MongoDB Configuration (See: https://www.mongodb.com/)
MONGO_URL=mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOST}:${MONGO_PORT}
MONGO_DATABASE=mirotalk
```

</details>

<details>
<summary>User Email Verification (Optional)</summary>

<br />

<img src="/images/email.png" alt="Email configuration fields" />

<br /><br />

By default, email verification is disabled. To enable it, set <strong>EMAIL_VERIFICATION</strong> to <strong>true</strong> in the <strong>.env</strong> file, and ensure the email settings are properly configured.

```bash
# Email Configuration (See: https://support.google.com/mail/answer/185833?hl=en)
EMAIL_VERIFICATION=true
EMAIL_HOST=yourEmailHost
EMAIL_PORT=yourEmailPort
EMAIL_USERNAME=yourEmailUsername
EMAIL_PASSWORD=yourEmailPassword
EMAIL_FROM=yourEmailFrom
```

</details>

!!! note "SaaS Mode (Stripe)"

    MiroTalk WEB can run as a paid SaaS platform with subscription checks powered by Stripe. To enable and configure this option, see the [SaaS Mode (Stripe)](stripe.md) guide.

### Install dependencies and start the server

```bash
# Install dependencies
npm ci

# Start the server
npm start
```

Verify the installation: [http://YOUR.DOMAIN.NAME:9000](http://YOUR.DOMAIN.NAME:9000)

---

## Using PM2 (Process Manager)

![pm2](../images/pm2.png)

Install [PM2](https://pm2.keymetrics.io):

```bash
# Install PM2
npm install -g pm2

# Start the server
pm2 start backend/server.js --name mirotalkweb

# Save the process list
pm2 save

# Enable auto-start on boot
pm2 startup
```

---

## Using Docker

![docker](../images/docker.png)

Install `Docker` and `Docker Compose`:

```bash
# Install Docker and Docker Compose
sudo apt install -y docker.io
sudo apt install -y docker-compose

# Clone the repository
git clone https://github.com/miroslavpejic85/mirotalkwebrtc.git

# Navigate to the project directory
cd mirotalkwebrtc

# Create .env with random secrets, then set SERVER_URL, ADMIN_EMAIL and ADMIN_USERNAME in it
sh scripts/create-env.sh

# Copy and customize the config template
cp backend/config.template.js backend/config.js

# Copy and customize the Docker Compose template
cp docker-compose.template.yml docker-compose.yml

# Pull the official Docker image
docker pull mirotalk/webrtc:latest

# Create and start containers (add -d to run in background)
docker-compose up
```

Verify the installation: [https://YOUR.DOMAIN.NAME:9000](https://YOUR.DOMAIN.NAME:9000)

---

## Configuring Nginx & Certbot

![nginx](../images/nginx.png)

To use MiroTalk WEB without the port number and with encrypted communications (required for proper functionality), install [Nginx](https://www.nginx.com) and [Certbot](https://certbot.eff.org):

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
# MiroTalk WebRTC admin - HTTPS — proxy all requests to the Node app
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
        proxy_pass http://localhost:9000/;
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

Verify your MiroTalk WEB instance: [https://YOUR.DOMAIN.NAME](https://YOUR.DOMAIN.NAME)

---

## Apache Virtual Host (Alternative to Nginx)

![apache](../images/apache.png)

If you prefer `Apache`, configure it with the equivalent settings provided in this guide.

```bash
# Install apache with certbot
apt install python3-certbot-apache -y

# Setting up ssl
certbot --apache --non-interactive --agree-tos -d YOUR.DOMAIN.NAME -m your.email.address

# Edit the apache sites
sudo vim /etc/apache2/sites-enabled/YOUR.DOMAIN.NAME.conf
```

Add the following:

```bash
# HTTP — redirect all traffic to HTTPS
<VirtualHost *:80>
    ServerName YOUR.DOMAIN.NAME
    Redirect permanent / https://YOUR.DOMAIN.NAME/
</VirtualHost>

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
    RewriteRule ^/?(.*) "ws://localhost:9000/$1" [P,L]

    # Proxy all other requests to the Node.js app
    ProxyPass        / http://localhost:9000/
    ProxyPassReverse / http://localhost:9000/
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

To keep your MiroTalk WEB instance up to date, create an update script:

```bash
cd
# Create a file webUpdate.sh
vim webUpdate.sh
```

---

For `PM2`:

```bash
#!/bin/bash

cd mirotalkwebrtc
git pull
sudo npm ci
pm2 restart backend/server.js
```

---

For `Docker`:

```bash
#!/bin/bash

cd mirotalkwebrtc
git pull
docker-compose down
docker-compose pull
docker image prune -f
docker-compose up -d
```

---

Make the script executable

```bash
chmod +x webUpdate.sh
```

To update your MiroTalk WEB instance to the latest version, run the script:

```bash
./webUpdate.sh
```

---

### SFU tokens and API keys

MiroTalk apps refuse their old default API keys. To let MiroTalk WEB create SFU tokens, use the same private key on both sides and restart both apps:

| App | `.env` setting |
| --- | --- |
| MiroTalk SFU | `API_KEY_SECRET=your_generated_key` and `API_ALLOW_TOKEN=true` |
| MiroTalk WEB | `MIROTALK_SFU_API_KEY_SECRET=your_generated_key` |

Generate the key with `openssl rand -hex 32`. See [Set your API key](../mirotalk-sfu/api.md#api-key).

---

## Changelogs

Stay informed about project updates by following the commits of the MiroTalk WEB project [here](https://github.com/miroslavpejic85/mirotalkwebrtc/commits/master)

---
