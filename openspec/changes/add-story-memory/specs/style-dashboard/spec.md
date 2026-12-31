---
id: SPEC-0021
type: spec
name: Tableau de style
justified_by: [ADR-0006, ADR-0008]
---

# Spec Delta

## Purpose

Montre à côté des fiches les habitudes d'écriture qui s'installent et les voix qui se mettent à se ressembler.

## ADDED Requirements

### Requirement: Tableau à côté des fiches
L'app MUST montrer, depuis les fiches, les tournures qui reviennent, la longueur des phrases et le rythme, pour l'histoire et par personnage, avec leur évolution. Elle MUST NOT donner de note de qualité.

#### Scenario: Tic repéré
- **WHEN** une tournure revient dans plusieurs chapitres
- **THEN** le tableau l'affiche avec son nombre et donne accès aux passages

### Requirement: Voix comparées
L'app MUST comparer les répliques des personnages et signaler deux voix qui se rapprochent. Une réplique dont l'auteur n'est pas sûr MUST NOT compter.

#### Scenario: Deux voix proches
- **WHEN** les répliques de deux personnages emploient de plus en plus les mêmes mots et les mêmes longueurs
- **THEN** le tableau le signale avec des exemples des deux

#### Scenario: Trop peu de répliques
- **WHEN** un personnage n'a que quelques répliques
- **THEN** le tableau montre les chiffres sans comparer sa voix