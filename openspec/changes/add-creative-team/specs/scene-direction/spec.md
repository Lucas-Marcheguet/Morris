---
id: SPEC-0014
type: spec
name: Direction de scène
justified_by: [ADR-0002, ADR-0005]
---

# Spec Delta

## Purpose

Organise le travail de l'équipe sur une scène, pour qu'elle ait un but, des voix distinctes, un univers crédible et le bon rythme.

## ADDED Requirements

### Requirement: Plan de scène
Avant un chapitre en Équipe, le showrunner MUST tirer de l'idée choisie un plan court : but de la scène, ce que veut chaque personnage présent et ce qui aura changé à la fin.

#### Scenario: Une seule situation
- **WHEN** la consigne de l'histoire demande une seule situation par chapitre
- **THEN** le plan ne contient qu'une situation

### Requirement: Répliques préparées par personnage
Le dialoguiste MUST préparer séparément les répliques clés de chaque personnage présent, à partir de sa voix, de ce qu'il veut et de ce qu'il sait. La plume MUST pouvoir les adapter.

#### Scenario: Personnage qui ignore un secret
- **WHEN** le dialoguiste prépare les répliques de Daphné, qui ignore un secret de la scène
- **THEN** il ne reçoit pas ce secret pour écrire ses répliques

#### Scenario: Voix distinctes
- **WHEN** deux personnages parlent dans la scène
- **THEN** leurs répliques sont préparées par deux appels séparés

### Requirement: Réalisme propre à l'histoire
Chaque histoire MUST avoir ses propres règles de réalisme. Le plan MUST être vérifié avec ces règles avant l'écriture, et corrigé au plus une fois.

#### Scenario: Univers avec un pouvoir
- **WHEN** l'histoire définit que les effets du pouvoir sont temporaires et que le plan les rend permanents
- **THEN** le plan est corrigé avant l'écriture

#### Scenario: Désaccord persistant
- **WHEN** le plan corrigé ne respecte toujours pas une règle
- **THEN** l'écriture commence et l'app signale le point non résolu dans une note HRP

### Requirement: Rythme Direct
En rythme Direct, la plume MUST écrire le chapitre dès que le plan et les répliques sont prêts, avec les contrôles pendant l'écriture.

#### Scenario: Chapitre en Direct
- **WHEN** l'utilisateur envoie une dictée en rythme Direct
- **THEN** l'app indique que l'équipe prépare la scène, puis le texte arrive en continu

### Requirement: Rythme Soigné
En rythme Soigné, la plume MUST écrire un premier jet caché, le faire relire, puis écrire la version finale affichée en continu.

#### Scenario: Chapitre en Soigné
- **WHEN** l'utilisateur envoie une dictée en rythme Soigné
- **THEN** l'app affiche l'étape en cours, sans montrer le premier jet
- **AND** la version finale arrive en continu, avec les mêmes contrôles qu'en Direct

#### Scenario: Attente trop longue
- **WHEN** l'utilisateur touche « Écrire maintenant » pendant la relecture
- **THEN** la version finale commence avec les remarques déjà reçues
