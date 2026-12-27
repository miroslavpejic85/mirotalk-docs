---
title: MiroTalk Admin - Infrastructure Management
description: Operate self-hosted MiroTalk services with centralized configuration, updates, process monitoring, and SSH, Docker, or PM2 management.
---

# MiroTalk Admin

A self-hosted control plane for operators who manage MiroTalk services. Admin centralizes configuration, updates, credentials, and process oversight; it is not a meeting or media service.

[Open the quick start](quick-start.md){ .md-button .md-button--primary }
[Self-host MiroTalk Admin](self-hosting.md){ .md-button }
[View product page](../sites/admin.html){ .md-button }

![MiroTalk Admin infrastructure-management dashboard](../images/mirotalk/admin.png){ .product-shot }

## What Admin manages

- MiroTalk service configuration and environment settings
- Application updates and process lifecycle operations
- [Feature policy](#feature-policy) of MiroTalk SFU and P2P: what guests can use in every room
- Multiple deployed instances from one dashboard
- User and credential administration
- Operational status and process monitoring

## Choose an operating mode

| Mode | Use it when | Privileged boundary |
| --- | --- | --- |
| SSH | Services run on remote hosts | Admin receives credentials and remote shell access |
| Docker | Services run as containers | Admin requires access to the Docker daemon |
| PM2 | Node.js services use PM2 | Admin controls application processes and configuration |

Choose the least-privileged mode that supports your deployment. Restrict dashboard access and protect all credentials used to manage infrastructure.

## Feature Policy

Open **Feature Policy** to choose who can use each feature in every room of the selected project, without editing files:

| Choice | Meaning |
| --- | --- |
| Host decides | The presenters choose in each room (default) |
| Always on for guests | Guests can always use it, hosts can't change it |
| Presenters only | Guests can't use it, hosts can't change it |
| Off for everyone | Nobody can use it, presenters included |

Saving changes only the `POLICY_*` lines of the project `.env`, then Admin offers to restart the instance, which is needed to apply them. **Unlock all** gives every choice back to the hosts.

The page needs a version of [MiroTalk SFU](../mirotalk-sfu/guest-permissions.md) or [MiroTalk P2P](../mirotalk-p2p/guest-permissions.md) with `POLICY_*` in its `.env.template`. Update the project first if the list is empty.

## Start and deploy

| Goal | Documentation |
| --- | --- |
| Evaluate locally | [Quick start](quick-start.md) |
| Deploy for production | [Self-hosting guide](self-hosting.md) |
| Inspect the implementation | [GitHub repository](https://github.com/miroslavpejic85/mirotalk-admin) |

## Security responsibilities

- Serve the dashboard over HTTPS.
- Replace default credentials before exposing a deployment.
- Use strong JWT secrets and restrict privileged accounts.
- Protect SSH keys, Docker socket access, and managed-host credentials.
- Limit network access to the administration interface.
- Back up configuration before updates.

!!! warning "Admin has privileged infrastructure access"

    Compromise of the dashboard or its credentials can affect every managed service. Treat Admin as an operational control plane and isolate it accordingly.

## Related paths

[Compare MiroTalk products](../overview/index.md){ .md-button }
[Open all self-hosting guides](../self-host/index.md){ .md-button }
[Contact MiroTalk Enterprise](../enterprise/index.md){ .md-button .md-button--primary }