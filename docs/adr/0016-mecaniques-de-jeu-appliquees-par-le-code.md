---
id: ADR-0016
type: adr
name: Le code applique les mécaniques de jeu
status: proposed
---

# Le code applique les mécaniques de jeu

## Context

Un rédacteur donne volontiers raison au joueur et oublie ce qu'il a perdu.

## Decision

Le code applique les règles d'une mécanique et suit l'état, avant l'écriture du chapitre. Le rédacteur raconte le résultat. Chaque valeur vient d'un dé, de l'utilisateur ou de l'IA, au choix de l'utilisateur. Une nouvelle variante garde les mêmes valeurs.

Un agent écrit les mécaniques, et l'utilisateur les valide (ADR-0009).

## Consequences

- Un échec et une perte restent dans l'histoire.
- Le dé est facultatif.
- Une valeur de l'IA reste dans les limites de la mécanique.
