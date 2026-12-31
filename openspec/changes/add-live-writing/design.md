# Design

## Context

Projet neuf. Les contraintes qui pèsent sur l'architecture :

- une fonction Vercel dure 300 s au maximum, et l'offre gratuite inclut 4 h de calcul et 360 Go-heures de mémoire par mois ;
- l'attente d'un modèle ne compte pas dans le calcul, mais compte dans la mémoire ;
- le téléphone peut couper la connexion à tout moment ;
- certains modèles continuent un texte commencé (Mistral, DeepSeek), d'autres non (Claude depuis la 4.6).

Un prototype avec un faux modèle a coupé et repris deux phrases fautives. La vérification de 2 340 mots a pris 3,5 ms. Rien n'a encore été testé avec un vrai modèle : c'est le rôle du groupe 1 des tâches.

## Goals / Non-Goals

**Goals:**

- Une seule boucle d'écriture, côté serveur, par laquelle passeront aussi les contrôles des étapes suivantes.
- Aucun texte perdu, quelle que soit la coupure.
- Le même code sur Vercel et dans Docker.

**Non-Goals:**

- Plusieurs utilisateurs ou des droits d'accès.
- Des modèles de texte locaux depuis la version hébergée.
- Une mémoire au-delà des chapitres récents.

## Decisions

### Boucle d'écriture sur le serveur

```text
dictée ─► contexte ─► rédacteur ─► tampon ─► règles ─► juge ─► base ─► écran
                          ▲                    │         │
                          └── reprise ou retouche ◄──────┘
```

1. Assembler le contexte.
2. Lire le flux et découper en phrases. Une phrase n'est complète que lorsque la suivante commence.
3. Appliquer les règles. En cas de refus, reprendre ou retoucher.
4. À la fin d'un paragraphe, l'envoyer au juge si le skill a des critères. Le rédacteur continue pendant ce temps.
5. Enregistrer, puis envoyer au navigateur.

Avec le juge actif, le texte s'affiche par paragraphes. Sans lui, il s'affiche par phrases.

Écarté : la boucle dans le navigateur, car elle s'arrête quand le téléphone se verrouille.

### Reprise et retouche

- **Reprise :** nouvel appel avec le texte accepté comme début de réponse, et une consigne courte qui donne la raison du refus. L'app retire du flux un éventuel doublon des derniers mots.
- **Retouche :** le petit modèle reçoit les deux phrases précédentes, la phrase refusée et la raison. Le flux principal reste dans le tampon.
- Une phrase de remplacement refusée compte dans le plafond.

### Déconnexion sans file d'attente externe

La fonction Vercel continue après une déconnexion, car l'annulation des requêtes est une option à activer. L'app ne l'active pas. Chaque paragraphe accepté est écrit en base. Au retour, le navigateur lit le chapitre en base, puis interroge l'état toutes les deux secondes jusqu'à la fin.

Le bouton « Arrêter » écrit une demande d'arrêt en base, que la boucle lit au plus une fois par seconde. Les consignes HRP envoyées pendant l'écriture passent par le même canal.

Écarté : Redis et les flux reprenables de l'AI SDK. Ils rendent la reprise plus fluide, mais ajoutent un service à héberger.

### Limite de 300 s

La boucle s'arrête à la fin d'une phrase après 270 s et marque le chapitre `to_continue`. Le navigateur relance la suite. S'il est absent, le chapitre attend son retour.

Un chapitre en cours porte un signe de vie, mis à jour toutes les 10 s. Sans signe de vie depuis 45 s, il est considéré comme interrompu, ce qui évite de bloquer l'histoire.

### Contexte

Ordre d'envoi, du plus stable au plus changeant, pour profiter du cache des providers :

1. skills de style ;
2. extraits modèles ;
3. fiche de l'histoire ;
4. chapitres, du plus ancien au plus récent ;
5. consignes actives ;
6. dictée.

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

Les expressions régulières viennent d'un modèle qui a lu un texte externe. Elles tournent donc avec un moteur à temps linéaire (RE2), jamais avec celui de JavaScript.

### Répétitions entre chapitres

Un index garde les suites de quatre mots porteurs de sens, réduits à leur racine, pour les versions choisies des chapitres. Une phrase est comparée à cet index avant l'affichage. Les répliques comptent, mais les mots grammaticaux et les noms de la fiche sont ignorés. Une image reformulée avec d'autres mots échappe à l'index : c'est une limite acceptée.

### Données

| Table | Contenu |
|---|---|
| `stories` | titre, fiche, réglages |
| `story_models` | un modèle par rôle ; deux rôles à cette étape, d'autres avec l'équipe artistique |
| `messages` | type `story` ou `ooc` (`image` plus tard), texte, échange HRP parent |
| `chapters` | dictée, variante choisie, état, signe de vie |
| `variants` | texte, modèle, tokens, coût estimé |
| `rejections` | phrase refusée, règle, remplacement |
| `directives` | consigne, portée, état actif |
| `skills`, `skill_versions` | origine, version, fichiers texte |
| `rules` | type, contenu, extrait source, état de validation |
| `phrase_index` | suites de mots déjà utilisées, avec leur chapitre |
| `taste` | extraits modèles et réactions, avec leur passage |
| `connections` | provider, adresse, clé chiffrée, capacités mesurées |
| `signals` | demandes d'arrêt et consignes en cours d'écriture |

### Sécurité

- Login propre à l'app : un mot de passe haché dans les variables d'environnement et une session dans un cookie `HttpOnly`, `Secure`, `SameSite=Strict`. La protection de Vercel s'ajoute devant, sans la remplacer.
- Clés chiffrées en AES-256-GCM. La clé maîtresse reste dans les variables d'environnement.
- Adresses sortantes en HTTPS seulement. L'adresse IP est contrôlée après la résolution DNS et à chaque redirection. Docker peut autoriser des adresses locales par une variable.
- Un skill ou un chapitre ne donne aucun pouvoir à un modèle : les modèles de cette étape n'ont aucun outil. Un changement HRP est une proposition que l'app applique après validation.

### Dépendances

Nuxt, AI SDK, client libSQL, Drizzle, RE2 en WebAssembly, Vitest, Playwright. `deps-check` tourne avant chaque envoi.

## Risks / Trade-offs

- [La reprise en streaming se comporte mal chez Mistral] → le groupe 1 la teste en premier. En cas d'échec, tous les modèles passent par la retouche.
- [La fonction s'arrête quand même à la déconnexion] → testé dans le groupe 1. En cas d'échec, ajouter un flux reprenable avec Redis.
- [Les coupures coûtent cher sur un long contexte] → plafond de 4, ordre stable du contexte, coût affiché par chapitre.
- [Trop de règles appauvrissent le texte] → validation règle par règle, journal des refus, bouton pour remettre l'original.
- [Un skill anglais donne des règles inutiles en français] → la conversion écarte les expressions anglaises et le signale.
- [Le login de Vercel gêne l'installation sur téléphone] → le login de l'app suffit. La protection de Vercel peut rester limitée aux préversions.

## Migration Plan

Aucune donnée à migrer. Déployer d'abord la route de test du groupe 1. Pour revenir en arrière, redéployer la version précédente : les migrations de base de cette étape ne font qu'ajouter des tables ou des colonnes.

## Open Questions

- Le seuil de 3 s pour le juge est-il agréable à l'usage ? C'est un réglage, sans effet sur l'architecture.
