---
id: ADR-0001
type: adr
name: Next.js sur un serveur Docker
status: proposed
---

# Next.js sur un serveur Docker

## Context

L'app s'utilise depuis l'ordinateur et le téléphone. Une génération doit continuer quand le navigateur se ferme, sans limite de durée. Les fonctions serverless coupent une requête après quelques minutes, et une offre gratuite peut bloquer l'app quand son quota est dépassé.

## Decision

L'interface et le serveur forment un seul projet Next.js (App Router, React, Node). Elle tourne avec Docker Compose sur un VPS, dans un processus permanent. Caddy fait le HTTPS. Le choix du fournisseur est libre, et l'app ne dépend d'aucun de ses services. Aucune fonction serverless.

Écarté : Vercel, Cloudflare Workers et Nuxt.

## Consequences

- L'interface s'écrit en React, alors que la techno quotidienne est Vue.
- Une génération n'est jamais coupée par une durée maximale.
- Le serveur garde en mémoire le chapitre en cours : une seule instance de l'app.
- Un redémarrage interrompt le chapitre en cours.
- L'app est exposée sur Internet : le login est obligatoire et la base reste privée.
- Le VPS est payant, et les mises à jour et les sauvegardes sont à notre charge.
