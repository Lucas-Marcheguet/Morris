---
id: ADR-0017
type: adr
name: Un seul compteur pour les appels payants
status: accepted
---

# Un seul compteur pour les appels payants

## Context

Le chapitre, la retouche, le résumé, l'extraction, l'équipe, les agents et les images appellent des services payants. Si chaque fonction vérifie elle-même les limites, l'une d'elles finira par l'oublier.

## Decision

Tout appel payant passe par un seul point du serveur. Il réserve le coût estimé, refuse l'appel quand une limite l'interdit, puis enregistre la consommation. Il laisse finir un chapitre déjà commencé.

Écarté : un contrôle dans chaque fonction, et la seule limite réglée chez le provider.

## Consequences

- Chaque nouvelle fonction passe par ce point.
- Les montants viennent des prix saisis. La facture du provider peut différer.
- Un chapitre commencé peut dépasser un peu la limite.
- Le générateur local, appelé par le navigateur, est gratuit et ne passe pas par ce point.
