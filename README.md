# Kumo Assist Website

A responsive landing page and dashboard preview for Kumo Assist.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Deploy

The project is a static website. The current Render service publishes the repository root, so the HTML, CSS and JavaScript files are served directly. Pushes to the configured branch trigger the Render auto-deploy.

## Dashboard connection

- Responsive homepage and dashboard
- Live bot health endpoint on Bot-Hosting.net
- Discord OAuth2 login and manageable-server selection routes are implemented
- The dashboard can identify which manageable servers already have Kumo Assist installed and load their text-channel list

### One-time OAuth setup still required

1. In the Discord Developer Portal, add this exact OAuth2 redirect URL:
   `https://2jpvw1p1pm.apps.bot-hosting.cloud/api/auth/callback`
2. In the Kumo Assist deployment's Bot-Hosting **Environment** tab, add `DASHBOARD_CLIENT_SECRET` as a secret using the OAuth2 client secret from the Discord application.
3. Restart the deployment. The dashboard's Discord sign-in and server picker will then become available.

The dashboard currently supports sign-in, permission-filtered server discovery, bot-presence checks, and text-channel discovery. Saving per-server feature settings is the next integration step; the feature cards are not yet live controls.

Never place a bot token or OAuth client secret in browser JavaScript or commit secrets to this repository.

## Bot invite

The current invite URL is configured in the homepage and dashboard. It requests the Administrator permission bit; review and reduce requested permissions in the Discord Developer Portal before distributing it broadly.