---
id: ADR-0009
type: adr
name: Exécuter les scripts importés après validation
status: proposed
---

# Exécuter les scripts importés après validation

## Context

Un skill de la communauté peut apporter ses propres vérificateurs en Python. Ce code vient d'un inconnu et s'exécuterait sur le VPS.

## Decision

Un script importé s'exécute seulement après que l'utilisateur l'a lu et validé. Il tourne dans le conteneur de vérification, sans accès à Internet, aux clés ni à la base, avec une durée et une mémoire limitées.

Écarté : traiter les skills importés comme du texte seulement, et les lancer dans des machines virtuelles Quicksand, qui ne s'appuient pas sur une image Docker fixe.

## Consequences

- Un skill de la communauté peut ajouter des contrôles sans changer l'app.
- L'isolement est à notre charge : il faut l'écrire et le tester.
- Seuls les scripts qui suivent le format d'appel de l'app peuvent tourner.
- Un script n'utilise que les bibliothèques déjà présentes dans le conteneur.
- Une mise à jour d'un script demande une nouvelle validation.
