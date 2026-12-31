# Morris

App personnelle d'histoires interactives. Les specs sont dans `openspec/`, les décisions dans `docs/adr/`.

## Commandes

| Besoin | Commande |
| --- | --- |
| Tout vérifier | `pnpm check` |
| Formater | `pnpm format` |
| Linter le TypeScript | `pnpm lint` |
| Vérifier les types | `pnpm typecheck` |
| Linter le Python | `pnpm lint:py` |
| Corriger l'orthographe | `pnpm spell` |
| Vérifier les specs et les décisions | `pnpm check:docs` |

## Fin de chaque passe

Faites ces étapes dans l'ordre avant de dire que le travail est fini.

1. Appliquez le skill `deslop` au code que vous avez touché.
2. Appliquez le skill `unslop` à tout texte que vous avez touché : documentation, specs, commentaires, messages d'interface et réponses des modèles par défaut.
3. Lancez `pnpm check`. S'il échoue, corrigez la cause puis reprenez à l'étape 1.

## Documentation

Suivez le skill `technical-writing` (style Google, un mode Diátaxis par document). La documentation est en français, le code et les noms sont en anglais.

## Règles de code

Les règles vivent dans `.oxlintrc.json`, `tsconfig.json` et `pyproject.toml`. Ne les désactivez pas dans un fichier sans écrire la raison sur la même ligne.

Un mot correct que `cspell` refuse va dans `cspell-words.txt`.
