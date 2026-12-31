# Tasks

## 1. Vérifier les hypothèses

- [ ] 1.1 Créer le projet Next.js avec une route qui relaie un flux Mistral, la lancer dans Docker en local, et vérifier qu'un chapitre de 1 500 mots arrive en continu jusqu'au bout
- [ ] 1.2 Couper ce flux après trois phrases, le relancer avec `prefix: true`, et vérifier sur 10 essais que la suite s'enchaîne sans répéter le début
- [ ] 1.3 Fermer l'onglet pendant la génération, ouvrir un autre navigateur, et vérifier qu'il reçoit le texte manqué puis la suite
- [ ] 1.4 Noter les résultats et les temps dans `docs/hypotheses.md`, et mettre à jour `design.md` si l'une de ces hypothèses est fausse

## 2. Socle et accès

- [ ] 2.1 Ajouter Drizzle, le schéma et les migrations, et vérifier qu'ils s'appliquent sur un PostgreSQL vide lancé par Docker Compose
- [ ] 2.2 Ajouter le login, la session et la limite d'essais, et vérifier par un test que chaque route refuse un appel sans session
- [ ] 2.3 Ajouter le chiffrement des clés, et vérifier par un test qu'aucune réponse de l'API ne contient une clé
- [ ] 2.4 Ajouter le contrôle des adresses sortantes, et vérifier par des tests les adresses privées, les redirections et les noms qui pointent vers une adresse locale
- [ ] 2.5 Ajouter des journaux sans contenu, et vérifier par un test qu'une erreur de génération n'y laisse ni texte ni clé

## 3. Connexions aux modèles

- [ ] 3.1 Ajouter les providers et leurs modèles saisis librement, et vérifier avec un faux serveur, puis une vraie clé Mistral, qu'un second modèle s'ajoute sans ressaisir la clé
- [ ] 3.2 Ajouter la mesure des capacités, et vérifier que Mistral est noté « continue un texte » et Claude « ne continue pas »
- [ ] 3.3 Ajouter les tokens, le coût estimé et le plafond mensuel, et vérifier par un test que le plafond bloque un nouveau chapitre sans couper celui en cours

## 4. Écriture

- [ ] 4.1 Ajouter les histoires et leur fiche, et vérifier création, archivage et suppression avec Playwright
- [ ] 4.2 Écrire le découpage du flux en phrases, et vérifier par des tests les guillemets, les points de suspension, « M. » et les dialogues
- [ ] 4.3 Écrire la boucle d'écriture avec sauvegarde par paragraphe et demande d'arrêt, et vérifier par des tests une panne, un arrêt, un double envoi et un redémarrage
- [ ] 4.4 Ajouter le tampon en mémoire et l'abonnement au flux, et vérifier sur un build de production, avec deux navigateurs, que le texte arrive sans trou ni doublon
- [ ] 4.5 Ajouter la reprise au retour sur l'app, et vérifier sur un vrai téléphone verrouillé une minute
- [ ] 4.6 Ajouter les variantes, la modification à la main et l'export, et vérifier que la suite utilise la version choisie
- [ ] 4.7 Ajouter l'assemblage du contexte et l'indication des chapitres laissés de côté, et vérifier l'ordre et la taille par des tests

## 5. Unslop en direct

- [ ] 5.1 Écrire les sept types de règles, et vérifier par un test chaque scénario de la spec `live-unslop`
- [ ] 5.2 Ajouter la reprise et la retouche dans la boucle, et vérifier avec un faux modèle que la phrase refusée n'est jamais envoyée au navigateur
- [ ] 5.3 Ajouter le plafond et les marques, et vérifier qu'une règle impossible à satisfaire ne bloque pas le chapitre
- [ ] 5.4 Ajouter le juge de paragraphe avec sa limite de 3 s, et vérifier les cas accepté, refusé et trop lent
- [ ] 5.5 Ajouter le journal des refus et le retour à l'original, et vérifier avec Playwright
- [ ] 5.6 Ajouter le calibrage, et vérifier avec deux chapitres aimés et deux chapitres artificiels que les fréquences sont ramenées à la même longueur

## 6. Skills

- [ ] 6.1 Ajouter l'import GitHub et par fichier avec version figée, et vérifier avec `samber/cc-skills`, un dépôt sans `SKILL.md` et un `.zip` trop gros
- [ ] 6.2 Ajouter les rôles et la priorité, et vérifier par un test que le skill le plus haut gagne
- [ ] 6.3 Ajouter la conversion en règles et l'écran de validation, et vérifier avec `humaniseur-fr` que chaque règle cite son extrait et qu'aucune ne s'applique avant validation
- [ ] 6.4 Ajouter le skill lancé sur un chapitre avec comparaison, et vérifier que l'original reste choisi par défaut
- [ ] 6.5 Importer le skill de style personnel, et vérifier à la lecture sur trois chapitres de « Non plus »

## 7. Mode HRP

- [ ] 7.1 Ajouter le champ unique, les deux brouillons et le retour au mode Histoire, et vérifier au clavier, au doigt et avec un lecteur d'écran
- [ ] 7.2 Ajouter la lecture des doubles parenthèses, et vérifier par des tests les cas fermé, multiple et non fermé
- [ ] 7.3 Ajouter les réponses dans le fil avec les chapitres cités, et vérifier par un test que le contexte du rédacteur ne contient aucun échange HRP
- [ ] 7.4 Ajouter les consignes avec portée, validation et annulation, et vérifier qu'une consigne annulée disparaît du contexte
- [ ] 7.5 Ajouter l'intervention pendant l'écriture, et vérifier que le texte déjà affiché ne change pas

## 8. Goût personnel et retouches

- [ ] 8.1 Ajouter la sélection d'un passage avec « Refaire », et vérifier que le reste du chapitre ne change pas d'un caractère
- [ ] 8.2 Ajouter « J'adore », « Slop » et « Écrire comme ça », et vérifier au doigt et au clavier qu'aucune règle ne change sans validation
- [ ] 8.3 Envoyer les extraits modèles au rédacteur, et vérifier par un test qu'une phrase recopiée est refusée
- [ ] 8.4 Ajouter l'index des répétitions, et vérifier avec trente chapitres que le contrôle d'une phrase reste sous 5 ms

## 9. Mobile et serveur

- [ ] 9.1 Rendre l'app installable, et vérifier sur iPhone ou Android à 360 px avec le clavier ouvert
- [ ] 9.2 Ajouter la sauvegarde et la restauration, et vérifier l'aller-retour sur une base vide
- [ ] 9.3 Déployer avec Docker Compose et Caddy en HTTPS sur le VPS, et vérifier que le texte arrive en continu à travers Caddy et que la base n'est pas joignable depuis Internet
- [ ] 9.4 Écrire deux chapitres de bout en bout sur la version déployée, un depuis l'ordinateur et un depuis le téléphone, et noter les défauts

## Workflow follow-up

- Accepter ADR-0001, ADR-0002, ADR-0003 et ADR-0007 avant de commencer.
- Après l'archivage, reporter les en-têtes selon `docs/tracabilite.md`, puis lancer `sara check` et `adr-check`.
- Relire les changements `add-story-memory`, `add-creative-team`, `add-scene-images` et `add-voice` avec ce que cette étape a appris.
