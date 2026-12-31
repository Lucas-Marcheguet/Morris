# Tasks

## 1. Skills

- [ ] 1.1 Ajouter l'import GitHub et par fichier avec version figée, et vérifier avec `samber/cc-skills`, un dépôt sans `SKILL.md` et un `.zip` trop gros
- [ ] 1.2 Ajouter la mise à jour d'un skill, et vérifier que les différences s'affichent et que rien ne change avant l'accord
- [ ] 1.3 Ajouter les rôles et la priorité, et vérifier par un test que le skill le plus haut gagne
- [ ] 1.4 Ajouter la conversion en règles et l'écran de validation, et vérifier avec `humaniseur-fr` que chaque règle cite son extrait et qu'aucune ne s'applique avant validation
- [ ] 1.5 Ajouter l'écran de lecture et de validation des scripts, et vérifier qu'aucun ne tourne avant, ni après une mise à jour
- [ ] 1.6 Exécuter les scripts validés dans la sandbox, et vérifier avec un script d'essai qu'il ne peut ni joindre Internet, ni lire une clé ou la base, ni écrire un fichier, ni tourner sans fin
- [ ] 1.7 Ajouter le skill lancé sur un chapitre avec comparaison, et vérifier que l'original reste choisi par défaut
- [ ] 1.8 Importer le skill de style personnel, et vérifier à la lecture sur trois chapitres de « Non plus »
- [ ] 1.9 Ouvrir les fichiers importés dans une sandbox, et vérifier avec une archive à chemin sortant et une archive trop grosse une fois ouverte

## 2. Juge et calibrage

- [ ] 2.1 Ajouter le juge de paragraphe avec sa limite de 3 s, et vérifier les cas accepté, refusé et trop lent, et qu'une phrase dictée n'est jamais corrigée
- [ ] 2.2 Ajouter le calibrage, et vérifier avec deux chapitres aimés et deux chapitres artificiels que les fréquences sont ramenées à la même longueur
- [ ] 2.3 Ajouter l'essai à blanc d'une règle, et vérifier qu'il liste les refus sans modifier un chapitre

## 3. Goût personnel

- [ ] 3.1 Ajouter « J'adore », « Slop » et « Écrire comme ça », et vérifier au doigt et au clavier qu'aucune règle ne change sans validation
- [ ] 3.2 Envoyer les extraits modèles au rédacteur, et vérifier par un test qu'une phrase recopiée est refusée

## Workflow follow-up

- Accepter les ADR-0009 et 0015 et commencer après l'archivage de `add-live-writing`.
- Après l'archivage, reporter les en-têtes selon `docs/tracabilite.md`, puis lancer `sara check` et `adr-check`.
