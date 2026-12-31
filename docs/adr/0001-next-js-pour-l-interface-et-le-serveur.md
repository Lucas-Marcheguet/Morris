---
id: ADR-0001
type: adr
name: Next.js pour l'interface et le serveur
status: accepted
---

# Next.js pour l'interface et le serveur

## Context

L'app s'utilise depuis l'ordinateur et le téléphone. Elle a une interface et un serveur qui écrit les chapitres.

## Decision

L'interface et le serveur forment un seul projet Next.js (App Router, React, Node).

Écarté : Nuxt.

## Consequences

- Un seul projet à construire et à déployer.
- L'interface s'écrit en React. La techno quotidienne est Vue.
