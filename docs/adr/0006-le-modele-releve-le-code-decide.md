---
id: ADR-0006
type: adr
name: Le modèle relève, le code décide
status: proposed
---

# Le modèle relève, le code décide

## Context

L'app doit savoir si un chapitre contredit une fiche, si une piste peut être résolue et si une relation avance trop vite. Un modèle qui juge directement ces questions peut changer d'avis d'un essai à l'autre.

## Decision

Ces informations s'écrivent sous la forme `attribut: valeur`, avec un type : texte, nombre, date, liste ou palier. Un modèle lit le chapitre et relève les valeurs avec le passage exact. Le code vérifie que le passage existe, puis compare les valeurs et évalue les conditions.

Le même format sert aux attributs des personnages, aux conditions des pistes et aux tests de non-régression.

## Consequences

- Un même relevé donne toujours le même résultat, et chaque échec montre sa preuve.
- Un relevé oublié reste possible : l'app distingue « non mentionné », « non vérifié » et « respecté ».
- Ce qui ne tient pas dans une valeur, comme le ton d'une scène, reste hors de ces vérifications.
