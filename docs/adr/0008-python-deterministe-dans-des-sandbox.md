---
id: ADR-0008
type: adr
name: Le Python déterministe tourne dans des sandbox
status: accepted
---

# Le Python déterministe tourne dans des sandbox

## Context

L'app tourne avec Node. Les vérificateurs d'unslop, les tests d'univers, les mécaniques de jeu, les mesures de style, l'export et l'ouverture des fichiers importés sont des calculs que le code fait sans modèle.

## Decision

Ces traitements sont des scripts Python. Ils tournent dans des conteneurs séparés de l'app, les sandbox, qu'elle appelle en HTTP sur un réseau interne. Leur image Docker est fixe : construite avant le déploiement, avec des versions figées, elle n'installe rien à l'exécution.

Écarté : un processus Python dans le conteneur de l'app, un lancement de Python à chaque phrase, et les machines virtuelles Quicksand, qui ne s'appuient pas sur une image Docker fixe.

## Consequences

- Une sandbox ne garde rien. L'app lui envoie le code et les données à chaque tâche.
- Le code Python n'a accès ni aux clés ni à la base.
- Les appels aux modèles restent dans l'app.
- Chaque phrase vérifiée fait un aller-retour réseau avant de s'afficher.
- Une nouvelle bibliothèque demande de reconstruire l'image.
