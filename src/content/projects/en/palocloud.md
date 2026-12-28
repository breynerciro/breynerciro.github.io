---
locale: en
key: palocloud
title: 'PaloCloud — Personal Photo and File Cloud'
description: 'Personal cloud in Go for photos, videos and files on a self-managed server: resumable uploads, shared albums, local face recognition and passkey sign-in. My own project, in use.'
pubDate: 2026-12-01
stack: ['Go', 'SQLite', 'JavaScript', 'PWA', 'Python', 'ONNX Runtime', 'OpenCV', 'WebAuthn', 'Docker', 'Cloudflare Tunnel']
featured: true
tags: ['Go', 'Self-hosted', 'Security']
---

## Problem
Keeping family photos in a commercial cloud costs money every month and hands something as sensitive as faces to a third party.

## Solution
PaloCloud stores photos, videos and files on a self-managed server and installs on the phone as an app. It groups photos by person without sending them to the internet.

> My own project, in use. The repository is private.

## Architecture
- **Go backend with SQLite** and a JavaScript interface with no frameworks or build step.
- **Faces in a separate container,** in Python with ONNX Runtime and OpenCV, with no internet access.
- **Access through Cloudflare Tunnel:** the app publishes no ports.

## Technical decisions
- **Chunked, resumable uploads,** with duplicate detection before spending data.
- **Two-step verification:** passkeys, authenticator app and recovery codes; the secret is stored encrypted.
- **30-day trash** so a mistake never deletes anything for good.

## Result
Service in use, with Go tests and end-to-end tests against the Docker image, container health checks and a daily encrypted backup.
