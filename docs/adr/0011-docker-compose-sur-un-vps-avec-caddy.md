---
id: ADR-0011
type: adr
name: Docker Compose sur un VPS, avec Caddy
status: proposed
---

# Docker Compose sur un VPS, avec Caddy

## Context

Une génération continue quand le navigateur se ferme, sans limite de durée. Les fonctions serverless coupent une requête après quelques minutes, et une offre gratuite peut bloquer l'app quand son quota est dépassé.

## Decision

L'app tourne avec Docker Compose sur un VPS, dans des processus permanents. Caddy fait le HTTPS. L'utilisateur choisit librement le fournisseur, et l'app ne dépend d'aucun de ses services. Aucune fonction serverless.

Écarté : Vercel et Cloudflare Workers.

## Consequences

- Aucune durée maximale ne coupe une génération.
- Le VPS est payant. Les mises à jour et les sauvegardes sont à notre charge.
- L'app est exposée sur Internet. Le login est obligatoire et la base reste privée.
- Caddy demande un nom de domaine pour obtenir le certificat.
