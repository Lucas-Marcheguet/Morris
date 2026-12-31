---
id: ADR-0008
type: adr
name: Vérifications en Python dans un conteneur séparé
status: proposed
---

# Vérifications en Python dans un conteneur séparé

## Context

Chaque génération utilise un skill d'unslop. Ce skill apporte des vérificateurs déterministes écrits en Python, et l'app tourne avec Node.

## Decision

Les vérifications déterministes sont des scripts Python portés par un skill. Elles tournent dans des conteneurs séparés de l'app, les sandbox, qu'elle appelle en HTTP sur un réseau interne. Leur image Docker est fixe : elle est construite avant le déploiement, avec des versions figées, et n'installe rien pendant l'exécution.

Écarté : un processus Python dans le conteneur de l'app, et un lancement de Python à chaque phrase.

## Consequences

- Les règles et leurs vérificateurs vivent ensemble dans le skill.
- Le code Python n'a accès ni aux clés ni à la base.
- Chaque phrase fait un aller-retour réseau avant d'être affichée.
- Un conteneur et un second langage à maintenir.
