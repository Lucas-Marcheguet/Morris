---
id: ADR-0018
type: adr
name: Oxlint et Oxfmt pour le TypeScript
status: accepted
---

# Oxlint et Oxfmt pour le TypeScript

## Context

Les contrôles tournent avant chaque commit, puis en CI. Ils doivent être rapides et bien pris en charge par l'écosystème, avec les règles de Next.js et de React.

## Decision

Oxlint pour le lint, avec les règles qui lisent les types. Oxfmt pour le formatage.

Écarté : Biome, qui reprend moins de règles d'ESLint, et ESLint avec Prettier, beaucoup plus lents.

## Consequences

- Les règles gardent les noms d'ESLint.
- Oxfmt est en version 0.x. Sa sortie suit celle de Prettier, ce qui permet de revenir à Prettier sans reformater le dépôt.
