---
locale: en
key: palobox
title: 'PaloBox — Self-Hosted Music Streaming'
description: 'Music streaming in Go for a self-managed server: real-time shared listening, cross-device control, offline use and an Android app. My own project, in use.'
pubDate: 2026-12-20
stack: ['Go', 'SQLite', 'JavaScript', 'PWA', 'Server-Sent Events (SSE)', 'Gemini', 'Android', 'Docker', 'Cloudflare Tunnel']
repoUrl: 'https://github.com/breynerciro/palobox'
featured: true
tags: ['Go', 'Self-hosted', 'Real time']
---

## Problem
People who keep their own music on a server usually lose what makes a commercial service convenient: continuing on another device, listening with others and using it offline.

## Solution
PaloBox turns a music folder into a streaming service for multiple accounts, installable on the phone as an app. People can listen to the same thing at the same time and control one device from another.

> My own project, in use. The code is public.

## Architecture
- **A single Go binary with SQLite,** with the interface embedded in it.
- **JavaScript interface** with no frameworks or build step, plus an Android app for phone and TV.
- **Optional import module,** in a separate container with its own token.

## Technical decisions
- **Truly offline:** a service worker stores the app and the music, and the same screens work with only what was downloaded.
- **AI in moderation:** Gemini classifies each new artist only once and builds playlists from a description, with a daily cap. Without the key, the app keeps working.
- **Restricted container:** read-only disk, no system privileges and no public ports.

## Result
Service in use, with 104 Go tests, end-to-end browser tests (desktop and mobile) and a load script for 55, 110 and 220 users.
