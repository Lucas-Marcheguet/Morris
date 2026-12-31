---
id: ADR-0005
type: adr
name: Des idées en parallèle, une seule plume
status: accepted
---

# Des idées en parallèle, une seule plume

## Context

Le but est d'obtenir de meilleurs textes avec des modèles moins chers. Trois études orientent le choix :

- Des petits modèles qui se relisent à l'aveugle ont dépassé un grand modèle seul, sur de courtes histoires de science-fiction notées en partie par un modèle ([LLM Review](https://arxiv.org/abs/2601.08003)).
- Des agents qui débattent convergent et perdent en diversité ([Creative-MAD](https://arxiv.org/abs/2609.00683), qui propose un débat modifié pour la garder).
- Un modèle qui note des histoires préfère le style des IA à celui des humains ([étude d'août 2026](https://arxiv.org/abs/2608.23705)).

## Decision

- Plusieurs membres proposent des idées sans lire celles des autres.
- Les critiques sont indépendantes et n'ont lieu qu'une fois.
- Un seul membre, la plume, écrit le texte final.
- L'utilisateur juge le résultat avec des comparaisons à l'aveugle. Aucun modèle ne décide seul qu'un texte est meilleur.

Écarté : le débat entre agents, un chapitre écrit à plusieurs et une note de qualité donnée par un modèle.

## Consequences

- La voix reste la même du début à la fin d'un chapitre.
- Une équipe consomme environ 3 à 5 fois plus de tokens qu'un modèle seul. Elle n'est rentable qu'avec des modèles nettement moins chers.
- Le gain en français et sur de longues histoires n'est pas démontré. L'app doit le mesurer.
