---
id: SPEC-0012
type: spec
name: Vie hors champ
justified_by: [ADR-0004]
---

# Spec Delta

## Purpose

Permet de demander ce qu'un personnage absent a vécu, à partir des intrigues qui le concernent déjà, jamais au hasard.

## ADDED Requirements

### Requirement: Lancé par l'utilisateur
La vie hors champ MUST être un skill fourni avec l'app, lancé par l'utilisateur avec `$vie-hors-champ` et le nom d'un personnage. L'app MUST NOT le lancer d'elle-même.

#### Scenario: Demande simple
- **WHEN** l'utilisateur envoie `$vie-hors-champ Siem` en HRP
- **THEN** l'app cherche ce que Siem a pu vivre depuis sa dernière apparition

### Requirement: Intrigues existantes d'abord
Le skill MUST chercher d'abord les pistes ouvertes, les conséquences et les secrets liés au personnage. Il MUST passer à ses buts et à ses attributs seulement si aucune intrigue ne convient.

#### Scenario: Intrigue utilisable
- **WHEN** une piste ouverte concerne Siem
- **THEN** au moins une proposition la fait avancer et montre le passage d'où elle vient

#### Scenario: Rien d'utilisable
- **WHEN** ni le graphe ni la fiche ne donnent de matière
- **THEN** l'app le dit et demande une direction, sans inventer d'événement

### Requirement: Propositions justifiées
Le skill MUST proposer deux ou trois développements. Chacun MUST citer l'élément du graphe ou de la fiche qui le justifie, tenir dans le temps écoulé et respecter les conditions des pistes.

#### Scenario: Temps trop court
- **WHEN** deux jours ont passé depuis la dernière apparition de Siem
- **THEN** aucune proposition ne lui fait vivre un voyage de trois semaines

#### Scenario: Piste pas encore prête
- **WHEN** une piste ne doit pas être résolue avant le chapitre 12
- **THEN** une proposition peut l'approfondir, mais pas la résoudre au chapitre 9

### Requirement: Ajout au graphe
Un développement validé MUST rejoindre le graphe comme un événement hors champ, connu seulement des personnages concernés. Il MUST NOT apparaître dans un chapitre avant que l'histoire l'amène.

#### Scenario: Retour du personnage
- **WHEN** Siem revient dans une scène après un développement validé
- **THEN** le rédacteur sait ce qu'elle a vécu et que Daphné l'ignore encore
