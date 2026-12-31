---
id: ADR-0008
type: adr
name: Le Python déterministe tourne dans des sandbox
status: proposed
---

# Le Python déterministe tourne dans des sandbox

## Context

Chaque génération utilise un skill d'unslop, dont les vérificateurs sont écrits en Python. Les tests d'univers, les mécaniques de jeu, les mesures de style, l'export et l'ouverture des fichiers importés sont aussi des calculs que le code peut faire sans modèle. L'app tourne avec Node.

## Decision

Ces traitements sont des scripts Python. Ils tournent dans des conteneurs séparés de l'app, les sandbox, qu'elle appelle en HTTP sur un réseau interne. Leur image Docker est fixe : elle est construite avant le déploiement, avec des versions figées, et n'installe rien pendant l'exécution.

Écarté : un processus Python dans le conteneur de l'app, et un lancement de Python à chaque phrase.

## Consequences

- Une sandbox ne garde rien : l'app lui envoie le code et les données à chaque fois.
- Le code Python n'a accès ni aux clés ni à la base.
- Les appels aux modèles restent dans l'app.
- Chaque phrase vérifiée fait un aller-retour réseau avant d'être affichée.
- Une nouvelle bibliothèque demande de reconstruire l'image.
