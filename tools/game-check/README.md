# Regarder le jeu tourner

Ces outils rendent le jeu dans un vrai navigateur, sans écran. Ils existent
parce qu'un agent n'a pas d'yeux sur le jeu : sans eux, on modifie du code 3D
en espérant.

Chaque bug sérieux trouvé jusqu'ici l'a été avec l'un d'eux.

```bash
node tools/game-check/shot.mjs --village        # une image du village bâti
node tools/game-check/wave.mjs --check          # joue une vague, vérifie l'issue
```

Le build est fait automatiquement s'il est plus vieux que les sources.

## `shot.mjs` — voir

```bash
node tools/game-check/shot.mjs                       # partie courante, cadre téléphone
node tools/game-check/shot.mjs --village             # les six bâtiments construits
node tools/game-check/shot.mjs --empty               # partie neuve, tutoriel actif
node tools/game-check/shot.mjs --wide --out /tmp/x.png
node tools/game-check/shot.mjs --village --landscape --out /tmp/x.png   # téléphone couché (844×390)
```

Pour les feuilles et écrans (menu Construire, fiches, fin et annonce de
vague, pouvoirs) à une taille donnée, d'un coup :

```bash
node tools/game-check/screens.mjs 844 390 /tmp/ecrans      # téléphone couché
```

Pour le HUD lui-même — où sont la vue, les pouvoirs, « Construire » et le
panneau de vague, au calme puis pendant une vague — avec les rectangles en
chiffres :

```bash
node tools/game-check/hud.mjs /tmp/hud 320x568 390x844 844x390
```

`--wait <ms>` allonge l'attente avant la capture. Le défaut est 30 s, et ce
n'est pas de la prudence excessive : le rendu logiciel tourne à quelques images
par seconde, et l'apparition des bâtiments borne son pas de temps, donc elle
s'étire d'autant. Une capture trop tôt montre des bâtiments à moitié sortis de
terre — ça ressemble à un bug, ça n'en est pas un.

**Ouvrez l'image.** Une tâche visuelle qu'on n'a pas regardée n'est pas finie.

## `wave.mjs` — jouer

```bash
node tools/game-check/wave.mjs --check      # les trois scénarios, sort en 1 si l'un ment
node tools/game-check/wave.mjs              # sans tourelle
node tools/game-check/wave.mjs --tourelle   # avec
node tools/game-check/wave.mjs --tardive    # vague 5, village bâti avec Bar
```

`--check` vérifie deux propriétés qui définissent le jeu, puis une vague
tardive :

| scénario | attendu |
|---|---|
| joueur passif, sans tourelle | **défaite** |
| tourelle construite | **victoire** |
| vague 5 (11 monstres), village bâti avec Bar | toute la vague montée, aucun monstre vivant démonté ni reparti vers le bord, aucune erreur console, une issue atteinte |

Le troisième existe parce que les vagues 1 et 2 passent sous le seuil de
l'apparition échelonnée (six monstres) : un défaut qui ne touche que les
vagues suivantes a vécu des semaines sans qu'aucun outil le voie. Il lit le
registre des monstres montés par `window.__villageLive` (exposé dans
`scene/utils.ts`). Son issue — victoire ou défaite — n'est pas jugée : elle
dépend de l'équilibrage. Pour jouer une autre vague, changer `LATE_WAVE` dans
`wave.mjs`.

La première a longtemps été fausse — on gagnait sans rien faire. Si elle
retombe, le jeu n'a plus d'enjeu. Lancez cette commande après toute
modification des vagues, du noyau, des monstres ou du héros.

## Ce qu'ils ne disent pas

Ils ne jugent pas si c'est beau, ni si c'est agréable à jouer. Ils rendent une
image et constatent une issue — le reste demande des yeux.

Ils ne mesurent pas non plus les performances : SwiftShader rastérise sur
processeur, quelques images par seconde ici ne présument rien d'un vrai
appareil.

## Notes techniques

**Chromium logiciel.** Sans `--use-angle=swiftshader
--enable-unsafe-swiftshader`, three.js échoue sur « Error creating WebGL
context ». La recette est dans `lib.mjs`.

**Playwright n'est pas une dépendance du dépôt.** Il est déjà présent dans les
environnements Claude Code, et l'ajouter imposerait le téléchargement d'un
navigateur à chaque installation. `lib.mjs` le cherche à plusieurs endroits.

**Le réseau externe est neutralisé.** Le jeu demande une police à Google
Fonts ; l'échec produisait une erreur console dont le message ne contient pas
l'URL, donc indistinguable d'une vraie erreur du jeu. Les requêtes externes
reçoivent une réponse vide.

**La sauvegarde est injectée avant le démarrage** (`addInitScript`). L'écrire
après le chargement ne marche pas : le magasin a déjà lu le localStorage.

**On teste le build, pas le serveur de développement** — c'est ce que le joueur
reçoit, et c'est le seul moyen d'attraper ce que seule la production casse.
