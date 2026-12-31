# Proposal

## Why

Un fond qui change avec le lieu aide à entrer dans la scène. Une image à chaque message coûterait cher et casserait la cohérence. L'app génère donc une image quand le décor change, puis la réutilise.

## What Changes

- Une image de fond générée quand la scène change de lieu, puis réutilisée à chaque retour.
- Un mode Image dans le champ de saisie : `/image` illustre la scène en cours avec ses personnages, `/image` suivi d'un texte suit ce texte.
- Une direction artistique fixée au début de l'histoire et un portrait de référence par personnage, créé depuis sa fiche.
- Un agent directeur artistique qui écrit le prompt, choisit les paramètres et les vérifie avant de lancer la génération.
- Des générateurs d'images en ligne, et ComfyUI en local depuis le navigateur.

Hors périmètre : vidéo, personnages animés, entraînement de modèles, import de photos de vraies personnes, images sexuelles.

## Capabilities

### New Capabilities

- `scene-images`: fonds automatiques et portraits de référence.
- `image-direction`: direction artistique de l'histoire, et agent qui prépare et contrôle chaque image.
- `image-requests`: images de scène avec personnages, demandées depuis le champ de saisie.
- `image-connections`: générateurs en ligne et locaux, quotas et repli.

### Modified Capabilities

- `out-of-story-mode`: mode Image et commande `/image`.
- `story-writing`: images dans l'export.

## Impact

- Dépend de `add-story-memory` pour le lieu, l'heure, les présents et les tenues.
- Dépend de `add-creative-team` pour les concepts d'image en équipe. En Solo, le directeur artistique travaille seul.
- Un ou deux appels au petit modèle par image, et un appel à un modèle qui lit les images si le contrôle du résultat est actif.
- Un stockage de fichiers à choisir pour les images.
- Le VPS ne joint pas un ComfyUI à la maison : le navigateur l'appelle.
- `design.md` et `tasks.md` seront écrits au moment de commencer.
