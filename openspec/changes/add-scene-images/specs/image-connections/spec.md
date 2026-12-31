---
id: SPEC-0019
type: spec
name: Générateurs d'images
---

# Spec Delta

## Purpose

Permet de brancher un générateur d'images en ligne ou local, et de rester dans son quota sans y penser.

## ADDED Requirements

### Requirement: Générateurs en ligne
L'app MUST permettre d'ajouter un générateur en ligne, de le tester et de noter s'il accepte des images de référence.

#### Scenario: Ajout d'un générateur
- **WHEN** l'utilisateur ajoute un générateur avec une clé valide
- **THEN** l'app crée une image de test et l'affiche

### Requirement: Générateur local
L'app MUST pouvoir utiliser un ComfyUI local, appelé par le navigateur et non par le serveur. L'image créée MUST ensuite être visible sur les autres appareils.

#### Scenario: Première connexion
- **WHEN** l'utilisateur ajoute un ComfyUI local et que le navigateur demande une autorisation
- **THEN** l'app explique pourquoi avant la demande
- **AND** elle indique quoi corriger si la connexion échoue

#### Scenario: Ordinateur éteint
- **WHEN** l'utilisateur écrit depuis son téléphone et que le générateur local ne répond pas
- **THEN** l'app utilise le générateur de repli s'il existe, sinon elle garde l'image en attente

### Requirement: Quota quotidien
L'utilisateur MUST pouvoir fixer un nombre maximal d'images par jour et par générateur.

#### Scenario: Quota atteint
- **WHEN** le maximum du jour est atteint
- **THEN** l'app passe au générateur de repli ou garde l'image en attente jusqu'au lendemain
