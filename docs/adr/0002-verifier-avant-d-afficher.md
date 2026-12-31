---
id: ADR-0002
type: adr
name: Vérifier chaque phrase avant de l'afficher
status: proposed
---

# Vérifier chaque phrase avant de l'afficher

## Context

Une correction après coup change un texte déjà lu, et le modèle a déjà construit la suite sur la mauvaise phrase. Les API en ligne ne permettent pas d'agir sur le choix de chaque mot.

## Decision

Le serveur retient chaque phrase, la vérifie, puis l'affiche. S'il la refuse, il coupe la génération et la relance à partir du texte accepté. Si le modèle ne sait pas continuer un texte commencé, le petit modèle réécrit la phrase.

Écarté : une passe de correction sur le chapitre fini, et un filtre dans le navigateur, qui s'arrête quand le téléphone se verrouille.

## Consequences

- Une phrase refusée ne s'affiche qu'au-delà du plafond de corrections, avec une marque.
- Chaque coupure renvoie tout le contexte au modèle. Le plafond limite ce coût.
- Avec la réécriture, le rédacteur continue après la phrase refusée, et la suite peut en dépendre.
- Le texte s'affiche par phrases, ou par paragraphes quand un juge les relit.
- Les autres contrôles du texte (juge, continuité) passent par ce même point.
