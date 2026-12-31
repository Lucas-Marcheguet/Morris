---
id: SPEC-0018
type: spec
name: Demandes d'images
justified_by: [ADR-0003]
---

# Spec Delta

## Purpose

Permet de demander une image de la scène avec ses personnages, sans quitter le champ où l'on écrit, par une commande seule ou avec son propre prompt.

## ADDED Requirements

### Requirement: Mode Image dans le champ
L'app MUST ajouter un mode Image au champ de saisie, à côté de Histoire et HRP, et accepter la commande `/image` en début de message dans tous les modes. Après l'envoi, le champ MUST revenir en mode Histoire et garder les autres brouillons.

#### Scenario: Commande au milieu d'une dictée
- **WHEN** l'utilisateur a une dictée en cours, passe en mode Image et envoie sa demande
- **THEN** l'image est demandée et sa dictée est toujours dans le champ

#### Scenario: Commande depuis le mode Histoire
- **WHEN** l'utilisateur envoie `/image` en mode Histoire
- **THEN** l'app demande une image et n'écrit pas de chapitre

### Requirement: Commande simple
Sans texte, l'app MUST illustrer le dernier moment affiché, avec le lieu, l'heure, l'action, les personnages présents et leurs tenues.

#### Scenario: Scène à deux personnages
- **WHEN** le dernier passage montre Daphné et le personnage principal dans l'escalier, et que l'utilisateur envoie `/image`
- **THEN** l'image demandée les montre tous les deux dans l'escalier, avec leurs tenues du moment

#### Scenario: Histoire sans chapitre
- **WHEN** l'utilisateur envoie `/image` avant le premier chapitre
- **THEN** l'app répond qu'il n'y a pas encore de scène et propose d'écrire un prompt

### Requirement: Prompt personnalisé
Avec un texte, l'app MUST suivre ce texte en priorité et compléter seulement ce qu'il ne dit pas avec les fiches, la scène et la direction artistique.

#### Scenario: Prompt court
- **WHEN** l'utilisateur envoie `/image Daphné de dos sous la pluie, plan large`
- **THEN** l'image suit ce cadrage et utilise l'apparence et la tenue de Daphné

#### Scenario: Prompt qui contredit la scène
- **WHEN** le prompt donne à Daphné une robe rouge alors qu'elle porte un manteau
- **THEN** l'image montre la robe rouge
- **AND** la fiche et l'état de Daphné ne changent pas

### Requirement: Prompt envoyé tel quel
L'utilisateur MUST pouvoir désactiver le complément automatique pour une demande. L'app MUST alors envoyer son texte sans l'enrichir, avec les seuls portraits des personnages cités.

#### Scenario: Contrôle total
- **WHEN** l'utilisateur active « Tel quel » et envoie son prompt
- **THEN** le prompt final est identique à son texte

### Requirement: Prompt final visible
L'app MUST montrer le prompt final de chaque image. L'utilisateur MUST pouvoir le modifier et relancer sans repartir de zéro.

#### Scenario: Retouche
- **WHEN** l'utilisateur ouvre une image, change « nuit » en « aube » et relance
- **THEN** une nouvelle version s'ajoute et l'ancienne reste disponible

### Requirement: Illustrer un passage
L'utilisateur MUST pouvoir sélectionner un passage d'un chapitre et l'illustrer, avec l'état des personnages à ce moment de l'histoire.

#### Scenario: Ancien chapitre
- **WHEN** l'utilisateur illustre un passage du chapitre 3 et qu'un personnage s'est coupé les cheveux au chapitre 9
- **THEN** l'image utilise son apparence du chapitre 3

### Requirement: Trop de personnages
Quand la scène contient plus de personnages que le générateur n'accepte de portraits, l'app MUST garder ceux qui agissent ou que le prompt cite, et indiquer lesquels n'ont pas de portrait.

#### Scenario: Scène de groupe
- **WHEN** six personnages sont présents et que le générateur accepte quatre portraits
- **THEN** l'app envoie quatre portraits, décrit les deux autres et le signale sous l'image

### Requirement: Image dans le fil
L'image MUST apparaître dans le fil, sous le passage illustré, sans bloquer l'écriture. L'utilisateur MUST pouvoir la supprimer, la masquer avec les notes HRP ou l'inclure dans l'export.

#### Scenario: Demande pendant l'écriture
- **WHEN** l'utilisateur envoie `/image` pendant qu'un chapitre s'écrit
- **THEN** l'image illustre le dernier paragraphe affiché et le chapitre continue

### Requirement: Aucun effet sur l'histoire
Une demande d'image MUST NOT être envoyée au rédacteur, ni modifier le graphe, les fiches ou les consignes.

#### Scenario: Suite de l'histoire
- **WHEN** l'utilisateur demande une image avec un détail inventé, puis dicte la suite
- **THEN** le rédacteur ne reçoit ni la demande ni le détail

### Requirement: Limites des images
L'app MUST refuser les images sexuelles ou de nudité, avec tous les générateurs, y compris locaux et en mode « Tel quel ». Un personnage mineur ou d'âge inconnu MUST NOT apparaître dans une image suggestive.

#### Scenario: Demande refusée
- **WHEN** une demande dépasse ces limites
- **THEN** l'app n'appelle pas le générateur, explique pourquoi et garde le texte dans le champ

#### Scenario: Scène intime
- **WHEN** l'utilisateur envoie `/image` après une scène intime entre adultes
- **THEN** l'app propose un moment habillé de la scène ou le décor seul
