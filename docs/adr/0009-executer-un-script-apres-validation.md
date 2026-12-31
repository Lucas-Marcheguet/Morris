---
id: ADR-0009
type: adr
name: Exécuter un script sur l'histoire après validation
status: accepted
---

# Exécuter un script sur l'histoire après validation

## Context

Un skill de la communauté peut apporter des scripts Python, et un modèle peut en écrire pour les tests d'univers et les mécaniques de jeu. Ce code s'exécute sur le VPS.

## Decision

Un script touche à l'histoire seulement après que l'utilisateur l'a lu et validé. Il tourne dans une sandbox, sans accès à Internet, aux clés ni à la base, avec une durée et une mémoire limitées.

Un script importé ne s'exécute pas avant la validation. Un script que l'agent est en train d'écrire peut tourner avant, sur des cas d'essai seulement.

Écarté : traiter les skills importés comme du texte seulement.

## Consequences

- Un skill ou un modèle ajoute des contrôles et des règles de jeu sans changer l'app.
- L'isolement est à notre charge. Il faut l'écrire et le tester.
- Du code écrit par un modèle s'exécute avant d'être lu, sans données ni réseau.
- Seuls les scripts qui suivent le format d'appel de l'app tournent.
- Toute modification d'un script demande une nouvelle validation.
