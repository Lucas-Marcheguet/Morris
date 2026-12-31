# Proposal

## Why

Un rédacteur donne volontiers raison au joueur et oublie ce qu'il a perdu. Quand le code calcule les résultats et suit l'état, l'échec et les limites deviennent réels.

## What Changes

- Des mécaniques de jeu : dés, inventaire, argent, blessures, jauges.
- Un agent qui écrit une mécanique à partir d'une description, l'essaie dans une sandbox et la corrige avant de la proposer.
- Des résultats calculés avant l'écriture, puis racontés par le rédacteur.
- Des mécaniques partagées sous forme de skills.

Hors périmètre : jeu à plusieurs, combats en temps réel, interface graphique de jeu.

## Capabilities

### New Capabilities

- `game-mechanics`: création, validation, exécution et suivi des mécaniques.

### Modified Capabilities

Aucune.

## Impact

- Dépend de `add-story-memory` pour l'état des personnages, et de `add-skills-and-taste` pour les scripts validés.
- S'appuie sur les décisions ADR-0006, ADR-0008 et ADR-0009.
- Plusieurs appels au modèle pour écrire une mécanique, aucun pour l'exécuter.
- `design.md` et `tasks.md` seront écrits au moment de commencer.
