---
id: ADR-0015
type: adr
name: Porter l'unslop par un skill
status: proposed
---

# Porter l'unslop par un skill

## Context

L'unslop agit à chaque génération. L'utilisateur veut l'ajuster et profiter des skills de la communauté.

## Decision

Les consignes, les règles et les vérificateurs vivent dans un skill, au format de Claude Code et d'OpenCode. L'app livre un skill en français et l'applique à chaque génération. Le rédacteur reçoit ses consignes, et ses vérificateurs contrôlent le texte. L'utilisateur ajoute, modifie et désactive des règles, et ses changements survivent aux mises à jour.

## Consequences

- Le skill livré et les skills importés suivent le même format.
- Une règle se teste hors de l'app, avec ses exemples.
- Les règles françaises sont à écrire et à maintenir.
