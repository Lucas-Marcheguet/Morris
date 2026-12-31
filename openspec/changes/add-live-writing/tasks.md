# Tasks

## 1. Vérifier les hypothèses

- [ ] 1.1 Créer le projet Next.js avec une route qui relaie un flux Mistral, la lancer dans Docker en local, et vérifier qu'un chapitre de 1 500 mots arrive en continu jusqu'au bout
- [ ] 1.2 Couper ce flux après trois phrases, le relancer avec `prefix: true`, et vérifier sur 10 essais que la suite s'enchaîne sans répéter le début
- [ ] 1.3 Fermer l'onglet pendant la génération, ouvrir un autre navigateur, et vérifier qu'il reçoit le texte manqué puis la suite
- [ ] 1.4 Appeler un conteneur Python depuis la route, vérifier sur 1 000 phrases que l'aller-retour reste sous 20 ms, et mesurer le temps de création d'un conteneur
- [ ] 1.5 Noter les résultats et les temps dans `docs/hypotheses.md`, et mettre à jour `design.md` si l'une de ces hypothèses est fausse

## 2. Socle et accès

- [ ] 2.1 Ajouter Drizzle, le schéma et les migrations, et vérifier qu'ils s'appliquent sur un PostgreSQL vide lancé par Docker Compose
- [ ] 2.2 Ajouter le login, la session et la limite d'essais, et vérifier par un test que chaque route refuse un appel sans session
- [ ] 2.3 Ajouter le chiffrement des clés, et vérifier par un test qu'aucune réponse de l'API ne contient une clé
- [ ] 2.4 Ajouter le contrôle des adresses sortantes, et vérifier par des tests les adresses privées, les redirections et les noms qui pointent vers une adresse locale
- [ ] 2.5 Ajouter des journaux sans contenu, et vérifier par un test qu'une erreur de génération n'y laisse ni texte ni clé
- [ ] 2.6 Afficher chapitres et réponses sans exécuter leur contenu, et vérifier par un test qu'une balise `<script>` écrite par un faux modèle ne s'exécute pas

## 3. Connexions aux modèles

- [ ] 3.1 Ajouter les providers et leurs modèles saisis librement, et vérifier avec un faux serveur, puis une vraie clé Mistral, qu'un second modèle s'ajoute sans ressaisir la clé
- [ ] 3.2 Ajouter la mesure des capacités, et vérifier que Mistral est noté « continue un texte » et Claude « ne continue pas »
- [ ] 3.3 Ajouter le choix du modèle de chaque rôle par histoire, et vérifier que le chapitre suivant utilise le nouveau modèle avec le même contexte
- [ ] 3.4 Ajouter « Réessayer » et « Continuer avec un autre modèle », et vérifier avec un faux provider limité que le texte accepté est gardé

## 4. Coût

- [ ] 4.1 Ajouter le point unique des appels payants et leur enregistrement, et vérifier par un test qu'aucun appel à un provider ne passe à côté
- [ ] 4.2 Ajouter les limites, l'alerte et le blocage, et vérifier par des tests qu'un nouveau chapitre est refusé sans couper celui en cours
- [ ] 4.3 Ajouter la réservation du coût estimé, et vérifier que deux chapitres lancés en même temps ne prennent pas le même reste
- [ ] 4.4 Ajouter l'écran de suivi global, et vérifier avec Playwright à 360 px que les totaux correspondent aux appels enregistrés
- [ ] 4.5 Ajouter le blocage des modèles au prix inconnu, et vérifier que l'app propose de saisir le prix

## 5. Écriture

- [ ] 5.1 Ajouter les histoires et leur fiche, et vérifier création, archivage et suppression avec Playwright
- [ ] 5.2 Écrire le découpage du flux en phrases, et vérifier par des tests les guillemets, les points de suspension, « M. » et les dialogues
- [ ] 5.3 Écrire la boucle d'écriture avec sauvegarde par paragraphe et demande d'arrêt, et vérifier par des tests une panne, un arrêt, un double envoi et un redémarrage
- [ ] 5.4 Ajouter le tampon en mémoire et l'abonnement au flux, et vérifier sur un build de production, avec deux navigateurs, que le texte arrive sans trou ni doublon
- [ ] 5.5 Ajouter la reprise au retour sur l'app, et vérifier sur un vrai téléphone verrouillé une minute
- [ ] 5.6 Ajouter les variantes, la modification à la main et l'export, et vérifier que la suite utilise la version choisie
- [ ] 5.7 Ajouter l'assemblage du contexte avec les consignes du skill et l'indication des chapitres laissés de côté, et vérifier l'ordre et la taille par des tests
- [ ] 5.8 Ajouter la sélection d'un passage avec « Refaire », et vérifier que le reste du chapitre ne change pas d'un caractère

## 6. Unslop en direct

- [ ] 6.1 Ajouter l'image de sandbox et le répartiteur à Docker Compose, et vérifier qu'une sandbox tourne avec gVisor et ne joint ni Internet, ni la base, ni le répartiteur, ni Docker
- [ ] 6.2 Écrire les vérificateurs des sept types de règles dans `skills/unslop-fr/scripts`, et vérifier avec pytest chaque scénario de la spec `live-unslop`
- [ ] 6.3 Ajouter la reprise et la retouche dans la boucle, et vérifier avec un faux modèle que la phrase refusée n'est jamais envoyée au navigateur
- [ ] 6.4 Ajouter le plafond et les marques, et vérifier qu'une règle impossible à satisfaire ne bloque pas le chapitre
- [ ] 6.5 Ajouter le journal des refus et le retour à l'original, et vérifier avec Playwright
- [ ] 6.6 Écrire le skill de départ `skills/unslop-fr` avec ses règles en français, et vérifier par un test que chaque règle refuse son exemple et accepte son contre-exemple
- [ ] 6.7 Ajouter l'écran des règles (ajouter, modifier, désactiver), et vérifier qu'un changement de l'utilisateur survit à une mise à jour du skill de départ
- [ ] 6.8 Accepter les mots dictés, et vérifier par des tests une expression bannie dictée, la même expression inventée par le modèle et une réplique dictée
- [ ] 6.9 Ajouter l'index des répétitions dans la sandbox, et vérifier avec trente chapitres que le contrôle d'une phrase reste sous 5 ms
- [ ] 6.10 Ajouter la marque « non vérifié », et vérifier qu'un arrêt de la sandbox pendant un chapitre ne bloque pas l'écriture
- [ ] 6.11 Faire grandir la réserve, et vérifier avec quatre chapitres en parallèle que le quatrième attend et que les sandbox en trop disparaissent

## 7. Mode HRP

- [ ] 7.1 Ajouter le champ unique, les deux brouillons et le retour au mode Histoire, et vérifier au clavier, au doigt et avec un lecteur d'écran
- [ ] 7.2 Ajouter la lecture des doubles parenthèses, et vérifier par des tests les cas fermé, multiple et non fermé
- [ ] 7.3 Ajouter les réponses dans le fil avec les chapitres cités, et vérifier par un test que le contexte du rédacteur ne contient aucun échange HRP
- [ ] 7.4 Ajouter les consignes avec portée, validation et annulation, et vérifier qu'une consigne annulée disparaît du contexte
- [ ] 7.5 Ajouter l'intervention pendant l'écriture, et vérifier que le texte déjà affiché ne change pas
- [ ] 7.6 Ajouter le repli et le masquage des notes HRP, et vérifier avec Playwright que seuls les chapitres restent visibles

## 8. Mobile et serveur

- [ ] 8.1 Rendre l'app installable, et vérifier sur iPhone ou Android à 360 px avec le clavier ouvert
- [ ] 8.2 Ajouter la sauvegarde et la restauration, et vérifier l'aller-retour sur une base vide
- [ ] 8.3 Déployer avec Docker Compose et Caddy en HTTPS sur le VPS, et vérifier que le texte arrive en continu à travers Caddy et que ni la base, ni le répartiteur, ni les sandbox ne sont joignables depuis Internet
- [ ] 8.4 Écrire deux chapitres de bout en bout sur la version déployée, un depuis l'ordinateur et un depuis le téléphone, et noter les défauts

## Workflow follow-up

- Accepter les ADR-0001, 0002, 0003, 0007, 0008, 0010 à 0015, 0017 et 0019 avant de commencer.
- Après l'archivage, reporter les en-têtes selon `docs/tracabilite.md`, puis lancer `sara check` et `adr-check`.
- Relire les changements `add-skills-and-taste`, `add-story-memory`, `add-creative-team`, `add-scene-images`, `add-voice`, `add-game-mechanics` et `add-book-export` avec ce que cette étape a appris.
