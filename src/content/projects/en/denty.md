---
locale: en
key: denty
title: 'Denty — Dental Practice Management'
description: 'PWA for dental practices with one or more locations: clinical records with odontogram, scheduling by location, signed consent forms and AI that reads the practice WhatsApp and suggests schedule changes for a person to approve. My own product, in production.'
pubDate: 2026-12-26
stack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Deno Edge Functions', 'Cloudflare Workers', 'Gemini', 'Evolution API (WhatsApp)', 'pdf-lib']
featured: true
demoUrl: 'https://denty.bciro.workers.dev/'
tags: ['SaaS', 'Health', 'Applied AI']
---

## Problem
A small dental practice keeps clinical records on paper, the schedule in a notebook and confirms appointments over WhatsApp one by one. Information gets lost, and clinical records carry legal rules that paper does not help to meet.

## Solution
Denty brings together patients, clinical records with odontogram, images, scheduling, treatment budgets with payments and consent forms signed on screen. AI reads the practice WhatsApp, summarizes each conversation and suggests creating, confirming, moving or canceling appointments; a person applies or dismisses each suggestion.

> My own product, in production. The repository is private.

## Architecture
- **Frontend:** PWA in Vue 3, TypeScript and Tailwind CSS, published as a Cloudflare Worker.
- **No server of its own:** Supabase with PostgreSQL, Auth, Storage and Deno Edge Functions.
- **WhatsApp reading:** Edge Functions receive messages through Evolution API and Gemini turns them into summaries and schedule suggestions. Denty does not send messages.

## Technical decisions
- **The database enforces the clinical rules:** a signed clinical note cannot be edited or deleted, patients are archived and every change goes to an audit log.
- **Multi-tenant with Row-Level Security:** each practice sees only its own account, and a suspended account stops seeing data immediately.
- **Invitation-only access,** validated in the database and not just in the interface.
- **Consent forms as PDFs with a SHA-256 hash,** generated in the browser with `pdf-lib`.
- **Personal data stays out of the model:** names, IDs, phone numbers and emails are masked before calling Gemini.
- **AI proposes, a person decides:** the assistant first replied on its own; now it only reads and suggests, and nothing changes in the schedule without approval.

## Result
Platform in production with 62 versioned migrations and tests at three levels: application logic (Vitest), assistant functions (Deno) and database rules (SQL on local Supabase).
