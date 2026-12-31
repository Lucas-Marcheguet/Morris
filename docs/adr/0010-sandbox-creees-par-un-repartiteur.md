---
id: ADR-0010
type: adr
name: Des sandbox créées à la demande par un répartiteur
status: accepted
---

# Des sandbox créées à la demande par un répartiteur

## Context

Le nombre de sandbox doit suivre la charge. Docker Compose ne crée pas de conteneur selon la charge. Les sandbox exécutent du code importé.

## Decision

Un service du Docker Compose, le répartiteur, crée et supprime les sandbox à partir de l'image fixe. Une sandbox reste prête. Le répartiteur en ajoute quand toutes sont occupées, jusqu'à un maximum, puis retire celles qui ne servent plus.

L'app demande une sandbox au répartiteur, puis lui parle directement. Une sandbox sert une tâche à la fois.

Le répartiteur accède à Docker à travers un filtre du socket. Il écrit lui-même les options des conteneurs, et l'appelant ne choisit ni l'image ni les options. Les sandbox n'ont accès ni à Docker ni au répartiteur.

Écarté : l'app comme pilote de Docker, et un nombre fixe de conteneurs.

## Consequences

- Plusieurs tâches tournent en même temps.
- Au maximum, un chapitre attend qu'une sandbox se libère.
- Le répartiteur est un service à écrire et à tester.
- Un répartiteur compromis peut prendre le contrôle du VPS. Le filtre ne contrôle pas les options d'un conteneur créé.
