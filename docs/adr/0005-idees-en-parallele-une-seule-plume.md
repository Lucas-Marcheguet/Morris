---
id: ADR-0005
type: adr
name: Des idées en parallèle, une seule plume
status: proposed
---

# Des idées en parallèle, une seule plume

## Context

Le but est d'obtenir de meilleurs textes avec des modèles moins chers. Les études disponibles vont dans trois directions :

- Des petits modèles qui se relisent à l'aveugle ont dépassé un grand modèle seul, sur de courtes histoires de science-fiction ([LLM Review](https://arxiv.org/abs/2601.08003)).
- Des agents qui débattent finissent par proposer la même chose ([Creative-MAD](https://arxiv.org/abs/2609.00683)).
- Un modèle qui note des histoires préfère le style des IA à celui des humains ([étude d'août 2026](https://arxiv.org/abs/2608.23705)).

## Decision

- Les idées viennent de plusieurs membres qui ne se lisent pas.
- Les critiques sont indépendantes et n'ont lieu qu'une fois.
- Un seul membre, la plume, écrit le texte final.
- L'utilisateur juge le résultat, avec des comparaisons à l'aveugle. Aucun modèle ne décide seul qu'un texte est meilleur.

Écarté : le débat entre agents, un chapitre écrit à plusieurs mains et une note de qualité donnée par un modèle.

## Consequences

- La voix reste la même du début à la fin d'un chapitre.
- Une équipe consomme environ 3 à 5 fois plus de tokens qu'un modèle seul. Elle n'est rentable qu'avec des modèles nettement moins chers.
- Le gain n'est pas acquis en français ni sur de longues histoires : l'app doit le mesurer.
