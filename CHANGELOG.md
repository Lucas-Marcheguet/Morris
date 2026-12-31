# Changelog

This file lists the notable changes to Morris. It uses the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format. No version is released.

## Unreleased

### Added

- The specs of the app and the decision records (ADR) that justify them.
- Checks for the repository: Oxlint, Oxfmt, TypeScript, ruff, cspell for French and English, and Git hooks.
- A first Next.js app with a home page.
- A Docker Compose stack: Caddy, PostgreSQL with pgvector, a dispatcher, a Docker socket proxy and a sandbox image. The dispatcher and the sandbox only answer `/health`.
- A README and a description of the repository layout.
- A proposed decision to isolate the sandboxes with gVisor (ADR-0019), and the `SANDBOX_RUNTIME` variable. The dispatcher does not use this variable.
