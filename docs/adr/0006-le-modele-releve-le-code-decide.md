---
id: ADR-0006
type: adr
name: Le modèle relève, le code décide
status: proposed
---

# Le modèle relève, le code décide

## Context

L'app doit savoir si un chapitre contredit une fiche, si une piste peut être résolue, si une relation avance trop vite ou si un trajet est possible. Un modèle qui juge ces questions peut changer d'avis d'un essai à l'autre.

## Decision

Un modèle lit le chapitre et relève des valeurs, avec le passage exact. Le code vérifie que le passage existe, puis compare les valeurs, évalue les conditions et calcule les âges, les délais et les trajets. Les valeurs ont la forme `attribut: valeur`, avec un type : texte, nombre, date, liste ou palier.

Le même format sert aux attributs des personnages, aux conditions des pistes et aux tests. Pour un secret, le modèle relève ce que chaque personnage mentionne, et le code compare avec « su par ».

## Consequences

- Un même relevé donne toujours le même résultat, et chaque échec montre sa preuve.
- L'app garde les relevés. Elle rejoue un test sans appeler de modèle.
- Un modèle peut oublier un fait. L'app distingue « non mentionné », « non vérifié » et « respecté ».
- Le ton d'une scène et tout ce qui ne tient pas dans une valeur restent hors de ces vérifications.
