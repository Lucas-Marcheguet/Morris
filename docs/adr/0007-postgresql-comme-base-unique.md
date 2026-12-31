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

Une base PostgreSQL, dans un deuxième conteneur du même Docker Compose. La recherche par le sens utilisera l'extension pgvector.

Écarté : un fichier SQLite et Turso.

## Consequences

- Aucun service externe pour les données.
- Un conteneur de plus à mettre à jour et à sauvegarder.
- La perte du VPS fait perdre les données sans sauvegarde hors du serveur.
