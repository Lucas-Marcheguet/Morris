# Spec Delta

## ADDED Requirements

### Requirement: Réponse depuis la mémoire
Une question HRP MUST pouvoir s'appuyer sur les fiches, le graphe et les chapitres anciens. La réponse MUST donner accès au passage d'origine.

#### Scenario: Question sur un secret
- **WHEN** l'utilisateur demande « Daphné sait pour la cicatrice ? »
- **THEN** l'app répond oui ou non, avec le passage où elle l'apprend s'il existe

### Requirement: Précision ajoutée à une fiche
Une précision donnée en HRP MUST devenir une proposition de modification de la fiche ou du graphe, soumise à validation.

#### Scenario: Nouveau détail
- **WHEN** l'utilisateur écrit « Siem est gauchère » en HRP
- **THEN** l'app montre la fiche de Siem avant et après, et attend sa validation

### Requirement: Correction rétroactive
Quand une précision contredit des chapitres existants, l'app MUST lister les passages touchés avant tout changement. Elle MUST NOT réécrire un chapitre sans accord.

#### Scenario: Rencontre plus ancienne
- **WHEN** l'utilisateur écrit « en fait, ils se sont croisés avant » et que trois passages disent le contraire
- **THEN** l'app liste ces trois passages
- **AND** elle propose de les réécrire en variantes ou d'appliquer le changement seulement à la suite

## MODIFIED Requirements

### Requirement: Mode jamais deviné
L'app MUST NOT changer de mode d'après le contenu du texte. Une commande tapée en début de message, comme `$nom-du-skill`, MUST lancer le skill dans tous les modes et ne pas être traitée comme une dictée.

#### Scenario: Question ambiguë
- **WHEN** l'utilisateur envoie « Est-ce qu'elle sait ? » en mode Histoire
- **THEN** l'app traite la phrase comme une dictée

#### Scenario: Commande en mode Histoire
- **WHEN** l'utilisateur envoie `$vie-hors-champ Siem` en mode Histoire
- **THEN** le skill se lance et aucun chapitre ne s'écrit
