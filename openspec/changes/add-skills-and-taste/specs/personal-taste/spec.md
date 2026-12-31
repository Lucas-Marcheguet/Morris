---
id: SPEC-0005
type: spec
name: Goût personnel
justified_by: [ADR-0002]
---

# Spec Delta

## Purpose

Fait apprendre à l'app ce que l'utilisateur aime lire, à partir de ses réactions et de ses meilleurs passages, sans qu'il ait à écrire de consignes.

## ADDED Requirements

### Requirement: Extraits modèles
L'utilisateur MUST pouvoir enregistrer jusqu'à cinq extraits par histoire comme modèles d'écriture. Le rédacteur MUST les recevoir pour leur ton, sans en reprendre les faits ni les phrases.

#### Scenario: Passage adoré
- **WHEN** l'utilisateur sélectionne un passage et choisit « Écrire comme ça »
- **THEN** le passage rejoint les extraits modèles et sert dès le chapitre suivant

#### Scenario: Phrase recopiée
- **WHEN** le rédacteur reprend une phrase entière d'un extrait modèle
- **THEN** la phrase est refusée comme une répétition

### Requirement: Réaction en un geste
L'utilisateur MUST pouvoir marquer une phrase ou un passage « J'adore » ou « Slop », sans quitter sa lecture. Une réaction MUST NOT changer une règle ou un extrait modèle sans validation.

#### Scenario: Phrase artificielle
- **WHEN** l'utilisateur marque une phrase « Slop »
- **THEN** elle rejoint les textes de calibrage et l'app propose de la refaire

#### Scenario: Goût confirmé
- **WHEN** plusieurs phrases marquées « Slop » partagent la même tournure
- **THEN** l'app propose une règle, avec ces phrases comme exemples
