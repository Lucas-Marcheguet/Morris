---
id: ADR-0012
type: adr
name: Choisir librement les providers et les modèles
status: proposed
---

# Choisir librement les providers et les modèles

## Context

L'utilisateur veut écrire avec le modèle et le provider de son choix, et en changer à tout moment.

## Decision

Les providers et les modèles sont enregistrés séparément. L'utilisateur saisit librement les noms des modèles. Chaque rôle d'une histoire désigne un modèle, quel que soit son provider. L'app mesure les capacités de chaque modèle au lieu de les supposer.

## Consequences

- Un provider compatible OpenAI s'ajoute sans changer l'app.
- L'ajout d'un modèle ne redemande pas la clé.
- Une capacité absente change la méthode, par exemple réécrire au lieu de continuer.
- Un prix inconnu reste inconnu. L'app n'invente pas de coût.
