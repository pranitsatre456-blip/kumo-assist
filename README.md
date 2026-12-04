# Kumo Assist Website

A responsive landing page and dashboard preview for Kumo Assist.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Deploy

The project is a static website. The current Render service publishes the repository root, so the HTML, CSS and JavaScript files are served directly. Pushes to the configured branch trigger the Render auto-deploy.

## Current website capabilities

- Responsive Kumo Assist homepage and feature overview
- Discord bot invite buttons
- Dashboard design preview and setup checklist

## Not connected yet

The dashboard is intentionally labelled as a preview. Discord OAuth2 sign-in, server selection, live bot status, and server configuration are not implemented. Feature module cards describe planned areas and must not be treated as working bot features until the bot itself supports them.

To implement a live dashboard, add a trusted backend that handles Discord OAuth2 and talks to the running bot through an authenticated API. Configure the OAuth client ID, client secret, redirect URI, and bot credentials as private server-side environment variables. Never place a bot token or OAuth client secret in browser JavaScript or commit secrets to this repository.

## Bot invite

The current invite URL is configured in the homepage and dashboard. It requests the Administrator permission bit; review and reduce requested permissions in the Discord Developer Portal before distributing it broadly.