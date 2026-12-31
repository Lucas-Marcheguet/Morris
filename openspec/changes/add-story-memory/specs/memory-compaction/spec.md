---
id: SPEC-0010
type: spec
name: Résumés par niveaux
---

# Spec Delta

## Purpose

Fait tenir une longue histoire dans le contexte du modèle, en perdant le moins possible du ton et des détails qui comptent.

## ADDED Requirements

### Requirement: Mémoire par niveaux
L'app MUST envoyer les chapitres récents en entier, les scènes plus anciennes en résumé et les arcs terminés en résumé court. Les faits épinglés MUST toujours être envoyés.

#### Scenario: Histoire de quarante chapitres
- **WHEN** l'utilisateur dicte le chapitre 41
- **THEN** le contexte contient les derniers chapitres entiers, les résumés de scènes et d'arcs, et les faits épinglés
- **AND** il tient dans la limite du modèle

### Requirement: Résumé depuis le texte d'origine
L'app MUST écrire chaque résumé à partir des chapitres eux-mêmes, jamais à partir d'un autre résumé.

#### Scenario: Résumé d'un arc
- **WHEN** un arc de huit chapitres se termine
- **THEN** son résumé est écrit à partir des huit chapitres

### Requirement: Contenu d'un résumé
Un résumé MUST garder ce qui change entre les personnages, le ton de la scène et les répliques marquantes mot pour mot.

#### Scenario: Réplique importante
- **WHEN** une scène contient une réplique épinglée par l'utilisateur
- **THEN** le résumé la reprend sans la modifier

### Requirement: Résumé tenu à jour
Quand un chapitre change, l'app MUST marquer les résumés concernés et les réécrire avant le prochain chapitre. Un résumé modifié à la main MUST NOT être remplacé sans accord.

#### Scenario: Chapitre ancien modifié
- **WHEN** l'utilisateur modifie le chapitre 6
- **THEN** le résumé de sa scène et celui de son arc sont réécrits avant la suite

### Requirement: Mémoire visible
L'app MUST montrer ce que le rédacteur a reçu pour chaque chapitre, et la place prise par chaque partie.

#### Scenario: Oubli du modèle
- **WHEN** l'utilisateur ouvre la mémoire d'un chapitre où un détail a été oublié
- **THEN** il voit si ce détail était dans le contexte, et peut l'épingler

### Requirement: Reprise d'une histoire
Quand l'utilisateur revient après plusieurs jours, l'app MUST proposer un rappel de trois phrases au plus, sans rien dévoiler de ce qui n'a pas encore été écrit.

#### Scenario: Retour après une semaine
- **WHEN** l'utilisateur rouvre « Non plus » après sept jours
- **THEN** l'app affiche où en est la scène et ce qui vient de se passer, puis replie le rappel dès qu'il écrit
