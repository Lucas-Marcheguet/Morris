---
id: ADR-0002
type: adr
name: Vérifier chaque phrase avant de l'afficher
status: proposed
---

# Vérifier chaque phrase avant de l'afficher

## Context

Corriger le slop après coup oblige à relire un texte qui change, et le modèle a déjà construit la suite sur la mauvaise phrase. Les API en ligne ne permettent pas d'agir sur le choix de chaque mot.

## Decision

Le serveur retient chaque phrase, la vérifie, puis l'affiche. Si elle est refusée, il coupe la génération et la relance à partir du texte déjà accepté. Pour un modèle qui ne sait pas continuer un texte commencé, le petit modèle réécrit la phrase retenue.

Écarté : une passe de correction sur le chapitre fini, et un filtre dans le navigateur, qui s'arrêterait dès que le téléphone se verrouille.

## Consequences

- L'utilisateur ne voit jamais une phrase refusée.
- Chaque coupure renvoie tout le contexte au modèle : leur nombre est plafonné.
- Le texte s'affiche phrase par phrase, pas mot par mot.
- Tous les contrôles futurs (continuité, réalisme) passent par ce même point.
