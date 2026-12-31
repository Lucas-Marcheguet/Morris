---
id: ADR-0001
type: adr
name: Nuxt sur Vercel, avec Docker de secours
status: proposed
---

# Nuxt sur Vercel, avec Docker de secours

## Context

L'app doit être gratuite à héberger et ne jamais devenir inutilisable à cause d'un quota. Cloudflare Workers limite chaque requête gratuite à 10 ms de calcul, trop peu pour vérifier le texte et lancer des agents côté serveur. Vercel Hobby donne 4 h de calcul et 360 Go-heures de mémoire par mois, mais un dépassement peut bloquer l'app 30 jours.

## Decision

L'app est un projet Nuxt unique (interface Vue, serveur Nitro). Elle est déployée sur Vercel. Le même code produit aussi une image Docker, et aucune fonctionnalité ne dépend d'un service propre à Vercel.

Next.js a été écarté : il marcherait aussi, mais Vue est la techno utilisée au quotidien.

## Consequences

- Si Vercel bloque l'app, l'image Docker prend le relais sur la même base.
- Le login doit être dans l'app, car la protection de Vercel n'existe pas dans Docker.
- Une génération de plus de 300 s doit être coupée et reprise.
