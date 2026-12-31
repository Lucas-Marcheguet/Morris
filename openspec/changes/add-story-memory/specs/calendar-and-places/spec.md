---
id: SPEC-0024
type: spec
name: Calendrier et lieux
justified_by: [ADR-0004, ADR-0006, ADR-0013]
---

# Spec Delta

## Purpose

Garde l'histoire située dans le temps et l'espace : dates, heures, âges, rendez-vous, lieux et trajets.

## ADDED Requirements

### Requirement: Repères de chaque scène
Chaque scène MUST avoir une date ou un ordre dans le temps, un moment de la journée ou une heure, et un lieu, précis ou approximatifs. L'app MUST les relever avec leur passage, sans inventer ce que le texte ne dit pas. L'utilisateur MUST pouvoir les corriger, et sa correction MUST l'emporter. Ils MUST suivre la version choisie de chaque chapitre.

#### Scenario: Date floue
- **WHEN** un chapitre dit seulement « quelques jours plus tard »
- **THEN** l'app garde l'ordre des scènes, sans inventer de date ni signaler d'erreur

#### Scenario: Heure corrigée
- **WHEN** l'utilisateur remplace « soir » par « 23 h »
- **THEN** la suite et les calculs partent de 23 h

### Requirement: Repères donnés au rédacteur
Avant un chapitre, le rédacteur MUST recevoir la date, le jour, la saison, l'heure, le lieu, les personnages présents, et les rendez-vous et anniversaires proches, quand ils sont connus. La dictée MUST l'emporter sur ces repères.

#### Scenario: Lendemain dicté
- **WHEN** la scène se termine un vendredi soir et que l'utilisateur dicte « le lendemain matin »
- **THEN** le rédacteur sait que la scène se passe un samedi matin

### Requirement: Temps écoulé
L'app MUST calculer le temps écoulé entre deux scènes datées. Un retour en arrière MUST garder sa propre date sans déplacer le présent de l'histoire.

#### Scenario: Souvenir
- **WHEN** un chapitre raconte une scène d'il y a dix ans
- **THEN** le chapitre suivant reprend à la date d'avant le souvenir

### Requirement: Anniversaires et âges
Un personnage MUST pouvoir avoir une date de naissance. L'app MUST calculer son âge à la date de chaque scène et signaler les anniversaires proches.

#### Scenario: Anniversaire dans la semaine
- **WHEN** la scène se passe trois jours avant l'anniversaire de Daphné
- **THEN** l'app le signale et le rédacteur le sait

#### Scenario: Année inconnue
- **WHEN** la fiche donne le jour et le mois, sans l'année
- **THEN** l'anniversaire est signalé et aucun âge n'est calculé

### Requirement: Rendez-vous et échéances
L'app MUST proposer de noter un rendez-vous ou une échéance annoncés dans un chapitre, puis les rappeler à leur approche. Un rendez-vous manqué MUST être signalé, sans être résolu d'office.

#### Scenario: Rendez-vous noté
- **WHEN** un personnage dit « samedi à 20 h, au restaurant » et que l'utilisateur valide
- **THEN** le rendez-vous apparaît au calendrier avec son lieu et son passage

### Requirement: Fiches de lieux
Un lieu MUST avoir une fiche : description, lieu qui le contient et attributs, comme des horaires. L'app MUST proposer ces fiches depuis les chapitres, sans les enregistrer avant validation. Le rédacteur MUST recevoir la fiche du lieu de la scène.

#### Scenario: Lieu fermé
- **WHEN** la fiche du restaurant dit qu'il ferme le lundi et qu'un chapitre l'ouvre un lundi
- **THEN** l'app signale la contradiction avec le passage

### Requirement: Trajets et présences
L'utilisateur MUST pouvoir donner la durée d'un trajet entre deux lieux, et l'app MUST proposer celles que le texte affirme. L'app MUST signaler un trajet impossible ou un personnage à deux endroits à la fois, sans corriger d'office.

#### Scenario: Deux lieux à la fois
- **WHEN** un personnage est dans deux villes à la même heure
- **THEN** l'app signale l'incompatibilité avec les deux passages

#### Scenario: Trajet trop court
- **WHEN** un trajet dure trois heures et qu'un personnage le fait en dix minutes
- **THEN** l'app le signale avec la durée attendue

### Requirement: Vue calendrier
L'app MUST montrer les scènes, les événements, les anniversaires et les rendez-vous dans l'ordre du temps, avec des filtres par personnage et par lieu.

#### Scenario: Sur téléphone
- **WHEN** l'utilisateur ouvre le calendrier sur un écran de 360 px
- **THEN** l'app l'affiche en liste chronologique
