# Morris

App personnelle d'histoires interactives. Les specs sont dans `openspec/`, les décisions dans `docs/adr/`.

## Commandes

L'app Next.js est dans `web/`, le Python dans `services/`. La racine ne garde que la configuration commune.

| Besoin | Commande |
| --- | --- |
| Tout vérifier | `pnpm -C web check` |
| Formater le TypeScript | `pnpm -C web format` |
| Linter le TypeScript | `pnpm -C web lint` |
| Vérifier les types | `pnpm -C web typecheck` |
| Linter le Python | `uv run --project services ruff check --config services/pyproject.toml services skills` |
| Vérifier l'orthographe | `pnpm -C web spell` |

## Fin de chaque passe

Faites ces étapes dans l'ordre avant de dire que le travail est fini.

1. Appliquez le skill `deslop` au code que vous avez touché.
2. Appliquez le skill `unslop` à tout texte que vous avez touché : documentation, specs, commentaires, messages d'interface et réponses des modèles par défaut.
3. Si le changement se voit pour l'utilisateur ou le développeur, ajoutez-le à `CHANGELOG.md`, sous « Unreleased ».
4. Lancez `pnpm -C web check`. S'il échoue, corrigez la cause puis reprenez à l'étape 1.

## Documentation

Suivez le skill `technical-writing` (style Google, un mode Diátaxis par document). La documentation est en français, le code et les noms sont en anglais. `CHANGELOG.md` et les messages de commit sont en anglais, écrits en ASD-STE100 Simplified Technical English.

## Règles de code

Les règles vivent dans `web/.oxlintrc.json`, `web/tsconfig.json` et `services/pyproject.toml`. Ne les désactivez pas dans un fichier sans écrire la raison sur la même ligne.

Un mot correct que `cspell` refuse va dans `cspell-words.txt`.
