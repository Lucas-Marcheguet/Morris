# Proposal

## Why

Un rédacteur donne volontiers raison au joueur et oublie ce qu'il a perdu. Quand le code applique les règles et suit l'état, l'échec et les limites deviennent réels.

## What Changes

- Des mécaniques de jeu : inventaire, argent, blessures, jauges.
- Des valeurs choisies au dé, par l'utilisateur ou par l'IA.
- Un dé animé, que le joueur lance d'un clic. L'IA choisit le nombre de faces, et le joueur peut le changer.
- Un agent qui écrit une mécanique à partir d'une description, l'essaie dans une sandbox et la corrige avant de la proposer.
- Des résultats calculés avant l'écriture, puis racontés par le rédacteur.
- Des mécaniques partagées sous forme de skills.

Hors périmètre : jeu à plusieurs, combats en temps réel, interface graphique de jeu autre que le dé.

## Capabilities

### New Capabilities

- `game-mechanics`: création, validation, exécution et suivi des mécaniques.

### Modified Capabilities

Aucune.

## Impact

- Dépend de `add-story-memory` pour l'état des personnages, et de `add-skills-and-taste` pour les scripts validés.
- S'appuie sur les ADR-0006, 0008, 0009, 0013 et 0016.
- Plusieurs appels au modèle pour écrire une mécanique, aucun pour l'exécuter, sauf quand l'IA choisit une valeur.
- `design.md` et `tasks.md` seront écrits au moment de commencer.
