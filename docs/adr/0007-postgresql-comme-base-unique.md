---
id: ADR-0007
type: adr
name: PostgreSQL comme base unique
status: proposed
---

# PostgreSQL comme base unique

## Context

L'app tourne sur un VPS avec Docker. Elle a besoin d'une base pour les histoires, puis d'une recherche par le sens pour la mémoire.

## Decision

Une base PostgreSQL, dans un conteneur du même Docker Compose. L'extension pgvector sert à la recherche par le sens.

Écarté : un fichier SQLite et Turso.

## Consequences

- Les données ne dépendent d'aucun service externe.
- La base est un conteneur à mettre à jour et à sauvegarder.
- Sans sauvegarde hors du serveur, la perte du VPS fait perdre les données.
