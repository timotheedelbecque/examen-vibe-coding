# Règles pour l'assistant de code

## Le projet
- La page d'accueil de La Rustine, atelier vélo associatif. Le brief est dans `BRIEF.md`.
- Une page web statique : HTML, CSS et JavaScript, sans framework ni outil de build.
- Publiée avec GitHub Pages depuis la branche `main`.

## Contenu
- Tous les textes viennent de `contenu.md`. On peut raccourcir, réordonner, reformuler, mais ne jamais inventer d'information (horaire, prix, adresse, nom).

## Apparence
- Pour l'apparence (couleurs, polices, composants, ton, ordre de la page), suis le fichier `DESIGN.md`.

## Organisation des fichiers
- La structure dans `index.html`, l'apparence dans `css/style.css`, le comportement dans `js/main.js`.
- Ne pas modifier `contenu.md`, `BRIEF.md`, `DESIGN.md`, ni le dossier `.github/`.
- Ne pas créer d'autres fichiers sans le dire.

## Façon de travailler
- Faire une seule modification à la fois et expliquer en deux phrases ce qui a changé et dans quel fichier.
- Écrire un HTML accessible : `lang="fr"`, titres dans l'ordre, vrais liens et boutons, contrastes suffisants (WCAG AA), focus visible, texte de 16 px minimum.
- La page se lit sur téléphone sans zoomer ni défiler de côté.
- Ne jamais écrire de mot de passe, de clé d'API ou de donnée personnelle dans le code.
- Si une demande est floue, poser une question plutôt que deviner.
