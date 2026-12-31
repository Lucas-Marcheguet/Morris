# Spec Delta

## MODIFIED Requirements

### Requirement: Champ de saisie unique
L'app MUST proposer les modes Histoire, HRP et Image dans le même champ, avec un bouton et un raccourci clavier. Le mode actif MUST se distinguer par un texte et par l'aspect du champ, pas seulement par une couleur.

#### Scenario: Passage en HRP
- **WHEN** l'utilisateur touche le bouton de mode
- **THEN** le champ passe en HRP, sans ouvrir d'autre page ni de panneau

### Requirement: Mode jamais deviné
L'app MUST NOT changer de mode d'après le contenu du texte. Une commande tapée en début de message, comme `$nom-du-skill` ou `/image`, MUST s'exécuter dans tous les modes et ne pas être traitée comme une dictée.

#### Scenario: Question ambiguë
- **WHEN** l'utilisateur envoie « Est-ce qu'elle sait ? » en mode Histoire
- **THEN** l'app traite la phrase comme une dictée

#### Scenario: Commande en mode Histoire
- **WHEN** l'utilisateur envoie `$vie-hors-champ Siem` en mode Histoire
- **THEN** le skill se lance et aucun chapitre ne s'écrit
