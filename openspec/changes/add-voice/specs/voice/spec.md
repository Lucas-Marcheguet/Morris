---
id: SPEC-0020
type: spec
name: Voix
---

# Spec Delta

## Purpose

Permet de dicter la suite d'une histoire à la voix et d'écouter ses chapitres, surtout depuis un téléphone.

## ADDED Requirements

### Requirement: Dictée vocale
L'utilisateur MUST pouvoir dicter dans le champ, quel que soit le mode. Le texte reconnu MUST rester modifiable, et l'app MUST NOT l'envoyer sans action de l'utilisateur.

#### Scenario: Dictée en marchant
- **WHEN** l'utilisateur dicte une phrase depuis son téléphone
- **THEN** le texte s'ajoute à son brouillon et attend son envoi

#### Scenario: Micro refusé
- **WHEN** le navigateur refuse l'accès au micro
- **THEN** l'app explique comment l'autoriser et le champ reste utilisable au clavier

### Requirement: Noms de l'histoire reconnus
La transcription MUST tenir compte des noms des personnages et des lieux de l'histoire.

#### Scenario: Prénom peu courant
- **WHEN** l'utilisateur prononce « Siem »
- **THEN** le texte contient « Siem » et non un mot proche

### Requirement: Écoute d'un chapitre
L'utilisateur MUST pouvoir écouter un chapitre, le mettre en pause, changer la vitesse et reprendre au même endroit. Les notes HRP MUST NOT être lues.

#### Scenario: Écran verrouillé
- **WHEN** l'utilisateur verrouille son téléphone pendant l'écoute
- **THEN** la lecture continue
