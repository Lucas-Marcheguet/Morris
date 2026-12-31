# Spec Delta

## MODIFIED Requirements

### Requirement: Contexte borné et visible
L'app MUST envoyer la fiche et une mémoire de l'histoire qui tiennent dans ce que le modèle peut lire. Elle MUST signaler les chapitres résumés et ceux laissés de côté.

#### Scenario: Histoire trop longue
- **WHEN** les premiers chapitres ne tiennent plus en entier dans le contexte
- **THEN** l'app indique lesquels le rédacteur lit en entier et lesquels en résumé
