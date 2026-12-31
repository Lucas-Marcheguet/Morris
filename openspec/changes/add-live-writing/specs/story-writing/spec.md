---
id: SPEC-0007
type: spec
name: Écriture d'histoires
justified_by: [ADR-0001, ADR-0002, ADR-0003]
---

# Spec Delta

## Purpose

Permet d'écrire une histoire chapitre par chapitre en dictant la suite, sans jamais perdre de texte, sur ordinateur comme sur téléphone.

## ADDED Requirements

### Requirement: Histoire et fiche libre
L'app MUST permettre de créer, renommer, archiver et supprimer des histoires. Chaque histoire MUST avoir une fiche en Markdown, des skills actifs et des modèles choisis.

#### Scenario: Création d'une histoire
- **WHEN** l'utilisateur crée une histoire avec un titre et une fiche
- **THEN** l'histoire s'ouvre sur un fil vide, avec les modèles et les skills par défaut

#### Scenario: Suppression d'une histoire
- **WHEN** l'utilisateur supprime une histoire
- **THEN** l'app demande de confirmer en affichant son titre
- **AND** l'histoire disparaît avec ses chapitres et ses notes HRP

### Requirement: Chapitre écrit en continu
L'app MUST écrire la suite à partir de la dictée de l'utilisateur et afficher le texte accepté pendant que la génération continue.

#### Scenario: Dictée simple
- **WHEN** l'utilisateur envoie une dictée en mode Histoire
- **THEN** le chapitre apparaît par phrases entières, avant la fin de la génération

### Requirement: Une seule génération par histoire
L'app MUST refuser de lancer un deuxième chapitre tant qu'un chapitre de la même histoire est en cours d'écriture.

#### Scenario: Envoi depuis deux appareils
- **WHEN** un chapitre s'écrit et que l'utilisateur envoie une autre dictée depuis son téléphone
- **THEN** l'app garde la dictée dans le champ et indique qu'un chapitre est en cours

### Requirement: Sauvegarde au fil du texte
L'app MUST enregistrer chaque paragraphe dès qu'il est accepté.

#### Scenario: Panne pendant un chapitre
- **WHEN** la génération échoue après trois paragraphes acceptés
- **THEN** les trois paragraphes sont toujours là après un rechargement de la page

### Requirement: Écriture qui survit à une déconnexion
L'app MUST continuer le chapitre quand l'appareil se déconnecte, et afficher l'avancement réel au retour.

#### Scenario: Téléphone verrouillé
- **WHEN** l'utilisateur verrouille son téléphone pendant un chapitre, puis revient une minute plus tard
- **THEN** l'app affiche le texte écrit entre-temps et la suite continue d'arriver

#### Scenario: Changement d'appareil
- **WHEN** l'utilisateur lance un chapitre sur son ordinateur, puis ouvre l'histoire sur son téléphone
- **THEN** le téléphone affiche le texte déjà écrit et reçoit la suite

### Requirement: Arrêt et suite d'un chapitre
L'utilisateur MUST pouvoir arrêter un chapitre, puis le faire continuer. Un chapitre interrompu par un redémarrage du serveur MUST pouvoir être continué.

#### Scenario: Arrêt volontaire
- **WHEN** l'utilisateur touche « Arrêter »
- **THEN** l'appel au modèle s'arrête et le texte accepté est gardé
- **AND** un bouton « Continuer » apparaît

#### Scenario: Serveur redémarré
- **WHEN** le serveur redémarre pendant un chapitre
- **THEN** les paragraphes enregistrés sont gardés et un bouton « Continuer » apparaît

### Requirement: Variantes d'un chapitre
L'app MUST garder les versions précédentes quand un chapitre est régénéré, et utiliser seulement la version choisie pour la suite.

#### Scenario: Retour à une ancienne version
- **WHEN** l'utilisateur régénère un chapitre, puis choisit la première version
- **THEN** le chapitre suivant s'appuie sur la première version

### Requirement: Modification à la main
L'utilisateur MUST pouvoir modifier un chapitre terminé. Le texte modifié MUST remplacer l'original dans la suite de l'histoire.

#### Scenario: Correction d'un prénom
- **WHEN** l'utilisateur corrige un prénom dans le dernier chapitre et dicte la suite
- **THEN** le rédacteur reçoit le prénom corrigé

### Requirement: Contexte borné et visible
L'app MUST envoyer la fiche et autant de chapitres récents que le modèle peut en lire. Elle MUST signaler les chapitres laissés de côté.

#### Scenario: Histoire trop longue
- **WHEN** les premiers chapitres ne tiennent plus dans le contexte
- **THEN** l'app indique à partir de quel chapitre le rédacteur lit l'histoire

### Requirement: Export de l'histoire
L'app MUST exporter une histoire en Markdown, avec seulement les versions choisies des chapitres.

#### Scenario: Export d'une histoire annotée
- **WHEN** l'utilisateur exporte une histoire qui contient des notes HRP
- **THEN** le fichier contient les chapitres, sans dictées ni notes HRP

### Requirement: Usage sur téléphone
L'app MUST s'installer sur l'écran d'accueil et rester entièrement utilisable sur un écran de 360 px de large.

#### Scenario: Écriture au clavier du téléphone
- **WHEN** l'utilisateur ouvre le clavier sur un écran de 360 px
- **THEN** le champ, le choix du mode et le bouton d'envoi restent visibles

### Requirement: Retouche d'un passage
L'utilisateur MUST pouvoir refaire une phrase ou un passage choisi, avec ou sans consigne, sans changer le reste du chapitre. L'original MUST rester récupérable.

#### Scenario: Une seule réplique
- **WHEN** l'utilisateur sélectionne une réplique et demande « plus drôle »
- **THEN** seule cette réplique change, en restant cohérente avec les phrases voisines

#### Scenario: Passage suivi d'autres chapitres
- **WHEN** l'utilisateur retouche un passage d'un ancien chapitre
- **THEN** l'app garde les chapitres suivants et indique qu'ils ont été écrits avec l'ancien passage
