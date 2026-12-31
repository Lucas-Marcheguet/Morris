---
id: SPEC-0023
type: spec
name: Export en livre
justified_by: [ADR-0008]
---

# Spec Delta

## Purpose

Permet d'emporter une histoire sous la forme d'un livre.

## ADDED Requirements

### Requirement: Export EPUB et PDF
L'app MUST exporter une histoire en EPUB et en PDF, avec son titre, une table des chapitres et seulement les versions choisies, sans dictées ni notes HRP.

#### Scenario: Lecture sur liseuse
- **WHEN** l'utilisateur exporte en EPUB
- **THEN** le fichier s'ouvre sur une liseuse avec une table des chapitres

#### Scenario: Échec de l'export
- **WHEN** l'export échoue
- **THEN** l'app affiche l'erreur et l'histoire reste inchangée