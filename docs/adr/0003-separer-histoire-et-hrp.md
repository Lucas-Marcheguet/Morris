---
id: ADR-0003
type: adr
name: Séparer l'histoire et le HRP
status: proposed
---

# Séparer l'histoire et le HRP

## Context

L'histoire et le HRP partagent le même champ de saisie et le même fil. Si le rédacteur lit les échanges HRP, le ton des remarques finit dans le texte.

## Decision

Chaque message est enregistré comme `story` ou `ooc` dès sa création. Le rédacteur ne reçoit que les messages `story` et les consignes issues du HRP. L'utilisateur choisit le mode, l'app ne le devine jamais.

## Consequences

- Une remarque HRP n'a d'effet que si elle devient une consigne visible, donc modifiable.
- Le type de message existe dès la première version de la base, avant les outils HRP avancés.
- Le modèle qui répond en HRP lit l'histoire, mais ne l'écrit pas.
