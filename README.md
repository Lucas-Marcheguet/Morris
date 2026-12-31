# Morris

Morris est une app personnelle pour écrire des histoires interactives en français. Vous dictez la suite, et le modèle de votre choix écrit le chapitre.

L'app n'écrit pas encore d'histoires. Le dépôt contient les specs, les décisions et le socle technique : une page d'accueil, la base PostgreSQL et deux services Python qui répondent seulement à `/health`.

## Préparer votre machine

Installez ces outils :

- Node.js 24
- [uv](https://docs.astral.sh/uv/)
- Docker avec Docker Compose
- `openspec`, `sara` et `adr-check`, pour vérifier les specs et les décisions

Puis installez les dépendances. La commande installe aussi les hooks Git.

```bash
corepack enable pnpm
pnpm -C web install
cp .env.example .env
```

Dans `.env`, remplacez la valeur de `POSTGRES_PASSWORD`. La commande `openssl rand -hex 24` en produit une.

## Lancer toute l'app

```bash
docker compose up --build --wait
```

Ouvrez <https://localhost>. Votre navigateur signale le certificat, parce que Caddy le signe lui-même pour `localhost`.

Pour arrêter l'app, lancez `docker compose down`. L'option `-v` supprime aussi la base de données.

## Développer l'interface

Lancez la base seule, puis le serveur de développement :

```bash
docker compose -f compose.yaml -f compose.dev.yaml up -d --wait db
pnpm -C web dev
```

Ouvrez <http://localhost:3000>.

## Vérifier un changement

```bash
pnpm -C web check
```

La commande vérifie le format, le lint, les types, l'orthographe, les tests, le fichier Compose et les specs. Si `cspell` refuse un mot correct, ajoutez-le à `cspell-words.txt`.

## Déployer sur un VPS

N'exposez pas l'app sur Internet avant l'ajout du login (tâche 2.2 de `add-live-writing`).

1. Faites pointer votre nom de domaine vers le VPS.
2. Ouvrez les ports 80 et 443.
3. [Installez gVisor](https://gvisor.dev/docs/user_guide/install/), qui isolera les sandbox. Lancez ensuite `sudo runsc install`, puis `sudo systemctl restart docker`.
4. Dans `.env`, donnez le nom de domaine à `DOMAIN`.
5. Lancez `docker compose up -d --build --wait`.

Caddy demande alors le certificat HTTPS.

## Trouver une information

- [Changelog](CHANGELOG.md)
- [Structure du dépôt](docs/structure.md)
- [Décisions](docs/adr/), et [leur lien avec les specs](docs/tracabilite.md)
- [Specs des changements à venir](openspec/changes/)
- [Consignes pour les agents](AGENTS.md)
