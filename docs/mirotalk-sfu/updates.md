# Updates (self-hosted)

## ✅ Recommended: rebrand via `.env` and use the default update script

Rebrand MiroTalk SFU through the `.env` file with [HTML injection](rebranding.md) (`BRAND_HTML_INJECTION=true`) and keep the source code untouched. `.env` is not tracked by Git, so the default update script never overwrites your branding or settings.

For `Docker`:

```bash
#!/bin/bash

cd mirotalksfu
git pull
./scripts/sync-env.sh
docker-compose down
docker-compose pull
docker image prune -f
docker-compose up -d
```

For `PM2`:

```bash
#!/bin/bash

cd mirotalksfu
git pull
./scripts/sync-env.sh
sudo npm ci
pm2 restart app/src/Server.js
```

Save it as `sfuUpdate.sh`, make it executable with `chmod +x sfuUpdate.sh`, and run `./sfuUpdate.sh` (see the [Self-Hosting Guide](self-hosting.md) for the full setup).

No fresh install is needed: `.env`, `app/src/config.js` and `docker-compose.yml` are git-ignored, so `git pull` never touches them. Using Dockge or another Docker UI? Run `git pull` and `./scripts/sync-env.sh` in the stack folder, then press **Update**.

## ✅ Keep your settings up to date

[`scripts/sync-env.sh`](https://github.com/miroslavpejic85/mirotalksfu/blob/main/scripts/sync-env.sh) (run by the update scripts above) is the command-line twin of MiroTalk Admin's **Sync env template**:

- **`.env`**: options that are new in [`.env.template`](https://github.com/miroslavpejic85/mirotalksfu/blob/main/.env.template) are appended with their comments and default values. Your existing keys and values are never changed, and a backup is saved first as `.env.bak-<date>`.
- **`app/src/config.js`**: checked for syntax errors and compared with the new `config.template.js`. If they differ, it shows how to see the differences and how to reset it to the new defaults.

Preview the changes without touching anything:

```bash
./scripts/sync-env.sh --dry-run
```

If Node.js is installed, you can also use `npm run sync-env` and `npm run sync-env:dry`.

!!! tip "Customize only `.env`"
    Almost every `config.js` option is read from `.env`. Put all your custom settings in `.env` and leave `config.js` untouched, so updates never need manual fixes. With Docker you can also comment out the `config.js` volume in `docker-compose.yml`, so the image always uses its own up-to-date copy:

    ```yaml
    # - ./app/src/config.js:/src/app/src/config.js:ro
    ```

!!! note
    A new option missing from `.env` simply uses its default, so syncing is only needed when you want to change one.

## ⚠️ Set your own API key

The REST API no longer accepts the default `API_KEY_SECRET`. `sync-env.sh` never changes your existing values, so if your `.env` still has `API_KEY_SECRET=mirotalksfu_default_secret` (or it is empty) and you use the [REST API](api.md#api-key):

1. Generate a key: `openssl rand -hex 32`
2. Set it as `API_KEY_SECRET` in `.env`
3. Restart MiroTalk SFU
4. Use the same key in every app or script that calls the API

Meetings keep working without it, only the REST API and the server dumps in the [RTCStats viewer](rtcstats.md) need the key.

## Customized frontend files

If you edit the frontend files directly (`BRAND_HTML_INJECTION=false`, files in `public/views`), the update replaces the base code and overwrites those edits. In that case, preserve your edits with one of these options:

## ✅ Option 1: Use `git stash` before updating

If your changes are small (like branding or a few layout edits), you can use:

```bash
cd mirotalksfu
git stash push -m "My branding changes"
git pull
docker-compose down
docker-compose pull
docker image prune -f
docker-compose up -d
git stash pop
```

This saves your local edits, updates the base code, and then reapplies your customizations.
If any merge conflicts appear, you can resolve them manually.

## ✅ Option 2: Create a dedicated `“custom-branding” branch`

For more extensive or ongoing custom work, it’s better to create a branch:

```bash
git checkout -b custom-branding
```

Commit all your modifications there.
When a new version is released:

```bash
git checkout main
git pull origin main
git checkout custom-branding
git merge main
```

This lets you merge updates from the main repo into your custom branch while keeping your branding intact.

## ✅ Option 3: Mount your branding via `Docker volumes`

If you’re deploying with Docker Compose, you can keep your branding outside the repo and mount it into the container:

```yaml
volumes:
  - ./custom/views:/app/public/views
```
This way, updates won’t touch your custom files, they’ll stay completely separate from the update process.

In short:

* `Rebranding via .env`: use the default update script, nothing to reapply.
* `Small edits`: use git stash.
* `Ongoing customizations`: use a custom-branding branch.
* `Docker deployment`: mount your branding as volumes.

This will make future updates much smoother and prevent your branding from being overwritten.