---
locale: en
key: telar
title: 'telar — AI Agent Orchestrator for Development'
description: 'CLI that takes a ticket end to end with several AI agents: research, design, code, tests, cross-review and pull request, with human approval at each gate. My own project.'
pubDate: 2026-12-15
stack: ['TypeScript', 'Node.js', 'Claude Code', 'Codex', 'MCP', 'Jira', 'GitHub']
featured: true
tags: ['Applied AI', 'Agents', 'CLI']
---

## Problem
A coding agent working alone tends to accept its own work: it writes the change, writes the test and approves itself. On top of that, nobody can clearly see what it costs or how far along it is.

## Solution
telar splits a ticket among agents with different roles and leaves the important decisions to a person, who approves the design first and the pull request afterwards. It never merges or deploys.

> My own project. The repository is private.

## Architecture
- **TypeScript CLI on Node.js with no external dependencies,** with a terminal chat interface and a live run panel.
- **No vendor lock-in:** it works with Claude Code, Codex and other engines, or any OpenAI-compatible API. If one runs out of quota, the next one takes over.
- **Isolation:** each run works in its own Git worktree, and several repositories move forward in parallel.

## Technical decisions
- **The program runs verification, not the agent:** command exit codes decide, not what the model claims.
- **Red before green:** new tests also run without the change; if they still pass, they prove nothing and go back to the coder.
- **Cross-review:** a different engine or model reviews the code from the one that wrote it.
- **Security:** the built-in engine runs commands in a sandbox with no access to keys or credentials.

## Result
Working tool with 55 automated tests and token usage tracking per model, run and role. Giving each agent only the tools it needs cut its base load from about 45,000 to about 12,000 tokens.
