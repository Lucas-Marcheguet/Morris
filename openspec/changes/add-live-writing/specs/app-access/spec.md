---
id: SPEC-0001
type: spec
name: Accès à l'app
justified_by: [ADR-0011]
---

# Spec Delta

## Purpose

Réserve l'app à son propriétaire, protège ses clés et ses textes, et lui permet de les sauvegarder.

## ADDED Requirements

### Requirement: Accès réservé au propriétaire
L'app MUST exiger une connexion pour toutes les pages et toutes les routes, sauf la page de connexion et ses ressources.

#### Scenario: Appel sans session
- **WHEN** une requête sans session valide appelle une route de génération
- **THEN** l'app la refuse sans appeler de provider

#### Scenario: Essais répétés
- **WHEN** dix mots de passe faux arrivent en moins de quinze minutes
- **THEN** l'app refuse les essais suivants pendant quinze minutes

### Requirement: Clés protégées
L'app MUST chiffrer les clés des providers dans la base. Elle MUST NOT les renvoyer au navigateur après leur enregistrement.

#### Scenario: Consultation d'un provider
- **WHEN** l'utilisateur ouvre un provider enregistré
- **THEN** l'app montre seulement les quatre derniers caractères de la clé

### Requirement: Adresses internes refusées
L'app MUST refuser un provider ou un import qui pointe vers une adresse locale ou privée, même après une redirection.

#### Scenario: Redirection vers une adresse privée
- **WHEN** l'adresse d'un provider redirige vers `169.254.169.254`
- **THEN** l'app bloque l'appel et affiche une erreur

### Requirement: Texte affiché sans risque
L'app MUST afficher les chapitres, les skills et les réponses des modèles sans exécuter le HTML ou le code qu'ils contiennent.

#### Scenario: Balise dans un chapitre
- **WHEN** un modèle écrit une balise `<script>` dans un chapitre
- **THEN** elle ne s'exécute pas

### Requirement: Journaux sans contenu privé
Les journaux techniques MUST NOT contenir de texte d'histoire, de message HRP ou de clé.

#### Scenario: Erreur pendant un chapitre
- **WHEN** une génération échoue
- **THEN** le journal contient l'identifiant du chapitre, le provider et le type d'erreur, sans extrait du texte

### Requirement: Sauvegarde complète
L'app MUST exporter toutes les données dans un fichier et les restaurer dans une installation vide. Le fichier MUST NOT contenir les clés.

#### Scenario: Restauration
- **WHEN** l'utilisateur importe sa sauvegarde dans une installation vide
- **THEN** il retrouve toutes ses données, dont ses histoires, variantes, règles et notes HRP
- **AND** l'app lui demande de saisir ses clés à nouveau
