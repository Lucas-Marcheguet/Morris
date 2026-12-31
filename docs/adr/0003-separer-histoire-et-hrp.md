---
id: ADR-0003
type: adr
name: Séparer l'histoire et le HRP
status: accepted
---

# Séparer l'histoire et le HRP

## Context

L'histoire et le HRP partagent le même champ et le même fil. Si le rédacteur lit les échanges HRP, le ton des remarques passe dans le texte.

## Decision

Chaque message est enregistré comme `story` ou `ooc` dès sa création, puis `image` quand les images arrivent. Le rédacteur ne reçoit que les messages `story` et les consignes issues du HRP. L'utilisateur choisit le mode. L'app ne le devine jamais, et une commande tapée en début de message compte comme un choix.

## Consequences

- Une remarque HRP agit sur l'histoire seulement si elle devient une consigne visible et modifiable.
- Le type de message existe dès la première version de la base.
- Le modèle qui répond en HRP lit l'histoire sans l'écrire.
