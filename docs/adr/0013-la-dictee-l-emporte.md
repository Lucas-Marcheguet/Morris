---
id: ADR-0013
type: adr
name: La dictée de l'utilisateur l'emporte
status: accepted
---

# La dictée de l'utilisateur l'emporte

## Context

Les règles, le juge, la continuité, l'équipe, le calendrier et les mécaniques peuvent contredire ce que l'utilisateur vient de dicter.

## Decision

Ce que l'utilisateur dicte l'emporte sur ces contrôles. L'app peut signaler une contradiction, sans modifier la dictée ni la refuser.

Les limites des images ne sont pas concernées : elles s'appliquent toujours.

## Consequences

- Chaque contrôle doit savoir quels mots viennent de la dictée.
- Une dictée peut contredire une fiche. La fiche change seulement avec l'accord de l'utilisateur.
