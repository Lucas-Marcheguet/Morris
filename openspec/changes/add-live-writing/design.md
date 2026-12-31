# Design

## Context

Projet neuf. Les contraintes qui pèsent sur l'architecture :

- l'app tourne avec Docker sur un VPS, dans un processus permanent ;
- le téléphone peut couper la connexion à tout moment ;
- certains modèles continuent un texte commencé (Mistral, DeepSeek), d'autres non (Claude depuis la 4.6).

Un prototype avec un faux modèle a coupé et repris deux phrases fautives. La vérification de 2 340 mots a pris 3,5 ms. Rien n'a encore été testé avec un vrai modèle. C'est le rôle du groupe 1 des tâches.

## Goals / Non-Goals

**Goals:**

- Une seule boucle d'écriture, côté serveur, par laquelle passeront aussi les contrôles des étapes suivantes.
- Aucun paragraphe accepté perdu, quelle que soit la coupure.
- Une génération qui ne dépend d'aucun navigateur.

**Non-Goals:**

- Plusieurs utilisateurs ou des droits d'accès.
- Plusieurs instances de l'app.
- Des modèles de texte locaux.
- Une mémoire au-delà des chapitres récents.

## Decisions

### Boucle d'écriture sur le serveur

```text
dictée ─► contexte ─► rédacteur ─► tampon ─► règles ─► base ─► écran
                          ▲                    │
                          └── reprise ou retouche
```

1. Assembler le contexte.
2. Lire le flux et découper en phrases. Une phrase n'est complète que lorsque la suivante commence.
3. Envoyer la phrase à la sandbox. Les mots qui viennent de la dictée sont acceptés. En cas de refus, reprendre ou retoucher.
4. Enregistrer, puis envoyer au navigateur.

Le texte s'affiche par phrases.

Écarté : la boucle dans le navigateur, car elle s'arrête quand le téléphone se verrouille.

### Reprise et retouche

- **Reprise :** nouvel appel avec le texte accepté comme début de réponse, et une consigne courte qui donne la raison du refus. L'app retire du flux un éventuel doublon des derniers mots.
- **Retouche :** le petit modèle reçoit les deux phrases précédentes, la phrase refusée et la raison. Le flux principal reste dans le tampon.
- Une phrase de remplacement refusée compte dans le plafond.
- Avec la retouche, le rédacteur a déjà continué après la phrase refusée. La suite peut en dépendre.

### Génération en tâche de fond

La boucle tourne dans le processus du serveur, sans lien avec la requête qui l'a lancée. Le serveur garde en mémoire, pour chaque chapitre en cours, le texte accepté. Un navigateur qui s'abonne reçoit ce texte, puis la suite en direct. Plusieurs appareils peuvent suivre le même chapitre.

Cette mémoire est posée sur `globalThis`, car Next.js peut charger un même module plusieurs fois.

Chaque paragraphe accepté est aussi écrit en base. Quand le chapitre est terminé, le navigateur le lit en base et la mémoire est libérée.

Le bouton « Arrêter » et les consignes HRP envoyées pendant l'écriture vont directement à la boucle.

Au démarrage, la fonction `register` de `instrumentation.ts` marque « interrompu » tout chapitre resté en cours et propose de le continuer.

Écarté : une interrogation de la base toutes les deux secondes, et Redis, qui ajoute un service pour une seule instance.

### Compteur de dépense
Une seule fonction du serveur appelle les providers. Avant l'appel, elle réserve le coût estimé dans une transaction, pour que deux appels ne prennent pas le même reste. Après l'appel, elle remplace la réservation par la consommation que le provider annonce. Si l'appel échoue sans chiffre, elle garde l'estimation.

Les appels d'un chapitre commencé passent même au-delà de la limite.

### Contexte

Ordre d'envoi, du plus stable au plus changeant, pour profiter du cache des providers :

1. consignes du skill d'unslop ;
2. fiche de l'histoire ;
3. chapitres, du plus ancien au plus récent ;
4. consignes actives ;
5. dictée.

### Règles

| Type | Exemple | Vérification |
|---|---|---|
| `phrase` | « instant suspendu » | recherche sans accents ni casse |
| `pattern` | « ce n'est pas X, c'est Y » | expression régulière |
| `name` | noms bannis | mot entier |
| `quota` | 3 comparaisons par chapitre | compteur |
| `echo` | réplique répétée | mots communs entre deux répliques qui se suivent |
| `rhythm` | phrases courtes en série | longueur des dernières phrases de narration |
| `structure` | paragraphes qui commencent pareil | premiers mots des derniers paragraphes |

### Skill de départ

`skills/unslop-fr/` suit le format de Claude Code et d'OpenCode :

- `SKILL.md` : les consignes envoyées au rédacteur ;
- `rules.yaml` : les règles et leurs exemples ;
- `scripts/` : les vérificateurs Python, un par type de règle.

Les changements de l'utilisateur sont enregistrés en base, par-dessus la liste de départ.

### Sandbox de vérification

```text
app ── demande / rend ──► répartiteur ──► filtre du socket ──► Docker
 │
 └── phrases ──► sandbox 1, sandbox 2, …
```

Les vérificateurs tournent dans des sandbox Python. Leur image est fixe : image de base épinglée par son empreinte, bibliothèques verrouillées par uv, rien d'installé à l'exécution.

**Répartiteur**, écrit en Python :

- garde une sandbox prête ;
- à la demande de l'app, en réserve une libre ou en crée une, jusqu'à un maximum de 3 ;
- retire une sandbox en trop après 10 minutes sans usage ;
- supprime au démarrage les sandbox restées d'une exécution précédente.

Le nombre maximal, le délai et le moteur (`SANDBOX_RUNTIME`, `runsc` par défaut) se règlent par des variables d'environnement. Au maximum, la demande attend qu'une sandbox se libère.

**Chaque sandbox** : moteur gVisor (ADR-0019), utilisateur sans privilège, système de fichiers en lecture seule, mémoire et processeur limités, aucun secret. Elle n'est reliée qu'au réseau de vérification, sans accès à Internet, à la base, au répartiteur ni à Docker.

**Un chapitre** réserve une sandbox. L'app lui envoie les règles actives, la dictée et les chapitres choisis, et elle construit l'index des répétitions. Ensuite, chaque appel envoie une phrase et reçoit la liste des refus avec leur raison. À la fin, l'app rend la sandbox, qui oublie tout.

Si le répartiteur ou la sandbox ne répond pas, la boucle continue et marque le texte « non vérifié ».

### Répétitions entre chapitres

La sandbox construit au début de chaque chapitre un index qui garde les suites de quatre mots porteurs de sens, réduits à leur racine, pour les versions choisies des chapitres. Une phrase est comparée à cet index avant l'affichage. Les répliques comptent, mais les mots grammaticaux et les noms de la fiche sont ignorés. L'index ne repère pas une image reformulée avec d'autres mots. Nous acceptons cette limite.

### Données

| Table | Contenu |
|---|---|
| `stories` | titre, fiche, réglages |
| `story_models` | pour chaque rôle, un modèle de `models` ; deux rôles à cette étape, d'autres avec l'équipe artistique |
| `messages` | type `story` ou `ooc` (`image` plus tard), texte, échange HRP parent |
| `chapters` | dictée, variante choisie, état |
| `variants` | texte, modèle, tokens, coût estimé |
| `rejections` | phrase refusée, règle, remplacement |
| `directives` | consigne, portée, état actif |
| `rules` | type, contenu, portée, origine (départ ou ajoutée), état actif |
| `providers` | nom, type, adresse, clé chiffrée |
| `models` | provider, nom du modèle, capacités mesurées, prix |
| `usage` | date, histoire, fonction, modèle, quantité, coût estimé ou réservé |
| `limits` | portée (app, histoire, provider), période, montant, seuil d'alerte |

### Sécurité

- Login propre à l'app : un mot de passe haché dans les variables d'environnement et une session dans un cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- Clés chiffrées en AES-256-GCM. La clé maîtresse reste dans les variables d'environnement.
- Adresses sortantes en HTTPS seulement. L'adresse IP est contrôlée après la résolution DNS et à chaque redirection.
- Les modèles de cette étape n'ont aucun outil. Un chapitre ne leur donne donc aucun pouvoir. Un changement HRP est une proposition que l'app applique après validation.

### Dépendances

Next.js, React, AI SDK, PostgreSQL, Caddy, Drizzle, Vitest, Playwright. Côté vérification : Python, uv, google-re2, pytest. `deps-check` tourne avant chaque envoi.

## Risks / Trade-offs

- [La reprise en streaming se comporte mal chez Mistral] → le groupe 1 la teste en premier. En cas d'échec, tous les modèles passent par la retouche.
- [Caddy retient le flux] → vérifier à la tâche 8.3, et forcer l'envoi immédiat si besoin.
- [Le répartiteur est compromis] → il contrôle Docker : aucun port public, aucun code de skill, aucune option venant de l'appelant.
- [L'aller-retour avec la sandbox retarde chaque phrase] → mesuré à la tâche 1.4.
- [Le serveur redémarre pendant un chapitre] → les paragraphes sont en base, et un bouton « Continuer » reprend la suite.
- [Le VPS est perdu] → sauvegarde téléchargeable, à garder hors du serveur.
- [L'app est exposée sur Internet] → login, limite d'essais, base sans port public.
- [Les coupures coûtent cher sur un long contexte] → plafond de 4, ordre stable du contexte, coût affiché par chapitre.
- [Trop de règles appauvrissent le texte] → validation règle par règle, journal des refus, bouton pour remettre l'original.

## Migration Plan

Aucune donnée à migrer. Pour revenir en arrière, redéployer la version précédente : les migrations de base de cette étape ne font qu'ajouter des tables ou des colonnes.

## Open Questions

À trancher avant d'écrire le répartiteur et la sandbox :

- Que devient une sandbox réservée quand l'app s'arrête sans la rendre ? Sans échéance, trois réservations perdues bloquent tous les chapitres.
- Un script importé tourne-t-il dans la sandbox du chapitre, qui contient la dictée, ou dans une sandbox à part ?
- La sandbox offre-t-elle une route par type de tâche, ou une seule route qui exécute une tâche ?
- Quelle durée maximale pour une phrase, et pour une tâche longue comme l'essai d'une règle ?
