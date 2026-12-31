---
id: SPEC-0015
type: spec
name: Contrôle de continuité
justified_by: [ADR-0002, ADR-0006, ADR-0013]
---

# Spec Delta

## Purpose

Empêche le texte de contredire ce que l'histoire a déjà établi, avant que l'utilisateur ne le lise.

## ADDED Requirements

### Requirement: Contradiction avec un fait établi
L'app MUST comparer chaque paragraphe aux fiches et aux faits de la scène avant de l'afficher, et corriger celui qui les contredit.

#### Scenario: Chatte devenue chat
- **WHEN** un paragraphe parle de Minuit au masculin alors que sa fiche dit que c'est une femelle
- **THEN** le paragraphe est corrigé avant d'apparaître

### Requirement: Secret respecté
L'app MUST refuser un paragraphe où un personnage utilise une information qu'il ne connaît pas encore.

#### Scenario: Information prématurée
- **WHEN** Daphné parle du métier du beau-frère avant le chapitre où elle l'apprend
- **THEN** le paragraphe est corrigé avant d'apparaître

### Requirement: Dictée prioritaire
Quand la dictée de l'utilisateur contredit un fait, l'app MUST suivre la dictée et signaler la contradiction dans une note HRP.

#### Scenario: Changement voulu
- **WHEN** l'utilisateur dicte qu'un personnage mort entre dans la pièce
- **THEN** le chapitre s'écrit selon la dictée
- **AND** une note HRP propose de mettre le graphe à jour

### Requirement: Plafond commun
Les corrections de continuité MUST partager le plafond de corrections du chapitre et le délai maximal du jugement par paragraphe.

#### Scenario: Contrôle trop lent
- **WHEN** le contrôle dépasse le délai maximal
- **THEN** le paragraphe s'affiche avec la marque « non vérifié »
