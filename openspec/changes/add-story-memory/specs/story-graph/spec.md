---
id: SPEC-0009
type: spec
name: Graphe de l'histoire
justified_by: [ADR-0004, ADR-0006]
---

# Spec Delta

## Purpose

Relie les choix de l'histoire à leurs causes et à leurs conséquences, et retient qui sait quoi et ce qui reste à résoudre.

## ADDED Requirements

### Requirement: Éléments du graphe
Le graphe MUST contenir des choix, des événements, des faits, des secrets, des indices et des lieux emboîtés. Les liens MUST exprimer : précède, entraîne, remplace, résout, se passe à et su par.

#### Scenario: Choix et conséquence
- **WHEN** le personnage écrit son numéro sur le bras de Daphné et que ce geste mène à « une question par jour »
- **THEN** le graphe relie le choix à l'événement par « entraîne »

### Requirement: Extraction après un chapitre
L'app MUST extraire les éléments du texte de la version choisie quand le chapitre est terminé. Chaque élément MUST pointer vers son passage d'origine.

#### Scenario: Source d'un fait
- **WHEN** l'utilisateur ouvre un fait dans le graphe
- **THEN** l'app affiche le passage du chapitre dont il vient

#### Scenario: Extraction en échec
- **WHEN** le petit modèle échoue pendant l'extraction
- **THEN** le chapitre reste disponible et l'app propose de relancer l'extraction

### Requirement: Validation des éléments importants
Les choix, les secrets et les liens de cause MUST attendre la validation de l'utilisateur. Le rédacteur MUST NOT recevoir un élément en attente comme un fait établi.

#### Scenario: Fin de chapitre
- **WHEN** l'extraction trouve un choix et deux faits simples
- **THEN** l'app demande de valider le choix en un geste et ajoute les deux faits

### Requirement: Qui sait quoi
Le graphe MUST enregistrer quels personnages connaissent un secret, et depuis quel chapitre. Le rédacteur MUST recevoir cette information pour les personnages présents.

#### Scenario: Secret inconnu d'un personnage
- **WHEN** Daphné est présente et ignore un secret lié à la scène
- **THEN** le contexte indique que Daphné ne le connaît pas

### Requirement: Fait remplacé
Quand un fait change, l'app MUST garder l'ancien avec le chapitre où il cesse d'être vrai, et utiliser le nouveau pour la suite.

#### Scenario: Déménagement
- **WHEN** un personnage déménage au chapitre 12
- **THEN** une question sur le chapitre 8 donne l'ancienne adresse et la suite utilise la nouvelle

### Requirement: Pistes ouvertes
L'app MUST lister les indices et les secrets qui ne sont pas résolus, du plus ancien au plus récent.

#### Scenario: Indice sans réponse
- **WHEN** le personnage connaît l'âge de Daphné sans explication depuis quatre chapitres
- **THEN** la piste apparaît dans la liste, avec son passage d'origine

### Requirement: Rappel par le sens et par les liens
Avant un chapitre, l'app MUST retrouver les éléments proches de la dictée, puis ceux qui leur sont reliés à deux pas au maximum.

#### Scenario: Cause ancienne
- **WHEN** la dictée concerne un événement causé par un choix fait dix chapitres plus tôt
- **THEN** le rédacteur reçoit ce choix, même si sa formulation ne ressemble pas à la dictée

### Requirement: Repartir d'un choix
L'utilisateur MUST pouvoir créer une branche à partir d'un choix. La branche MUST garder ce qui précède ce choix et ignorer ce qui le suit.

#### Scenario: Et si
- **WHEN** l'utilisateur repart du chapitre 5 avec un autre choix
- **THEN** la nouvelle branche ne connaît rien des chapitres 6 et suivants
- **AND** l'histoire d'origine ne change pas

### Requirement: Vue du graphe
L'app MUST afficher le graphe, avec des filtres par personnage, par type et par chapitre. L'utilisateur MUST pouvoir ajouter, corriger et supprimer un élément ou un lien.

#### Scenario: Lien faux
- **WHEN** l'utilisateur supprime un lien de cause inventé
- **THEN** le rédacteur ne le reçoit plus et une nouvelle extraction du même chapitre ne le recrée pas

#### Scenario: Vue sur téléphone
- **WHEN** l'utilisateur ouvre le graphe sur un écran de 360 px
- **THEN** l'app affiche les mêmes éléments en liste, avec leurs liens

### Requirement: Conditions sur les pistes
L'utilisateur et l'équipe MUST pouvoir écrire des conditions sur une piste, au format `attribut: valeur` : chapitre au plus tôt, chapitre au plus tard, événement attendu ou attribut d'un personnage.

#### Scenario: Piste liée à une relation
- **WHEN** une piste porte `au plus tôt: chapitre 8` et `si: relation de Daphné ≥ complices`
- **THEN** elle devient prête seulement quand les deux conditions sont vraies

#### Scenario: Condition impossible à lire
- **WHEN** une condition cite un attribut qui n'existe pas
- **THEN** l'app refuse de l'enregistrer et indique l'attribut en cause

### Requirement: État d'une piste
Une piste MUST être en attente, prête, en retard ou résolue. Le rédacteur MUST savoir quelles pistes il ne peut pas encore résoudre. Une piste en retard MUST être signalée, sans être résolue d'office.

#### Scenario: Révélation trop tôt
- **WHEN** la dictée touche une piste en attente
- **THEN** le rédacteur peut y faire allusion, mais ne la résout pas

#### Scenario: Révélation dictée
- **WHEN** l'utilisateur dicte lui-même la révélation
- **THEN** le chapitre la contient et la piste devient résolue

#### Scenario: Échéance dépassée
- **WHEN** le chapitre au plus tard est passé
- **THEN** l'app affiche la piste « en retard » et propose de la résoudre, de la repousser ou de l'abandonner
