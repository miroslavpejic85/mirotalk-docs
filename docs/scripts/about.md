# **MiroTalk Setup Guide**

![setup](../images/self-hosting.png)

## **Requirements**

*  A clean server running **Ubuntu 22.04 or 24.04 LTS**
*  **Root access** to the Server
*  A **domain or subdomain** pointing to your server’s public IPv4

---

## Note

When **prompted**, simply **enter your domain or subdomain**. Then wait for the installation to complete.

---

## **MiroTalk SFU**

```bash
# Install MiroTalk SFU
wget -qO sfu-install.sh https://docs.mirotalk.com/scripts/sfu/sfu-install.sh \
  && chmod +x sfu-install.sh \
  && ./sfu-install.sh
```
```bash
# Uninstall MiroTalk SFU
wget -qO sfu-uninstall.sh https://docs.mirotalk.com/scripts/sfu/sfu-uninstall.sh \
  && chmod +x sfu-uninstall.sh \
  && ./sfu-uninstall.sh
```
```bash
# Update MiroTalk SFU
wget -qO sfu-update.sh https://docs.mirotalk.com/scripts/sfu/sfu-update.sh \
  && chmod +x sfu-update.sh \
  && ./sfu-update.sh
```

---

## **MiroTalk LK**

```bash
# Install MiroTalk LK
wget -qO lk-install.sh https://docs.mirotalk.com/scripts/lk/lk-install.sh \
  && chmod +x lk-install.sh \
  && ./lk-install.sh
```
```bash
# Uninstall MiroTalk LK
wget -qO lk-uninstall.sh https://docs.mirotalk.com/scripts/lk/lk-uninstall.sh \
  && chmod +x lk-uninstall.sh \
  && ./lk-uninstall.sh
```
```bash
# Update MiroTalk LK
wget -qO lk-update.sh https://docs.mirotalk.com/scripts/lk/lk-update.sh \
  && chmod +x lk-update.sh \
  && ./lk-update.sh
```

See the [MiroTalk LK self-hosting guide](../mirotalk-lk/self-hosting.md) for ports, options, and troubleshooting.

---

## **MiroTalk P2P**

```bash
# Install MiroTalk P2P
wget -qO p2p-install.sh https://docs.mirotalk.com/scripts/p2p/p2p-install.sh \
  && chmod +x p2p-install.sh \
  && ./p2p-install.sh
```
```bash
# Uninstall MiroTalk P2P
wget -qO p2p-uninstall.sh https://docs.mirotalk.com/scripts/p2p/p2p-uninstall.sh \
  && chmod +x p2p-uninstall.sh \
  && ./p2p-uninstall.sh
```
```bash
# Update MiroTalk P2P
wget -qO p2p-update.sh https://docs.mirotalk.com/scripts/p2p/p2p-update.sh \
  && chmod +x p2p-update.sh \
  && ./p2p-update.sh
```

---

## **MiroTalk C2C**

```bash
# Install MiroTalk C2C
wget -qO c2c-install.sh https://docs.mirotalk.com/scripts/c2c/c2c-install.sh \
  && chmod +x c2c-install.sh \
  && ./c2c-install.sh
```
```bash
# Uninstall MiroTalk C2C
wget -qO c2c-uninstall.sh https://docs.mirotalk.com/scripts/c2c/c2c-uninstall.sh \
  && chmod +x c2c-uninstall.sh \
  && ./c2c-uninstall.sh
```
```bash
# Update MiroTalk C2C
wget -qO c2c-update.sh https://docs.mirotalk.com/scripts/c2c/c2c-update.sh \
  && chmod +x c2c-update.sh \
  && ./c2c-update.sh
```

---

## **MiroTalk RND**

```bash
# Install MiroTalk RND
wget -qO rnd-install.sh https://docs.mirotalk.com/scripts/rnd/rnd-install.sh \
  && chmod +x rnd-install.sh \
  && ./rnd-install.sh
```
```bash
# Uninstall MiroTalk RND
wget -qO rnd-uninstall.sh https://docs.mirotalk.com/scripts/rnd/rnd-uninstall.sh \
  && chmod +x rnd-uninstall.sh \
  && ./rnd-uninstall.sh
```
```bash
# Update MiroTalk RND
wget -qO rnd-update.sh https://docs.mirotalk.com/scripts/rnd/rnd-update.sh \
  && chmod +x rnd-update.sh \
  && ./rnd-update.sh
```

---

## **MiroTalk BRO**

```bash
# Install MiroTalk BRO
wget -qO bro-install.sh https://docs.mirotalk.com/scripts/bro/bro-install.sh \
  && chmod +x bro-install.sh \
  && ./bro-install.sh
```
```bash
# Uninstall MiroTalk BRO
wget -qO bro-uninstall.sh https://docs.mirotalk.com/scripts/bro/bro-uninstall.sh \
  && chmod +x bro-uninstall.sh \
  && ./bro-uninstall.sh
```
```bash
# Update MiroTalk BRO
wget -qO bro-update.sh https://docs.mirotalk.com/scripts/bro/bro-update.sh \
  && chmod +x bro-update.sh \
  && ./bro-update.sh
```

---

## **MiroTalk WEB**

```bash
# Install MiroTalk WEB
wget -qO web-install.sh https://docs.mirotalk.com/scripts/web/web-install.sh \
  && chmod +x web-install.sh \
  && ./web-install.sh
```
```bash
# Uninstall MiroTalk WEB
wget -qO web-uninstall.sh https://docs.mirotalk.com/scripts/web/web-uninstall.sh \
  && chmod +x web-uninstall.sh \
  && ./web-uninstall.sh
```
```bash
# Update MiroTalk WEB
wget -qO web-update.sh https://docs.mirotalk.com/scripts/web/web-update.sh \
  && chmod +x web-update.sh \
  && ./web-update.sh
```

---

## **MiroTalk CME**

```bash
# Install MiroTalk CME
wget -qO cme-install.sh https://docs.mirotalk.com/scripts/cme/cme-install.sh \
  && chmod +x cme-install.sh \
  && ./cme-install.sh
```
```bash
# Uninstall MiroTalk CME
wget -qO cme-uninstall.sh https://docs.mirotalk.com/scripts/cme/cme-uninstall.sh \
  && chmod +x cme-uninstall.sh \
  && ./cme-uninstall.sh
```
```bash
# Update MiroTalk CME
wget -qO cme-update.sh https://docs.mirotalk.com/scripts/cme/cme-update.sh \
  && chmod +x cme-update.sh \
  && ./cme-update.sh
```

---

## **Coturn**

```bash
# Install Coturn
wget -qO coturn-install.sh https://docs.mirotalk.com/scripts/coturn/coturn-install.sh \
  && chmod +x coturn-install.sh \
  && ./coturn-install.sh
```
```bash
# Uninstall Coturn
wget -qO coturn-uninstall.sh https://docs.mirotalk.com/scripts/coturn/coturn-uninstall.sh \
  && chmod +x coturn-uninstall.sh \
  && ./coturn-uninstall.sh
```
```bash
# Update Coturn
wget -qO coturn-update.sh https://docs.mirotalk.com/scripts/coturn/coturn-update.sh \
  && chmod +x coturn-update.sh \
  && ./coturn-update.sh
```

---

## **Whisper**

```bash
# Install MiroTalk Whisper
wget -qO whisper-install.sh https://docs.mirotalk.com/scripts/whisper/whisper-install.sh \
  && chmod +x whisper-install.sh \
  && ./whisper-install.sh
```
```bash
# Uninstall MiroTalk Whisper
wget -qO whisper-uninstall.sh https://docs.mirotalk.com/scripts/whisper/whisper-uninstall.sh \
  && chmod +x whisper-uninstall.sh \
  && ./whisper-uninstall.sh
```
```bash
# Update MiroTalk Whisper
wget -qO whisper-update.sh https://docs.mirotalk.com/scripts/whisper/whisper-update.sh \
  && chmod +x whisper-update.sh \
  && ./whisper-update.sh
```

---

## **RustDesk**

Self-hosted RustDesk server (`hbbs` + `hbbr`) for [MiroTalk SFU remote control](../mirotalk-sfu/rustdesk.md). No domain is required, the server public IP is detected automatically.

```bash
# Install RustDesk
wget -qO rustdesk-install.sh https://docs.mirotalk.com/scripts/rustdesk/rustdesk-install.sh \
  && chmod +x rustdesk-install.sh \
  && ./rustdesk-install.sh
```
```bash
# Uninstall RustDesk
wget -qO rustdesk-uninstall.sh https://docs.mirotalk.com/scripts/rustdesk/rustdesk-uninstall.sh \
  && chmod +x rustdesk-uninstall.sh \
  && ./rustdesk-uninstall.sh
```
```bash
# Update RustDesk
wget -qO rustdesk-update.sh https://docs.mirotalk.com/scripts/rustdesk/rustdesk-update.sh \
  && chmod +x rustdesk-update.sh \
  && ./rustdesk-update.sh
```
