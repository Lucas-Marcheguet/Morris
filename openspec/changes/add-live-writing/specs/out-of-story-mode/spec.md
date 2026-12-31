---
id: SPEC-0004
type: spec
name: Mode HRP
justified_by: [ADR-0003]
---

# Spec Delta

## Purpose

Permet de poser une question, préciser une information ou changer un réglage hors de l'histoire, sans quitter le champ où l'on écrit.

## ADDED Requirements

### Requirement: Champ de saisie unique
L'app MUST proposer les modes Histoire et HRP dans le même champ, avec un bouton et un raccourci clavier. Le mode actif MUST se distinguer par un texte et par l'aspect du champ, pas seulement par une couleur.

#### Scenario: Passage en HRP
- **WHEN** l'utilisateur touche le bouton de mode
- **THEN** le champ passe en HRP, sans ouvrir d'autre page ni de panneau

### Requirement: Mode jamais deviné
L'app MUST NOT changer de mode d'après le contenu du texte.

#### Scenario: Question ambiguë
- **WHEN** l'utilisateur envoie « Est-ce qu'elle sait ? » en mode Histoire
- **THEN** l'app traite la phrase comme une dictée

### Requirement: Remarque dans une dictée
En mode Histoire, l'app MUST traiter le texte entre doubles parenthèses comme une consigne HRP et le retirer de la dictée.

#### Scenario: Dictée avec une consigne
- **WHEN** l'utilisateur envoie « Je la rattrape ((plus lent que la dernière fois)) »
- **THEN** la dictée devient « Je la rattrape »
- **AND** « plus lent que la dernière fois » s'applique au chapitre demandé

#### Scenario: Parenthèses non fermées
- **WHEN** la dictée contient « (( » sans « )) »
- **THEN** l'app n'envoie rien et montre où la parenthèse s'ouvre

### Requirement: Brouillon conservé
L'app MUST garder un brouillon séparé pour chaque mode.

#### Scenario: Question au milieu d'une dictée
- **WHEN** l'utilisateur commence une dictée, passe en HRP, envoie une question et revient
- **THEN** sa dictée est toujours dans le champ

### Requirement: Retour au mode Histoire
L'app MUST revenir en mode Histoire après chaque envoi HRP. L'utilisateur MUST pouvoir poursuivre un échange HRP depuis sa note.

#### Scenario: Suite d'un échange
- **WHEN** l'utilisateur touche une note HRP
- **THEN** le champ passe en HRP et sa question suivante continue cet échange

### Requirement: Notes dans le fil
L'app MUST afficher les échanges HRP dans le fil, distincts du chapitre et repliables. L'utilisateur MUST pouvoir les masquer tous.

#### Scenario: Relecture au propre
- **WHEN** l'utilisateur masque les notes HRP
- **THEN** seuls les chapitres restent visibles

### Requirement: Séparation avec le rédacteur
L'app MUST NOT envoyer les échanges HRP au rédacteur. Seules les consignes actives MUST lui être envoyées.

#### Scenario: Question sans consigne
- **WHEN** l'utilisateur pose une question HRP, puis dicte la suite
- **THEN** le rédacteur ne reçoit ni la question ni la réponse

### Requirement: Question sans effet
Une question HRP MUST NOT modifier l'histoire, sa fiche ou ses réglages. La réponse MUST citer les chapitres utilisés, ou dire que l'information n'existe pas.

#### Scenario: Information absente
- **WHEN** l'utilisateur demande la couleur des yeux d'un personnage jamais décrite
- **THEN** l'app répond que ce n'est pas précisé et propose de l'ajouter à la fiche

### Requirement: Changement validé et annulable
Un changement durable demandé en HRP MUST s'afficher avant et après, avec sa portée : ce chapitre, cette histoire ou toutes les histoires. Il MUST attendre la validation de l'utilisateur et rester annulable.

#### Scenario: Réglage de rythme
- **WHEN** l'utilisateur écrit « ralentis la romance » en HRP
- **THEN** l'app propose une consigne et une portée, avec « Valider » et « Annuler »
- **AND** la consigne validée apparaît dans la liste des consignes actives

### Requirement: Intervention pendant l'écriture
Le champ HRP MUST rester utilisable pendant une génération. Une consigne envoyée à ce moment MUST s'appliquer au chapitre en cours à partir de la phrase suivante.

#### Scenario: Consigne en plein chapitre
- **WHEN** l'utilisateur envoie « ralentis » en HRP pendant l'écriture
- **THEN** le texte affiché ne change pas et la suite tient compte de la consigne
- **AND** l'app propose ensuite d'en faire une consigne durable
