# Journal des séances

Une entrée par séance, la plus récente en haut. L'agent écrit ici ; Allonzo n'a
rien à y faire.

Le but est qu'un agent qui reprend le projet sache en une lecture ce qui a été
tenté, ce qui a marché, et surtout **ce qui a été essayé sans succès** — pour
ne pas le refaire.

Format : ce qui a été fait, comment ça a été vérifié, ce qui reste ouvert.

---

## 2026-12-17 — Menu Construire : l'en-tête du noyau ne se coupe plus

**Fait.** Backlog vide (hors « En attente d'Allonzo ») : passé les écrans en revue avec `screens.mjs 390 844` et `shot.mjs --empty`. Dans le menu Construire, la première carte de l'onglet Défense avait son en-tête brisé en quatre : « Noyau de / cristal » et « rang / 0/3 », chacun sur deux lignes, le bouton « Renforcer » ne laissant que ~150 px. Ajouté au backlog et traité. `ui/BuildSheet.tsx`, `CoreCard` : la ligne nom + rang passe en `flex-wrap` (`gap-x-2`), nom et rang en `whitespace-nowrap`. Le rang entier passe sous le nom quand la place manque. Même remède que la fiche de bâtiment le 24/11.

**Vérifié.** `screens.mjs … build` à 320×568, 360×640 et 390×844 ; captures 320 et 390 ouvertes : « Noyau de cristal » sur une ligne, « rang 0/3 » dessous, carte un peu moins haute qu'avant à 390 (la description tient en deux lignes). Aucune erreur console. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` sans erreur.

**Pas fait / à juger.** La capture à 360 a été produite mais pas ouverte. L'état « Max » de la carte (rang 3/3) n'a pas été regardé. `shot.mjs --village` de fin de séance n'a pas été ouverte (le changement ne touche que la feuille Construire). Vu, ajouté au backlog, non traité : à 320 px « Tourelle laser » est tronqué en « Tourelle l… ». Vu, non ajouté : l'onglet « PRODUCTION » touche presque ses bords à 390 et 320 ; dans `screens.mjs` les écrans victoire/défaite affichent « Vague 3 » avec l'objectif « Lancez votre première vague », artefact de l'outil et non du jeu. Toujours ouverts depuis le 14/12 : « +0,0 unités » au niveau 0 d'une piste, « 22s » sans espace dans la fiche du commandant. Rien d'essayé sans succès.

## 2026-12-16 — `smoke.mjs` repasse 7 sur 7 : le scénario visait un libellé disparu

**Fait.** Première tâche non cochée du backlog. C'est le scénario qui était faux, pas le jeu. Le clic qui n'aboutissait pas était le deuxième, la puce « n°2 » du menu Construire : `smoke.mjs` la cherchait par `button[title="Tourelle laser n°2 — améliorer"]`, or depuis le commit d58b315 (« exemplaires posés ouverts par des boutons de 44 px ») ce bouton de `ui/BuildSheet.tsx` porte ce texte en `aria-label` et n'a plus de `title`. Le sélecteur passe à `aria-label` ; rien de changé dans le jeu. Au passage, `smoke.mjs` ne gardait que la première ligne de l'erreur Playwright (« locator.click: Timeout 30000ms exceeded »), qui ne dit pas quel clic : il y ajoute désormais la ligne « waiting for locator(...) », sans les codes couleur. C'est ce qui avait rendu cet échec illisible le 15/12.

**Vérifié.** `smoke.mjs` : 7 sur 7 (« deux tourelles + déplacer la seconde » compris, donc sélection de `tourelle#2`, déplacement, pose, niveaux inchangés). Format du nouveau message contrôlé à part sur un clic volontairement introuvable : `locator.click: Timeout 800ms exceeded. — waiting for locator('button[title="zz"]')`. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Le nouveau message n'a pas été vu dans une vraie exécution de `smoke.mjs` en échec (seulement reproduit à part), et le contrôle à part a été fait avant le retrait des codes couleur. La puce n'a plus d'infobulle `title` : sans importance au doigt, non rétablie. Le backlog n'a plus de tâche pour l'agent : la prochaine séance joue au jeu pour en trouver une. Rien d'essayé sans succès.

## 2026-12-15 — Le bas du HUD en deux colonnes : la vue et les pouvoirs ne remontent plus sur le village

**Fait.** Première tâche non cochée du backlog. Cause confirmée à l'image : le bas du HUD était fait de deux rangées — (vue + pouvoirs) au-dessus de (« Construire » + vague) — donc la rangée du haut se posait au-dessus du **plus haut** des deux blocs du bas. Le panneau de vague (128 px) remontait la vue et les pouvoirs de 52 px au lancement, sur toute la largeur : à 320×568 le bloc occupait y 318–420, par-dessus le village. Ni l'une ni l'autre des deux pistes du backlog telles quelles : `ui/HUD.tsx` passe à **deux colonnes**. À gauche la vue au-dessus de « Construire » ; à droite l'enchaînement, les pouvoirs, puis le radar + « Lancer la vague » ou le panneau de vague. La vue ne dépend plus que de « Construire » et ne bouge plus du tout quand la vague démarre ; les pouvoirs (120 px) ont la largeur du panneau de vague (141 px à 320) et tombent sous le pouce droit. Vue et pouvoirs restent dans des colonnes distinctes, donc ne peuvent pas se recouvrir (le défaut du 22/11). `data-threat-avoid` suit : sur la vue, et sur la racine de `ui/PowerButtons.tsx`. Nouvel outil `tools/game-check/hud.mjs` (dossier, tailles) : capture au calme puis en vague et rectangles des blocs du HUD, documenté dans le README.

**Vérifié.** `hud.mjs` avant/après, images ouvertes à 320×568, 390×844 et 844×390. Haut du bloc le plus haut pendant une vague, avant → après : 320×568 : 318 → 364 (pouvoirs, à droite seulement ; à gauche la vue commence à 403, tout le centre du village est dégagé) ; 844×390 : 140 → 186 (pouvoirs) et 222 (vue). 360×640 : vue 475, pouvoirs 436. 390×844 : vue 678, pouvoirs 640. La vue est au même endroit au calme et en vague à toutes les tailles. Aucune erreur console. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, aucune erreur. `smoke.mjs` : 6 sur 7, dont « vague 12 + zones + pouvoirs » qui clique les deux pouvoirs.

**Pas fait / à juger.** `smoke.mjs` échoue sur « deux tourelles + déplacer la seconde » (`locator.click: Timeout 30000ms`). Rejoué sans mon changement (`git stash`) : même échec, donc antérieur à cette séance — ajouté au backlog, non traité, et je n'ai pas cherché lequel des clics n'aboutit. Les pouvoirs montent encore de 52 px quand la vague démarre (le panneau de vague est plus haut que radar + bouton) : un panneau de vague plus bas le supprimerait, non essayé. À 320×568 les pouvoirs touchent encore le bâtiment en bas à droite du village. Pas regardé : le compteur d'enchaînement au-dessus des pouvoirs (il n'apparaît qu'à ×2), ni le HUD avec un seul pouvoir ou aucun. Jugement d'ergonomie (pouvoirs à droite plutôt qu'à côté de la vue) fait sur captures, pas sur un vrai téléphone. Rien d'essayé sans succès.

## 2026-12-14 — Les nombres à virgule s'écrivent avec une virgule

**Fait.** Première tâche non cochée du backlog. `gamedata.ts` gagne `formatDecimal(valeur, décimales = 1)` — `toFixed` puis le point remplacé par une virgule — rangé à côté de `formatCountdown`. Il remplace les cinq `toFixed` montrés au joueur : portée et rayon d'explosion / zone de gel dans `ui/BuildingPopup.tsx` (valeur actuelle et suivante), bonus actuel et suivant des pistes du commandant dans `ui/HeroPanel.tsx`. Cherché d'autres nombres à point dans les textes du jeu (`ui/`, `scene/`, `objectives.ts`, `gamedata.ts`, `store.ts`) : aucun ; `formatAmount` (`ui/HUD.tsx`) écrivait déjà « 1,2M ». Le seul `toFixed` restant est une clé de cache dans `characters/ToonHumanoid.tsx`, pas un affichage — non touché.

**Vérifié.** `screens.mjs 390 844 … hero,bld`, les deux captures ouvertes : fiche de la tourelle « Portée 9,8 → 10,5 » ; fiche du commandant « +0,0 unités → +0,9 » et « +0,0 unités/sec → +0,6 », « +0 dégâts/sec → +18 » inchangé. Aucune erreur console. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Le rayon d'explosion du mortier et la zone de gel du cryo passent par la même fonction mais n'ont pas été regardés à l'image (la fiche capturée est celle de la tourelle laser). Vu sur la fiche du commandant, non traité : « +0,0 unités » au niveau 0 d'une piste se lirait mieux « +0 » ; les temps de recharge des pouvoirs s'écrivent « 22s » sans espace alors que la fiche de bâtiment écrit « 10 s ». Petits, pas ajoutés au backlog. Reste une case ouverte : la rangée vue + pouvoirs à 320×568 pendant une vague. Rien d'essayé sans succès.

## 2026-12-10 — Les flèches de menace ne se posent plus sur le HUD

**Fait.** Backlog vide (hors « En attente d'Allonzo ») : passé les écrans en revue avec `screens.mjs 390 844`. Sur l'annonce de vague, une flèche de menace recouvrait le mot « noyau » du panneau de vague (« n▼15y »). Cause : `ui/ThreatMarkers.tsx` range les flèches sur un rectangle à 56 px des quatre bords, alors que le HUD occupe ~140 px en haut et jusqu'à 250 px en bas. Ajouté au backlog et traité. Cinq blocs du HUD portent `data-threat-avoid` dans `ui/HUD.tsx` (rangée du haut, bandeau d'objectif, vue + pouvoirs, « Construire », panneau de vague) ; la boucle des flèches relit leurs rectangles toutes les 200 ms (seulement s'il y a une flèche à poser) et sort chaque flèche du bloc qu'elle touche par le plus court chemin **vers l'intérieur de l'écran** ; deux passes, car sortir d'un bloc peut faire entrer dans le voisin. Aucun rendu React ajouté, la réserve de 6 flèches et la règle « hors cadre » (56 px) sont inchangées.

**Vérifié.** Sonde maison sur le build (village niveau 2, vague 5 lancée par `__villageStore`, relevé dans `requestAnimationFrame` pendant 22 s) : nombre de flèches visibles dont la boîte touche un des cinq blocs. Avant (`git stash`) : 62 sur 413 à 390×844 (42 sur le panneau de vague, 20 sur vue + pouvoirs), 39 sur 434 à 844×390. Après : 0 sur 397 à 390×844, 0 sur 499 à 320×568, 0 sur 413 à 844×390, 0 sur 102 à 768×1024 ; aucune flèche hors écran, aucune erreur console. Captures à 390 et 320 ouvertes : les flèches du bas sont au-dessus du panneau, lisibles. typecheck OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` sans erreur.

**Pas fait / à juger.** Deux versions fausses avant la bonne, à ne pas refaire. (1) Rectangles relus toutes les 12 **images** : sous rendu logiciel cela fait plus d'une seconde, la liste datait d'avant l'apparition du panneau de vague (27 chevauchements à 320 px) — d'où l'intervalle en temps. (2) Sortie uniquement vers le centre : à 320×568 le bloc vue + pouvoirs est à cheval sur le centre dans les deux sens, aucune sortie n'était admise (5 chevauchements) — d'où le repli haut/bas. Reste possible : un chevauchement pendant les 0,18 s où le panneau de vague glisse en place (vu 2 images une fois à 844×390, pas revu). Les flèches peuvent toujours se superposer entre elles quand plusieurs monstres viennent du même côté (visible à 320 px) : non traité. Un monstre caché derrière un bloc du HUD mais à plus de 56 px du bord n'a pas de flèche : inchangé. Vu, non traité, ajouté au backlog : nombres décimaux écrits avec un point (« 9.8 », « +0.9 ») ; à 320×568 la rangée vue + pouvoirs remonte au milieu de l'écran pendant une vague.

## 2026-12-09 — Les chiffres flottants s'effacent en croisant l'étiquette « NOYAU »

**Fait.** Première tâche non cochée du backlog. Des deux pistes proposées, l'ordre d'empilement n'est pas praticable : l'étiquette vit dans le portail `<Html>` du canvas, sous tout le HUD, et les chiffres sont dans le HUD (`ui/Popups.tsx`) ; la faire passer dessus obligerait à sortir l'un ou l'autre de sa couche. Retenu la seconde : c'est le chiffre qui cède. `scene/CrystalCore.tsx` marque l'étiquette d'un `data-core-label` ; la boucle de `Popups.tsx` lit son rectangle une fois par image (avant toute écriture, et seulement s'il y a un chiffre actif) et multiplie l'opacité d'un chiffre par 0,1 quand son centre est dans le rectangle élargi de 22 × 12 px (le demi-encombrement d'un chiffre), avec un retour progressif sur 18 px au-delà. Aucun rendu React ajouté, la réserve de 26 éléments est inchangée. Vaut pour tous les chiffres (dégâts, ressources, XP, soins), pas seulement les dégâts.

**Vérifié.** Script maison sur le build : village complet niveau 2, `waveNumber: 9` posé par `__villageStore`, « Lancer la vague 10 » cliqué, sonde dans la page à chaque image (`requestAnimationFrame`) qui relève l'opacité maximale d'un chiffre dont la boîte touche celle de l'étiquette. Avant (`git stash`) : opacité 1 sur l'étiquette (un « +6 »). Après : 8 images avec un chiffre sur l'étiquette, opacité maximale 0,1 ; ailleurs les chiffres restent à 1. Aucune erreur console. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** **Le croisement n'a pas été vu sur une image**, seulement mesuré : sous rendu logiciel une capture prend plus longtemps que la vie d'un chiffre (0,8 s), mes deux captures déclenchées par la sonde montrent déjà le panneau « Défaite… ». À regarder sur un vrai téléphone : 10 % est-il assez discret, ou trop (un chiffre qui disparaît d'un coup) ? Régler `LABEL_MIN_OPACITY` dans `Popups.tsx`. Première sonde fausse, à ne pas refaire : un `setInterval` de 50 ms dans la page ne donne qu'une cinquantaine de relevés par vague (le fil principal est saturé par le rendu) et n'a vu aucun croisement, ni avant ni après ; il faut relever dans `requestAnimationFrame`. La sonde ne compte qu'une petite centaine d'images par vague : le « avant » ne montre qu'un croisement, c'est peu, mais c'est bien le défaut. Ce village niveau 2 perd la vague 10 joueur passif (équilibrage, en attente d'Allonzo). Les étiquettes des bâtiments et des gisements ne sont pas concernées par le correctif (pas observé de gêne). Le backlog n'a plus de case ouverte hors « En attente d'Allonzo ».

## 2026-12-08 — Bandeau d'objectif : plus aucun libellé coupé

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué pour la première fois les vagues 7 à 10 d'affilée (script maison : village complet — deux tourelles niveau 3, mortier, cryo, tesla, Bar —, `waveNumber: 6` posé par `__villageStore`, « Lancer la vague » cliqué quatre fois, captures à 1, 5 et 10 s et en fin de vague, texte de page relevé). Aucune erreur console, les quatre vagues gagnées, « Nouveau : Chaman » annoncé avant la 10. Le défaut est dans l'interface : entre deux vagues, le bandeau d'objectif affichait « Une seconde hutte augmenterait vos boul… ». C'est l'objectif de toute la fin de partie pour qui n'a qu'une hutte, à 430 px — la taille de toutes les captures du journal ; il ne s'était jamais montré parce que `shot.mjs --village` part de la vague 0. Mesuré ensuite les douze libellés de `objectives.ts` à six tailles (script maison : états posés dans le magasin, `scrollWidth > clientWidth` sur le texte du bandeau) : deux coupés sur 72. « …augmenterait vos boulons » (290 px pour 280 à 430×900, 844×390 et 568×320 ; 254 pour 242 à 320×568) et, à 320 px seulement, « Reprenez la vague 12 » (118 pour 113), repoussé par son détail « Renforcez d’abord ». Correctif dans `objectives.ts`, texte seul : « Une seconde hutte : plus de boulons » et détail « Renforcez avant ». Le bandeau (`ObjectiveChip`, `ui/HUD.tsx`) n'est pas touché.

**Vérifié.** Même mesure après : 72 libellés sur 72 entiers, le cas « Reprenez » poussé à la vague 100. Captures ouvertes : 430×900 « Une seconde hutte : plus de boulons », 320×568 « Reprenez la vague 100 — Renforcez avant ». Aucune erreur console. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Écarté sans l'essayer : laisser le bandeau passer sur deux lignes — sa hauteur changerait et tout ce qui est calé dessous (étiquette du noyau, bandeau de pose, carte du tutoriel couché) a été réglé au pixel les semaines passées. La limite reste donc à la charge de qui écrit un libellé : **une quarantaine de signes sans détail, vingt avec** ; au-delà, refaire la mesure. Vu, non traité, ajouté au backlog : pendant une vague les chiffres de dégâts passent sur l'étiquette « NOYAU » (lue « 100 / -55 » sur la capture de la vague 10). Observé sans y toucher : une fois la vague finie, 26 chiffres de dégâts restent dans le texte de la page alors qu'aucun n'est visible à l'image (réserve d'éléments masqués, semble-t-il — pas vérifié dans le code) ; joueur passif, ce village complet gagne les vagues 7 à 10 en laissant passer 0, 1, 0 et 4 monstres (équilibrage, en attente d'Allonzo). Les vagues se jouent ici en rendu logiciel : aucune durée relevée n'est fiable. Rien d'essayé sans succès.

## 2026-12-07 — Téléphone couché : le panneau de fin de vague ne recouvre plus la carte du tutoriel

**Fait.** Première tâche non cochée du backlog. Des deux pistes proposées, retenu le décalage plutôt que le masquage : masquer la carte ferait perdre « Raté… » / « Un conseil », qui défilent seules pendant que le panneau est ouvert. `ui/WaveOutcome.tsx` : quand le tutoriel est encore affiché à l'apparition du panneau, celui-ci reçoit en plus `couche:left-[calc((100vw-min(21rem,35vw)-0.75rem-var(--safe-right))/2)]` — il se centre dans l'espace à gauche de la carte (même largeur et même marge que `ui/Tutorial.tsx` ; **si l'une change, changer l'autre**). La décision est prise une fois, à l'apparition, et gardée dans une ref jusqu'à la fermeture : la clôture du tutoriel se ferme seule 0,6 s avant le panneau, qui sinon glisserait vers le centre. Debout et hors tutoriel, rien ne change.

**Vérifié.** Script maison sur le build (sauvegarde à l'étape 3 avec hutte, puis `tutorialStep: 4` et `lastWaveOutcome` posés ensemble par `__villageStore`, `getBoundingClientRect` de la carte et du panneau, défaite et victoire). Carte → panneau, en x : 844×390, carte 537–832, panneau 108–428 (avant : 262–582, 45 px de recouvrement) ; 667×375, carte 422–655, panneau 51–371 ; 568×320, carte 357–556, panneau 19–339. Hors tutoriel, panneau centré comme avant (262–582 à 844) ; debout à 430×900, 55–375 avec ou sans tutoriel. Captures ouvertes : 844×390 défaite, 568×320 victoire. Aucune erreur console sur les douze passages. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Décalé, le panneau recouvre l'étiquette « NOYAU » en partie et, à 844×390, frôle les flèches de vue (à 568×320 il les couvre) : il se ferme au toucher ou en 7 s, jugé acceptable. Le maintien de la position après la clôture du tutoriel n'a **pas** été observé (fenêtre de 0,6 s, ma mesure à 8 s tombait après la fermeture du panneau) : il repose sur la lecture du code. Vérifié par état posé dans le magasin, pas par une vague jouée. Premier passage de mesure faux, à ne pas refaire : charger la sauvegarde directement à `tutorialStep: 4` — la clôture défile seule (2 × 3,2 s) et le tutoriel est fini avant la fin du chargement ; il faut charger à l'étape 3 et poser l'étape 4 en même temps que l'issue. Le backlog n'a plus de case ouverte hors « En attente d'Allonzo ».

## 2026-12-04 — Tutoriel : la carte suit la vague, et ne dit plus « Bravo ! » sur une défaite

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Suite du parcours d'une partie neuve commencé les 2 et 3 décembre : joué l'étape « vague » du tutoriel (script maison : sauvegarde à l'étape 3 avec la hutte bâtie, « Suivant » et « Lancer la vague » cliqués par leur libellé, joueur passif, texte de la page et capture relevés toutes les 1,5 s). Deux défauts sur la même carte. **Pendant la vague**, elle restait sur « Lancez ! Bouton « Lancer la vague », en bas à droite — à vous de jouer » : le bouton n'existe plus, les monstres arrivent. **Après une défaite** — l'issue ordinaire d'un joueur qui regarde sans bouger, c'est même ce que `wave.mjs --check` garantit — la clôture affichait « Bravo ! Le village est à vous, commandant » juste au-dessus du panneau « Défaite… Le noyau a cédé ». Correctif dans `ui/Tutorial.tsx`, affichage seul : étape 3 et vague en cours, la carte devient « Défendez ! Approchez-vous des monstres : le héros tire seul. » ; étape 4 après une défaite, les deux cartes de clôture deviennent « Raté… Rien de grave : le cristal sera réparé. » puis « Un conseil — Bâtissez une tourelle laser, puis relancez la vague. » (le libellé du bandeau d'objectif qui apparaît ensuite). Après une victoire, « Bravo ! » et « La suite » inchangées. L'issue est retenue dans la carte (une `ref`) car le magasin l'efface dès que le joueur ferme le panneau. Le magasin n'est pas touché : mêmes cinq étapes, mêmes événements, sauvegardes valides.

**Vérifié.** Même parcours rejoué avant et après, texte de page relevé : avant, « LANCEZ ! » pendant toute la vague puis « BRAVO ! » avec « DÉFAITE… » ; après, « DÉFENDEZ ! » dès le lancement, « RATÉ… » avec « DÉFAITE… », « UN CONSEIL », puis le bandeau « Bâtissez une tourelle laser ». Avec une tourelle niveau 2 (victoire) : « DÉFENDEZ ! » puis « BRAVO ! », « LA SUITE ». Captures ouvertes à 430×900, 360×640, 320×568 et 844×390 ; aucune erreur console sur aucun passage. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Vu, non traité, ajouté au backlog : couché (844×390), le panneau de fin de vague recouvre le bord gauche de la carte du tutoriel — c'était déjà vrai avec « Bravo ! ». Premier jet du texte écarté : « Le cristal est réparé. Vous pouvez retenter. » s'affichait pendant que l'étiquette de la scène dit encore « NOYAU 0 / 100 » (il n'est réparé qu'au lancement suivant) ; d'où le futur. Les cartes de clôture défilent seules (3,2 s chacune) : un joueur qui lit le panneau « Défaite… » peut manquer « Un conseil » — le bandeau d'objectif le redit ensuite, donc laissé. Joueur passif, la première vague est perdue en 7 à 9 s, avant qu'on ait eu le temps de comprendre où sont les monstres : c'est de l'équilibrage, en attente d'Allonzo. Le conseil suppose que le joueur peut payer la tourelle ; pas vérifié après un pillage (−28 à −30 boulons ici, sur 120 à 150). Si la page est rechargée pendant la clôture, l'issue n'est plus connue et la carte redevient « Bravo ! » (fenêtre de 6 s). Rien d'essayé sans succès côté jeu.

## 2026-12-03 — Tutoriel : seuls les boulons valident l'étape « boulons »

**Fait.** Première tâche non cochée du backlog. Des deux pistes proposées, retenu la plus simple : ne valider que sur des boulons. `scene/ResourceNodes.tsx` n'envoie `notifyTutorial('harvest')` que si le gisement ramassé est celui de boulons ; la matière floue se ramasse toujours (ressource, XP, son, chiffre), elle ne fait simplement plus avancer le tutoriel. Le magasin et `ui/Tutorial.tsx` ne sont pas touchés : mêmes cinq étapes, mêmes événements, sauvegardes en cours valides.

**Vérifié.** Script maison sur le build (sauvegarde à l'étape 1, héros posé par `__villageStore.setState({ heroPos })` sur chaque gisement, état du magasin et titre de la carte relevés) : sur la matière floue, +2 matière floue, étape toujours 1, carte « Les boulons » toujours affichée (capture ouverte) ; sur les boulons, 50 → 80 boulons, étape 2, carte « La hutte ». Aucune erreur console. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Vérifié par position posée dans le magasin, pas au doigt comme le 2 décembre (le glissé d'origine n'a pas été rejoué). Un joueur qui marche sur les boulons dès la première carte de l'étape saute toujours les deux autres — voulu, il a fait ce qu'elles demandent. La carte « Où en trouver » dit « Dans les cristaux gris, là-bas » sans dire de quel côté ; le gisement est en haut à gauche du cristal au départ, pas vérifié qu'il est visible sur un petit écran sans marcher. Le joueur démarre avec 50 boulons, le prix de la hutte : la récolte n'est donc pas nécessaire pour payer, seulement pour apprendre. Rien d'essayé sans succès.

## 2026-12-02 — Tutoriel : la carte suit le joueur qui a posé sa hutte

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué une partie neuve **au doigt** (script maison : sauvegarde absente, glissés de souris sur l'écran, boutons cliqués par leur libellé — pas d'état posé par `__villageStore`), ce que les séances de contrôle ne faisaient pas : elles partaient d'un village bâti. Défaut trouvé à l'étape « bâtir » du tutoriel. Ses cinq cartes s'enchaînent avec « Suivant », mais le bouton « Construire » clignote dès la première : le joueur le touche, choisit la hutte, la pose. S'il ferme alors la fiche sans payer, la carte affiche toujours « La hutte — Elle fabrique des boulons pendant que vous jouez » avec son bouton « Suivant » ; « Payez-la » est quatre touches plus loin, et disait seulement « Enfin « Construire » dans sa fiche » sans dire comment rouvrir la fiche. Correctif dans `ui/Tutorial.tsx` : à l'étape 2, dès que la hutte a une position et un niveau 0, la carte affichée est au moins la dernière (« Payez-la ») ; son texte devient « Touchez la hutte, puis « Construire » dans sa fiche. » (espaces insécables dans les guillemets : couché, le « » » partait seul à la ligne). Le magasin n'est pas touché : même cinq étapes, mêmes événements.

**Vérifié.** Rejoué le même parcours au doigt à 430×900 avant et après : avant, « LA HUTTE … SUIVANT » une fois la hutte posée, fiche ouverte comme fermée ; après, « PAYEZ-LA … À VOUS DE JOUER », puis « Les monstres » une fois payée. Captures ouvertes à 320×568, 360×640 et 844×390 (sauvegarde à l'étape 2 avec hutte posée) : la carte tient sur deux lignes, rien ne déborde. typecheck 6 projets OK ; `wave.mjs --check` 3/3 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée ; aucune erreur console sur aucun passage.

**Pas fait / à juger.** Vu, non traité, ajouté au backlog : marcher sur le gisement de matière floue valide l'étape « boulons » (les trois cartes sur les boulons ne s'affichent alors jamais). La carte dit « Touchez la hutte » même si le joueur s'en est éloigné au point qu'elle sorte de l'écran (l'anneau magenta la désigne, mais hors champ on ne le voit pas) — pas traité. Menu Construire ouvert, la carte est floutée derrière le voile et son « Suivant » ne répond pas : c'est voulu (la ligne de la hutte clignote dans le menu), mais c'est ce qui a fait échouer mon premier script. La carte « Visez » ne peut être lue qu'avant la pose, le tutoriel étant masqué pendant qu'on vise (le bandeau de pose prend le relais). Le parcours au doigt à 320×568 n'a pas abouti — mes glissés, calés pour 430×900, n'ont pas trouvé le gisement ; d'où la vérification par sauvegarde à cette taille. Les autres cartes gardent des espaces ordinaires dans leurs guillemets. Rien d'essayé sans succès côté jeu.

## 2026-11-30 — `wave.mjs --check` joue aussi une vague tardive

**Fait.** Première tâche non cochée du backlog. `tools/game-check/wave.mjs` gagne un troisième scénario, joué par `--check` et seul par `--tardive` : la vague 5 (11 monstres), village bâti avec tourelle niveau 2 et Bar (donc chasseurs), joueur passif. Le numéro de vague n'étant pas sauvegardé, l'outil pose `waveNumber: 4` par `window.__villageStore` puis clique « Lancer la vague ». Une sonde tourne **dans la page** toutes les 50 ms et relève trois choses : toute la vague finit par être montée ; un monstre monté et vivant ne quitte jamais la scène ; aucun monstre ne recule d'un coup de plus de 1,5 vers le bord (filet pour un démontage plus bref que l'intervalle de relevé). S'y ajoutent : aucune erreur console, une issue atteinte en 150 s. L'issue elle-même n'est pas jugée — elle dépend de l'équilibrage, qui attend Allonzo. Pour savoir quels monstres sont montés, le jeu expose son registre : `window.__villageLive = { enemyPositions }`, à la fin de `scene/utils.ts`, même principe que `__villageStore`. Sur le build ce registre n'était pas atteignable (noté le 2026-11-26) ; il l'est maintenant. README de l'outil mis à jour. Aucun changement de jeu ni de rendu.

**Vérifié.** Le scénario a été lancé contre le défaut qu'il doit attraper : `scene/Enemies.tsx` remis à sa version d'avant le correctif du 2026-11-26 (`git show 4e96bf4^:…`), `wave.mjs --tardive` répond « 5 monstre(s) vivant(s) démonté(s) en cours de vague ; 4 monstre(s) reparti(s) vers le bord (ex. de 13.6 à 15.7 du centre) » — les mêmes chiffres que la sonde manuelle du 26. Fichier restauré, puis `wave.mjs --check` : 3/3 (défaite, victoire, vague 5 propre, issue victoire), 1 min 27 en tout. typecheck 6 projets OK ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur.

**Pas fait / à juger.** Avec l'ancien défaut, cette exécution-là n'a levé aucune erreur console à la vague 5 (l'erreur React #185 du 26 venait après plusieurs vagues d'affilée) : c'est bien la sonde de montage qui attrape le défaut, pas le relevé d'erreurs. Une seule vague tardive est jouée ; les profils qui n'arrivent qu'à partir de la vague 8 ne sont pas couverts (changer `LATE_WAVE` dans `wave.mjs` pour essayer, non fait : la durée du check monterait). Le workflow de fusion ne lance pas `game-check` — ce scénario ne protège que les séances qui lancent `--check`, comme les deux autres. Le backlog n'a plus de case ouverte hors « En attente d'Allonzo » : la prochaine séance devra jouer pour trouver. Rien d'essayé sans succès.

## 2026-11-26 — Les vagues de plus de six monstres arrivent enfin entières

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Au lieu d'une capture fixe, joué six vagues d'affilée (script maison : village bâti avec Bar, clic sur « Lancer la vague », attente de l'issue, état du magasin relevé à chaque fin). Le relevé d'erreurs contenait `Minified React error #185`. Rejoué sur le serveur de développement (`vite --host 127.0.0.1`, même script, `page.on('pageerror')` avec la pile) : « Maximum update depth exceeded », levée dans `damageEnemy` appelé par `scene/Hunters.tsx`, à la vague 5. La cause n'est pas dans les chasseurs. `scene/Enemies.tsx` étale l'apparition des monstres (six d'un coup, puis quatre toutes les 120 ms) dans un effet déclenché sur le tableau `enemies` — or `damageEnemy` reconstruit ce tableau à **chaque coup porté**, pas à chaque vague. L'effet remettait donc `mounted` à six à chaque tir : au-delà de six monstres, les suivants étaient démontés (leur position, qui ne vit que le temps du composant, repartait du point d'apparition), remontés 120 ms plus tard, redémontés au tir suivant. Mesuré en sondant `enemyPositions` toutes les 250 ms à la vague 5 : monstres 7 à 11 avancés à 13,7–15,7 du centre, disparus au premier tir, revenus à 16,0. Une vague de onze arrivait six par six, les autres clignotant au bord ; et ces mises à jour jamais terminées, sous des rendus synchrones à chaque image, finissaient par déclencher la garde anti-boucle du réconciliateur R3F — l'exception coupait alors `damageEnemy` en plein milieu. Touche toutes les vagues depuis la 3 (sept monstres). Correctif : l'étalement se déclenche sur `waveActive` (la remise à six se fait pendant le rendu qui voit la vague démarrer, pas dans un effet, sinon la première image monte tout d'un coup). Au passage `updateParticles` (`store.ts`) n'écrit plus dans le magasin quand il n'y a aucune particule : il était appelé à chaque image et re-rendait ses abonnés soixante fois par seconde pour un tableau vide.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Sonde de la vague 5 après correctif : onze monstres montés à 2,3 s et jusqu'à leur mort, zéro retour au bord, zéro erreur. Huit vagues d'affilée sur le build : aucune erreur console, capture de la vague 7 ouverte (monstres de tous les côtés à la fois). Avant correctif, mêmes conditions : erreur #185 à la vague 5.

**Pas fait / à juger.** **L'équilibrage change, et c'est voulu par personne** : les vagues ≥ 3 étaient plus faciles qu'écrit, puisqu'elles arrivaient par six. Joueur passif, une tourelle niveau 2 + Bar : avant, vagues 1 à 6 gagnées (12 abattus sur 13 à la 6) ; après, 9/11 à la 5, 8/13 à la 6, défaite à la 7 (7/15) — le bandeau demande une deuxième défense dès la vague 3, ce qui redevient vrai. À surveiller par Allonzo avec la tâche d'équilibrage en attente. `wave.mjs --check` ne joue que la vague 1 et ne pouvait pas voir ce défaut : ajouté au backlog. Pour refaire la sonde : serveur de dev, `await import('/src/game/scene/utils.ts')` dans la page donne `enemyPositions` (même instance que le jeu) ; sur le build ce module n'est pas atteignable. Observé sans y toucher : `Particles` (`scene/ResourceNodes.tsx`) fait encore un `set` par image tant qu'une particule vit ; le numéro de vague n'est toujours pas sauvegardé (déjà noté le 2026-11-11, à juger par Allonzo). Essayé sans succès : remettre `mounted` à six dans l'effet lui-même — il passe après l'affichage, donc une image avec toute la vague montée d'un coup ; d'où la remise à six pendant le rendu.

## 2026-11-25 — Fiche de bâtiment : le nom n'est plus tronqué sur petit écran

**Fait.** Première tâche non cochée du backlog. Reproduit avec `screens.mjs 320 568 … bld` : « Tourell… ». En mesurant les autres bâtiments (script maison : `selectBuilding` sur tourelle, `tourelle#2`, `mortier#2`, cryo, bar, hutte, `getBoundingClientRect` du titre), le défaut n'était pas réservé à 320 px : à 360 px « Tourelle laser » et « Cryo-diffuseur » étaient coupés aussi, et à 430 px « Mortier à plasma nº2 ». `ui/BuildingPopup.tsx` : le titre perd `truncate` et passe sur deux lignes s'il le faut (`leading-tight`, `[overflow-wrap:anywhere]` en filet de sécurité) ; sous 340 px (`max-[340px]:`, même seuil que le HUD) l'icône passe de 48 à 36 px, les marges et l'écart entre les deux boutons ronds se resserrent, le titre passe de `text-xl` à `text-lg` sans interlettrage. Les boutons restent à 44 px.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Mesures après correctif (`scrollWidth` = `clientWidth` partout, donc rien de coupé) : à 320×568 titre de 122 px de large (≈100 avant) — « Tourelle laser », « Bar Spatial », « Hutte » sur une ligne, « Tourelle laser nº2 », « Mortier à plasma nº2 », « Cryo-diffuseur » sur deux ; à 360×640 (134 px) « Tourelle laser » sur deux lignes ; à 430×900 seul « Mortier à plasma nº2 » passe sur deux lignes ; à 844×390 tout sur une ligne, comme avant. Boutons mesurés à 44 px, 4 px d'écart à 320, 8 ailleurs. Captures d'en-tête ouvertes : 320 (tourelle, mortier nº2), 360 (cryo), 430 (mortier nº2).

**Pas fait / à juger.** « Cryo-diffuseur » se coupe au trait d'union (« Cryo- / diffuseur ») à 320 et 360 px : lisible, pas très élégant. L'en-tête gagne une ligne (~23 px) quand le nom passe sur deux. Le backlog n'a plus de case ouverte hors « En attente d'Allonzo » : la prochaine séance devra jouer pour trouver. Rien d'essayé sans succès. Piège : PIL est cassé dans le conteneur (`_imaging`), pas de planche d'images — ouvrir les captures une par une.

## 2026-11-24 — Fiche de bâtiment à 360 px : l'en-tête ne se coupe plus

**Fait.** Première tâche non cochée du backlog. Reproduit avec `screens.mjs 360 640 … bld` : « Niveau 2 » puis « / 5 » seul à la ligne, la pastille « DÉFENSE » collée au bouton « déplacer ». `ui/BuildingPopup.tsx` : la ligne niveau + rôle passe en `flex-wrap` (`gap-x-2 gap-y-0.5`), « Niveau N / M » et la pastille en `whitespace-nowrap`. Quand la place manque, c'est la pastille entière qui descend sous le niveau ; sinon rien ne change.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Captures `screens.mjs … bld` ouvertes après correctif : 360×640 (« Niveau 2 / 5 » sur une ligne, « DÉFENSE » dessous, détaché des boutons), 320×568 (idem), 430×900 et 844×390 (tout sur une ligne, comme avant). Avant correctif à 320×568 c'était pire qu'à 360 : la pastille passait sous le bouton « déplacer ».

**Pas fait / à juger.** L'en-tête gagne une ligne (~20 px) sous ~400 px de large. Vu, préexistant, ajouté au backlog : à 320 px le nom est tronqué (« Tourell… »). Rien d'essayé sans succès.

## 2026-11-23 — Téléphone couché : la fiche de bâtiment tient sans défiler

**Fait.** Première tâche non cochée du backlog. Reproduit avec `screens.mjs … bld` : à 844×390 la fiche de la tourelle s'arrêtait sur « Coût du niveau suivant », coût et « Améliorer » sous le bord ; à 568×320 on ne voyait que l'en-tête, l'occupant et deux lignes de stats. `ui/BuildingPopup.tsx` : la fiche devient une colonne flex bornée (`max-h-full`), en-tête fixe (`shrink-0`), corps seul défilant — comme `ZonePopup`. Couché (`couche:`), elle s'élargit à 46 rem et le corps passe sur deux colonnes : à gauche occupant + texte + « Actuellement », à droite coût, « Après amélioration », durée et bouton ; en-tête resserré (`py-2`). Debout, mêmes blocs dans le même ordre : rendu inchangé.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Captures ouvertes après correctif : tourelle à 844×390 et 667×375, entière, bouton « Améliorer » visible ; Marché (le plus long : trois coûts + encadré « Après amélioration ») à 844×390, tient au pixel près ; tourelle à 568×320, coût et bouton visibles, seule la colonne de gauche (« Atteint les volants ») passe sous le bord et défile. Debout, 430×900 et 360×640 comparés avant/après : identiques.

**Pas fait / à juger.** À 568×320 le Marché n'a pas été capturé (le script de passage a ignoré l'écran, nom d'étape mal choisi) : sa colonne de droite doit y défiler un peu. Le portrait de l'occupant est un 84 px fixe, gros pour 320 px de haut — pas réduit. Vu, préexistant, ajouté au backlog : à 360 px debout, l'en-tête passe sur deux lignes (« / 5 » seul dessous). Piège de capture : le portrait de l'occupant sort souvent vide (carré sombre) sur `screens.mjs` en rendu logiciel, avant comme après le correctif — ce n'est pas une régression ; il apparaît sur certaines passes (844 avant et après). Rien d'essayé sans succès.

## 2026-11-22 — Téléphone couché : feuilles, fiches et écrans de fin

**Fait.** Première tâche non cochée du backlog. Nouvel outil `tools/game-check/screens.mjs` (largeur, hauteur, dossier, liste d'écrans) qui ouvre un par un, page rechargée à chaque fois, joueur niveau 12 : pouvoirs, menu Construire, fiche du commandant, fiche de bâtiment, fiche de zone, victoire, défaite, annonce de vague. Lancé à 844×390, chaque image ouverte. Trois défauts réels, corrigés : (1) **les flèches de vue recouvraient les boutons de pouvoir** — `CameraControls` était en position absolue à 5,5 rem du bas, pile sur la rangée des pouvoirs ; le second pouvoir était même entièrement caché dessous. Debout aussi (430×900, 360×640), pas seulement couché. Le bloc n'est plus absolu : `HUD.tsx` le range dans la rangée du bas, à gauche des pouvoirs (`flex items-end gap-2`). (2) **La fiche de zone sortait par le haut** à 390 px (titre et croix hors écran, ~470 px de haut, pas de défilement) : `ZonePopup.tsx` bornée (`max-h-full`, corps défilant, marge haute) et, couché, élargie sur deux colonnes (texte + bonus / stats + coût + bouton) — elle tient sans défiler. (3) **Menu Construire et fiche du commandant** : une carte et demie visible ; couché, poignée masquée, hauteur max 94 vh, cartes sur deux colonnes (l'onglet Empire et l'intitulé « Pouvoirs » sur toute la largeur) — quatre cartes visibles.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte : flèches de vue un peu plus bas qu'avant (dans la rangée au-dessus de « Construire »), reste inchangé, aucune erreur. `screens.mjs` après correctif, ouvertes : à 844×390 pouvoirs (deux boutons côte à côte avec les flèches), menu (noyau, tourelle, mortier, cryo visibles), commandant (trois pistes visibles), zone (entière, titre et croix compris), annonce de vague ; à 430×900 et 360×640 pouvoirs et zone, identiques au debout d'avant hormis la rangée. Victoire / défaite / annonce couchées : déjà correctes, rien changé.

**Pas fait / à juger.** La fiche de bâtiment couchée défile pour atteindre le coût et « Améliorer » : ajouté au backlog. 568×320 toujours pas mesuré. Les deux colonnes du menu ne s'alignent pas en hauteur (une carte avec rangée « n°1 Améliorer » est plus haute que sa voisine) : `items-start`, voulu, à juger à l'œil. Piège : l'annonce de vague (1,9 s) est capturée 700 ms après `startWave` ; au premier passage l'image tombait déjà après l'effacement, au second elle était là — avec le rendu logiciel le moment varie, relancer `screens.mjs … intro` si le bandeau manque. Rien d'essayé sans succès côté code.

## 2026-11-21 — Téléphone couché : le jeu se joue en paysage

**Fait.** Première tâche non cochée du backlog, qui demandait d'abord de trancher : prendre le paysage en charge, ou afficher « tournez votre téléphone ». Reproduit à 844×390 (village, partie neuve, pose, vague, menu Construire) : le jeu *marche* couché — menu, pose, vague, montée de niveau — seul le cadrage était raté : la pile du haut (compteurs, barre d'XP, bandeau d'objectif) descendait à 140 px sur 390, pile sur l'étiquette « NOYAU », et le village, cadré comme debout, était petit sous cette pile. Donc pris en charge, pas d'écran de blocage. (1) `index.css` : variante Tailwind `couche:` (`orientation: landscape` et `max-height: 500px` — un écran de bureau, paysage mais haut, garde la mise en page debout) et variable `--hud-stack` (6,5 rem debout, 3,9 rem couché) à laquelle s'ancrent le bandeau d'objectif, la carte du tutoriel, le bandeau de pose et l'annonce de niveau, à la place de quatre « 6.5rem » recopiés. (2) `ui/HUD.tsx`, `ui/XpBar.tsx` : couché, compteurs à gauche et barre d'XP à droite sur la même ligne ; le bandeau de pose passe sur une ligne (titre, « Annuler », « Poser ici »), la légende dessous. (3) `ui/Tutorial.tsx` : couché, la carte se range à droite sous la barre d'XP (35 vw au plus) ; elle n'écrit dans `hudClearance.top` que si elle passe réellement au-dessus de l'étiquette (recouvrement horizontal mesuré), sinon l'étiquette reste au-dessus du cristal. (4) `scene/Camera.tsx` + nouveau `viewport.ts` (`isShortLandscape`, même seuil que le CSS) : couché, distance de caméra × 0,72 et visée 0,9 unité au-dessus du héros, pour que le village remplisse l'espace sous le bandeau. (5) `shot.mjs --landscape` (844×390), noté dans le README de l'outil.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte : identique à la référence debout, aucune erreur. Captures couchées ouvertes : village (bandeau d'objectif y 62–97, étiquette dessous, les six bâtiments et le héros dans le cadre), vague 1 en cours, pose (zone constructible entière visible), partie neuve à 844×390 et 667×375. Mesures `getBoundingClientRect` : à 844×390 compteurs 12–412, XP 512–832, carte 537–832 × 61–186, étiquette 343–501 × 123–178 ; à 667×375 compteurs 12–401, XP 413–655, carte 422–655 × 61–207 (« La hutte », trois lignes), étiquette 254–413 ; debout inchangé (430×900 : carte 102–227, étiquette 333 ; 360×640 étape 2 : étiquette toujours basculée sous le cristal, 394–449).

**Pas fait / à juger.** Non regardés couché, ajoutés au backlog : menu Construire (utilisable mais une carte et demie visible), fiches, écran de fin de vague, annonce de vague, boutons de pouvoir. Les réglages de caméra (0,72 et 0,9) sont jugés à l'œil sur capture, pas au doigt. À 667×375 la carte du tutoriel passe à 12 px de la barre d'XP et à 9 px de l'étiquette : ça tient, sans plus ; un téléphone plus étroit couché (568×320) n'a pas été mesuré. Essayé sans succès : (1) visée 1,6 unité au-dessus du héros — le héros sortait par le bas, derrière « Lancer la vague » ; (2) carte du tutoriel laissée au centre : elle couvre le village et l'étiquette bascule sur le héros ; (3) carte à droite à 40 vw : à 844 px elle mordait de 5 px sur la colonne de l'étiquette, qui basculait pour rien — 35 vw ; (4) couper le dégagement de l'étiquette par `isShortLandscape` : faux à 667 px avec une carte large, il faut mesurer le recouvrement réel. Piège : lancer plusieurs `shot.mjs` en parallèle juste après une modification — seul le premier reconstruit, attendre qu'il ait fini.

## 2026-11-20 — Tutoriel sur écran court : l'étiquette du noyau passe sous le cristal

**Fait.** Première tâche non cochée du backlog. Reproduit d'abord (script maison, `openGame(url, { save, viewport })`, sauvegardes `tutorialStep: 0` et `2`) : à 320×568 l'étiquette « NOYAU » occupe y 200–255 et la carte descend à 221 ou 239 ; à 360×640, étiquette à 229, carte à deux lignes à 239 ; à 375×667, étiquette à 240, carte à 241 — le cas n'est donc pas réservé aux très petits écrans. Aucune carte ne peut tenir au-dessus de y 200 (elle commence à 102, sous la barre d'XP), et l'étiquette ne peut pas descendre sans couvrir le cristal : c'est l'étiquette qui change de place. `ui/Tutorial.tsx` écrit le bas de la carte dans un petit module mutable, `hudClearance.ts` (pas Zustand : lu à chaque image, personne à re-rendre) ; `scene/CrystalCore.tsx` passe à l'`<Html>` de l'étiquette un `calculatePosition` qui, si le haut de l'étiquette passerait sous la carte, la pose **sous l'anneau, côté caméra** (point de l'anneau le plus proche de la caméra, projeté : reste juste quelle que soit la rotation de la vue). Deux seuils (bascule à moins de 2 px d'écart, retour au-delà de 6) pour qu'elle ne clignote pas quand le héros marche. Hors tutoriel `hudClearance.top` vaut 0 et rien ne change. Au passage, comme demandé : à 320 px « Construire » et « Lancer la vague 1 » se chevauchaient de 5 px ; sous 340 px de large ils perdent un peu de marge intérieure (`max-[340px]:`), `ui/HUD.tsx`.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte : inchangée (étiquette au-dessus du cristal), aucune erreur. Mesures `getBoundingClientRect` après correctif, carte → étiquette : 320×568 étape 0, 221 → 351–406 ; étape 2 (« La hutte »), 239 → 351–406 ; 320×480, 239 → 297–352 ; 360×640 étape 2, 239 → 394–449 ; 375×667 étape 2, 241 → 411–466 ; 360×640 étape 0 (carte à 221, 8 px d'écart) : étiquette restée au-dessus, 229–284 ; 430×900 : inchangée, 333–388. Boutons du bas à 320 px : « Construire » 12–138, « Lancer » 161–308, 23 px d'écart ; à 360 px et plus, inchangés. Captures 320×568 (étapes 0 et 2) et 360×640 ouvertes : « NOYAU 100 / 100 » se lit en entier sous l'anneau.

**Pas fait / à juger.** À 360×640 l'étiquette change de place d'une carte à l'autre (au-dessus pour les cartes d'une ligne, dessous pour celles de deux) : un saut visible à chaque « Suivant » concerné. En bas, elle mord de quelques pixels sur le héros à sa position de départ (320×568) et passe derrière la boussole de caméra si la vue tourne beaucoup — non vu, à surveiller. La bascule ne connaît que la carte du tutoriel : le bandeau d'objectif (tâche « paysage », suivante au backlog) pourrait s'y brancher en écrivant lui aussi dans `hudClearance.top`. Essayé sans succès : (1) seuils 4 / 18 px avec une demi-hauteur de 30 px — à 360×640 étape 0 l'étiquette restait coincée en bas après un transitoire de démarrage, alors qu'elle avait 8 px de marge en haut ; il faut que les cas mesurés tombent hors de la bande d'hystérésis (demi-hauteur réelle 28 px, seuils 2 / 6). (2) Écarté sur le papier : compacter la carte (bouton « Suivant » dans la rangée du haut) — une carte à deux lignes « À vous de jouer » descendrait encore à ~223, sous l'étiquette à 200. Piège de mesure : `offsetTop + offsetHeight` et non `getBoundingClientRect` pour le bas de la carte, sinon l'animation d'entrée (translation, échelle) fausse la valeur.

## 2026-11-19 — Tutoriel : « Passer » rentre dans la carte, l'étiquette du noyau est dégagée

**Fait.** Première tâche non cochée du backlog. Reproduit d'abord à 360×640 sur une partie neuve (script maison, `openGame(url, { save, viewport })`) : le bouton « Passer le tutoriel », translucide (`bg-black/40`) et posé *sous* la carte, occupait y 228–272 ; l'étiquette « NOYAU 100 / 100 » de la scène, y 229–284. Les deux textes se lisaient l'un à travers l'autre, sur les quatre cartes de l'étape 0. Correctif dans `ui/Tutorial.tsx` : le bouton quitte le dessous de la carte et devient « Passer », dans la carte, au bout du fil d'avancement (en haut à droite). La carte ne grandit que d'1 px (bas à 221 au lieu de 220) : le bouton a 44 px de haut pour le doigt mais des marges négatives (`-my-5`), donc la rangée garde 4 px. Son `aria-label` reste « Passer le tutoriel ». Le bloc du tutoriel s'arrête maintenant à la carte, opaque.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Mesures `getBoundingClientRect` carte par carte (clic sur « Suivant » entre chaque) : à 360×640 carte 102–221, étiquette 229–284 ; à 375×667 carte → 222, étiquette 240 ; à 430×900 carte → 227, étiquette 333. « Passer » mesuré à 72×44, `elementFromPoint` en son centre retombe sur lui, il ne touche pas « Suivant » (y 176–208, lui 95–139), et un clic passe bien `tutorialStep` à 5. Captures 360×640 et 320×568 ouvertes.

**Pas fait / à juger.** Deux cas où la carte recouvre encore le haut de l'étiquette (proprement, sans mélange, mais le compteur est caché) : à 320×568 sur toutes les cartes (étiquette à y 200), et à 360×640 sur les cartes dont la phrase tient sur deux lignes (« La hutte », carte → 239). Ajouté au backlog. « Passer » est plus discret que l'ancien bouton : voulu (on ne veut pas inviter à sauter), à juger par Allonzo. Essayé sans succès : `-my-4` sur le bouton — la rangée faisait 12 px au lieu de 3, la carte descendait à 229, pile au contact de l'étiquette ; il faut `-my-5`. Piège de script : les sauvegardes `tutorialStep: 2` permettent de mesurer les cartes d'une étape sans jouer les précédentes.

## 2026-11-18 — Rangée du haut : une seule ligne, même à 360 px

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Toutes les captures du journal sont à 430×900 ; regardé pour la première fois un petit téléphone (360×640, largeur Android la plus courante) et le paysage (844×390), par un script maison (`openGame(url, { save, viewport })`). À 360 px avec la sauvegarde `--village` (compteurs à cinq chiffres), la rangée du haut (`flex-wrap`) passait sur deux lignes : le bouton « réinitialiser » tombait seul au milieu, sur l'écusson de niveau, et la barre d'XP, repoussée vers le bas, passait sous le bandeau d'objectif (lui en position absolue). Correctif dans `ui/HUD.tsx` : (1) la rangée ne passe plus à la ligne, ses cinq éléments sont `shrink-0` ; (2) `formatAmount` tient chaque compteur en quatre signes — exact jusqu'à 9999, puis « 12k », « 1,2M », arrondi vers le bas (aucun coût du jeu ne dépasse 9000) ; la valeur exacte reste dans le `title` ; (3) le bouton « réinitialiser » en attente de confirmation affichait icône + « Sûr ? » et s'élargissait d'autant — « Sûr ? » remplace maintenant l'icône, le bouton reste à 44×44.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte : seuls les compteurs changent (« 10k »), aucune erreur. Mesures `getBoundingClientRect` de la rangée, avant et après clic sur « réinitialiser » : à 360 px, 19 → 341 sur une ligne (y = 10 pour les cinq) ; à 320 px, 3 → 317 avec « 10k », « 9992 », « 1,2M » ; à 430 px, 45 → 385. Bouton « Sûr ? » mesuré à 44×44 aux trois largeurs. Captures 360 et 320 ouvertes : écusson, barre d'XP et bandeau d'objectif dégagés.

**Pas fait / à juger.** À 320 px il reste 3 px de marge de chaque côté : ça tient, sans plus. Au-delà de 10 000 on ne lit plus les centaines — choix assumé, à revoir si un coût dépasse un jour 9999 (`formatAmount` est exportée pour servir ailleurs, mais les fiches affichent encore les coûts en clair, ce qui est voulu). Vu, non traité, ajouté au backlog : à 360×640 « Passer le tutoriel » se pose sur l'étiquette « NOYAU » ; en paysage, l'étiquette « NOYAU » passe sous le bandeau d'objectif et le village est petit en haut de l'écran. Essayé sans succès : garder une décimale (« 10,1k ») — cinq signes en police à chasse fixe, donc aussi large que « 10101 », aucun gain. Piège de capture : en rendu logiciel la capture prise 0,6 s après le clic montre déjà l'icône revenue (la confirmation expire à 3 s) ; se fier à la mesure faite juste avant.

## 2026-11-17 — Étiquettes des chantiers : lisibles, et derrière le menu

**Fait.** Première tâche non cochée du backlog. Reproduit d'abord (sauvegarde : tourelle et bar posés à niveau 0, clic sur « Construire ») : « BAR SPATIAL » se dessinait en miroir par-dessus la carte de la tourelle, et « TOURELLE LASER » n'était qu'un trait — vue par la tranche. Deux causes distinctes dans `scene/Buildings.tsx`. (1) Par-dessus le menu : le `<Html>` de drei prend par défaut un z-index jusqu'à 16 777 271, bien au-dessus du HUD (z 100) et des feuilles (z 105–120). Les étiquettes de scène reçoivent maintenant `zIndexRange={[40, 0]}`, comme celle du noyau qui l'avait déjà : l'étiquette de chantier, le compte à rebours d'amélioration (« ⚒ 9 s », même défaut, jamais vu parce que rarement à l'écran menu ouvert) et la jauge de recharge des gisements (`ResourceNodes.tsx`). (2) À l'envers : l'étiquette de chantier était en mode `transform`, collée au panneau de bois ; elle tournait donc avec le bâtiment et la caméra, et se lisait en miroir ou par la tranche dès qu'on la voyait de dos — **y compris menu fermé**, dans la scène : le nom d'un chantier était illisible depuis la vue par défaut. Elle est maintenant à plat sur l'écran (sans `transform`), au-dessus du panneau.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Captures avant/après ouvertes avec la sauvegarde de test : menu ouvert, plus rien par-dessus les cartes ; menu fermé, « BAR SPATIAL » et « TOURELLE LASER » se lisent à l'endroit au-dessus de leur chantier. `--village --upgrading` ouverte : le compte à rebours est toujours là. Partie neuve (tutoriel) ouverte : aucun chantier posé au départ, donc aucune étiquette — le défaut n'apparaissait qu'une fois un bâtiment placé sans être bâti, ce qui arrive à tout joueur dès sa première pose.

**Pas fait / à juger.** L'étiquette de chantier a désormais une taille fixe à l'écran (`text-xs`) au lieu de rapetisser avec la distance : plus lisible, mais avec beaucoup de chantiers lointains elles pourraient se chevaucher — pas vu, il faudrait quatre ou cinq chantiers côte à côte. La jauge des gisements reste en `transform` (une barre sans texte, le miroir ne se voit pas). Rien d'essayé sans succès. Piège de script : les nœuds `<Html>` ne sont pas des frères directs du `<canvas>`, un `querySelector` bâti là-dessus ne trouve rien — juger sur la capture.

## 2026-11-16 — Menu Construire : « Placer », « Améliorer / Construire » et « Renforcer » à 44 px

**Fait.** Première tâche non cochée du backlog. Dans `BuildSheet`, la colonne de droite d'une carte ne porte plus qu'**un** bouton, haut de 44 px (`h-11`) : « Placer » tant qu'il reste un exemplaire à poser, sinon le bouton « Améliorer / Construire » de l'exemplaire unique. Quand les deux existaient (un exemplaire posé, d'autres encore libres — tourelle 1/3, hutte 1/2), ils étaient empilés à 29 et 31 px, à 6 px l'un de l'autre ; l'exemplaire posé descend maintenant dans la rangée du dessous, celle créée hier pour les exemplaires multiples (« n°1 Améliorer », pleine largeur). Empiler deux boutons de 44 px aurait donné une colonne de 94 px : écarté. Le bouton « Renforcer » du noyau (même feuille, 31 px) passe aussi à 44 px.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Script maison à 430 px de large (sauvegarde : hutte et ferme bâties, tourelle et bar posés non bâtis, antenne bâtie), les trois onglets : chaque bouton mesuré à 44 px de haut (« Placer » 76×44, « Construire » 109×44, « Améliorer » 100×44, « Renforcer » 103×44, rangée « n°1 … » 372×44), bord droit à 401 px, `elementFromPoint` au centre retombe sur chacun, aucun libellé tronqué, et un clic sur « Construire » du bar sélectionne bien `bar`. Captures Défense et Soutien ouvertes.

**Pas fait / à juger.** Une carte « 1 exemplaire posé + place libre » gagne ~54 px (la rangée du dessous) ; les autres ne changent pas de hauteur. Vu sur les captures, non traité, ajouté au backlog : les étiquettes de scène des bâtiments posés mais non bâtis (« TOURELLE LASER », « BAR SPATIAL ») se dessinent par-dessus la feuille, en miroir — avec ma sauvegarde de test, à reproduire en partie normale. Piège de script : la ferme et la hutte ont plusieurs exemplaires, donc jamais de bouton « Améliorer » seul ; pour le cas « bouton unique », viser l'onglet Soutien (bar, antenne) ou le marché. Rien d'essayé sans succès.

## 2026-11-15 — Menu Construire : les exemplaires posés s'ouvrent par des boutons de 44 px

**Fait.** Première tâche non cochée du backlog. Dans `BuildSheet`, les puces « 1 », « 2 », « 3 » (28 px, serrées dans une colonne de 4,5 rem à droite de la carte) deviennent une rangée pleine largeur sous la carte : un bouton par exemplaire posé, 44 px de haut, qui dit ce qu'il fait — « n°1 Améliorer », « n°3 Construire » — au lieu d'un numéro nu dont le sens n'était porté que par un `title` (invisible au doigt). La carte passe de `flex` à `flex-col` avec la ligne d'origine dans un `div` interne ; la colonne de droite ne garde que « Placer » et le bouton unique. `title` remplacé par `aria-label`.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Script maison (sauvegarde à trois tourelles dont une non bâtie et deux huttes, clic sur « Construire », 430 px de large) : boutons mesurés à 119×44 (trois de front) et 182×44 (deux), bord droit à 401 px, `elementFromPoint` au centre retombe sur chacun, aucun libellé tronqué (`scrollWidth` des `span`), et un clic sur « n°3 » sélectionne bien `tourelle#3`. Captures des onglets Défense et Production ouvertes.

**Pas fait / à juger.** « Placer » et « Améliorer / Construire » de la même feuille mesurent 29 et 31 px de haut : ajouté au backlog, non traité. La carte d'un type à plusieurs exemplaires gagne ~54 px de haut ; c'est le prix de la rangée. Essayé sans succès : avec `px-2 gap-1.5 tracking-wider`, « n°3 Construire » était tronqué en « CONSTRU… » à trois boutons de front — il faut `px-1.5 gap-1 tracking-wide` (il reste peu de marge : un quatrième exemplaire ou un verbe plus long demanderait autre chose). Piège d'outil : le `clip` mesuré sur le bouton lui-même ne voit pas la troncature, il faut mesurer le `span` qui porte `truncate`.

## 2026-11-14 — Croix « fermer » et bouton « déplacer » des fiches à 44 px

**Fait.** Première tâche non cochée du backlog. Les croix de `BuildingPopup` (et son bouton déplacer), `BuildSheet`, `HeroPanel`, `ZonePopup` passent de 32 à 44 px, celle de `DecorPopup` de 28 à 44 px (icône 14 → 16 px, comme les autres). Une marge négative (`-mr-1`, `-mt-1`, `-my-1.5` selon la fiche) garde le rond aligné sur le bord du texte et empêche l'en-tête de `BuildSheet` de grandir. Les six boutons reçoivent un `aria-label` (« Fermer », « Déplacer ce bâtiment ») — ils n'en avaient pas, ce qui les rendait aussi introuvables pour un script.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; `shot.mjs --village` ouverte, inchangée, aucune erreur. Script maison (`window.__villageStore` + clics) ouvrant les cinq fiches à 430 px de large : chaque bouton mesuré à 44×44 par `getBoundingClientRect`, `elementFromPoint` en son centre retombe bien sur lui (rien ne le recouvre), bord droit ≤ 418 px, et un clic sur la croix ferme la fiche. Les cinq captures ouvertes : titres non tronqués, en-têtes de même hauteur qu'avant.

**Pas fait / à juger.** Dans `BuildSheet`, les puces numérotées des exemplaires posés (« 1 », « 2 »… à droite d'une ligne) font encore 28 px : hors du libellé de la tâche, et les agrandir demande de revoir la colonne de 4,5 rem qui les contient — ajouté au backlog. Piège d'outil : l'image de base n'a pas `node_modules` ; sans `pnpm install`, le build des outils échoue avec une trace `execFileSync` sans message utile. Pillow est cassé dans le conteneur (pas de planche-contact en Python). Rien d'essayé sans succès.

## 2026-11-13 — Portraits des fiches : la figurine entière, cadrée au centre

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village`, `--village --wave 2`, `--village --planet cristalline --wave 3`, `--arsenal --wave 10` (rien à redire), puis un script maison (`window.__villageStore` + clics) pour ouvrir chaque fenêtre que le journal disait « vérifiée par lecture du code seulement » : BuildSheet, HeroPanel, BuildingPopup, DecorPopup, ZonePopup, WaveOutcome (victoire et défaite), LevelUp. Toutes propres, sauf le portrait 3D des fiches de bâtiment (`ui/CharacterPortrait.tsx`) : le personnage était cadré trop bas — la moitié haute du cadre vide, le corps coupé sous le menton — et l'occupant de la tourelle (v7, capuche + masque) n'était qu'une bosse brune au bord du cadre. Cause : un décalage fixe de −0,85 posé sous le commentaire « le rig est construit les pieds à l'origine », qui est faux (l'origine du rig est au centre du torse ; tête à y ≈ 0,32–0,5). En mesurant le canevas, second défaut : il faisait 74 px dans une case de 82 — R3F mesure son conteneur par `getBoundingClientRect`, qui subit le `scale: 0.9 → 1` de l'ouverture de la fiche (framer-motion), et la taille de mise en page ne changeant pas ensuite, rien ne le remesurait. Correctifs : (1) le portrait mesure la boîte englobante réelle du rig une fois monté (comme `CharacterView.tsx` du studio) et l'ajuste au cadre — figurine entière, centrée, couvre-chefs et sacs à dos compris, échelle du `CharacterDef` annulée ; (2) le canevas n'est monté que lorsque le rectangle rendu du conteneur coïncide avec sa taille de mise en page, c'est-à-dire quand aucun ancêtre ne le transforme plus. Le studio n'est pas touché (il a son propre cadrage).

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures ouvertes avant/après des six fiches (tourelle, hutte, ferme, bar, antenne, marché) et de la fiche du commandant : figurine entière au centre, canevas mesuré à 82×82 (62×62 pour le commandant) ; capture `--village` inchangée ; aucune erreur console.

**Pas fait / à juger.** Les croix « fermer » des fiches (et le bouton déplacer de `BuildingPopup`) font 32 px, celle de `DecorPopup` 28 px, alors que le HUD est à 44 px depuis le 17/10 : ajouté au backlog, non traité. Piège d'outil : à 1,2 s après ouverture, le portrait est encore noir en rendu logiciel — ce n'est pas un bug, attendre 8–10 s avant de conclure. Observé sans y toucher : sur l'écran de fin de vague, l'étiquette « NOYAU » de la scène dépasse au-dessus de la carte (elle est bien derrière, c'est cosmétique). Rien d'essayé sans succès.

## 2026-11-12 — Cristalline a enfin son propre ciel

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village` puis `--village --planet cristalline`, captures ouvertes : la deuxième planète avait exactement le ciel de la Terre — même géante violette (qui se fondait dans le ciel violet), même lune grise. C'était noté comme reste depuis l'étape 2 (06/10) et revu le 11/11. `planets.ts` : `PlanetDef` gagne `sky: SkyDecor` (couleurs de la géante — globe, quatre bandes, deux anneaux — et des trois lunes) ; la Terre garde ses valeurs d'avant, Cristalline voit un monde vert et bleu à anneaux d'or et rose (la planète d'origine, de loin) avec des lunes verre rose / améthyste / menthe. `scene/Ground.tsx` : `PlanetRing` et `Moons` lisent ces couleurs ; les cratères prennent la teinte de la lune, assombrie. Au passage : les quatre bandes de la géante avaient toutes un rayon inférieur à celui du globe à leur hauteur (7,9 < 8,16, 8,9 < 8,94…) — elles étaient cachées dedans depuis toujours, la géante était unie. Rayons relevés de 0,25 à 0,3 : les bandes se voient, sur les deux planètes (sur la Terre, nuances de violet ; la capture de référence `--village` change d'autant, rien d'autre).

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures ouvertes avant/après sur Cristalline (géante bleue à bandes vertes, anneaux dorés, lune rose) et sur la Terre (géante violette, maintenant bandée ; le reste inchangé) ; aucune erreur console.

**Pas fait / à juger.** Les couleurs du ciel de Cristalline sont un choix de l'agent, à ajuster au goût. Le fond lointain (bande turquoise de l'horizon, `FarSide`/`Atmosphere`) et les étoiles restent communs aux deux planètes. Pas d'aurore animée, malgré le descriptif de la planète. Rien d'essayé sans succès.

---

## 2026-11-11 — « Gisement d’énergie de rire » : élision corrigée

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué les scénarios jamais regardés d'après le journal : `shot.mjs --arsenal`, `--placing`, `--upgrading`, `--planet cristalline`, `--wave 12`, puis un script maison (`window.__villageStore`) qui gagne la vague 5 sur Cristalline avec tourelle 4 + mortier 3 + tesla 3, rentre sur Terre et ouvre l'onglet Empire et la fiche de tourelle. Le bonus +15 % fonctionne de bout en bout (record 5, « ✓ Acquis », 97/sec = 70 × 1,2 × 1,15). Le défaut trouvé : « Gisement de énergie de rire sur place » dans le panneau Empire et la fiche des Dunes Dorées (`ui/ZonePopup.tsx`). Le tableau des noms de ressources porte maintenant sa préposition (`RESOURCE_OF` : « de boulons », « d’énergie de rire »).

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures ouvertes : panneau Empire avant/après (le texte lit « Gisement d’énergie de rire sur place. »), `--village` inchangée, aucune erreur console sur aucune capture.

**Pas fait / à juger.** `shot.mjs --upgrading` sans `--village` montre un village sans tourelle : la sauvegarde par défaut n'a pas de position pour elle, c'est l'usage de l'outil (passer `--village --upgrading`), pas un bug du jeu. Observé sans y toucher : `travelTo` remet `waveNumber` à 0 à chaque voyage, mais il n'est de toute façon pas persisté (un rechargement repart aussi à la vague 1) — cohérent, à juger par Allonzo si les vagues doivent reprendre où on en était. Le décor du ciel (planète violette, lune) est le même sur Cristalline que sur la Terre. Rien d'essayé sans succès.

## 2026-11-10 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village --wave 9`, capture ouverte : HUD, compteurs, panneau de vague, noyau, bâtiments, boutons — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-09 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village --wave 8`, capture ouverte : HUD, compteurs, panneau de vague, noyau, bâtiments, boutons — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-08 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village --wave 7`, capture ouverte : HUD, compteurs, panneau de vague, noyau, bâtiments, boutons — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-07 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village --wave 6`, capture ouverte : HUD, compteurs, panneau de vague, noyau, bâtiments, boutons — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-06 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village --wave 4`, capture ouverte : HUD, XP, objectif, panneau de vague, noyau, bâtiments, boutons — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-05 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --village --wave 3`, capture ouverte : HUD, compteurs, panneau de vague, bouton Construire, noyau, bâtiments — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-04 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --empty` et `--village --wave 5`, captures ouvertes : tutoriel, HUD, panneau de vague, bâtiments, noyau — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console.

**Pas fait / à juger.** Pas de tâche inventée. Rien d'essayé sans succès.

## 2026-11-03 — Séance de contrôle : rien à corriger

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Joué via `shot.mjs --empty` et `--village --wave 2`, captures ouvertes : tutoriel, HUD, compteurs (même à 5 chiffres), panneau de vague, bâtiments — rien de cassé ni de coupé. Aucun changement de code.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; aucune erreur console sur les deux captures.

**Pas fait / à juger.** Je n'ai pas inventé de tâche : la relève des petits textes de `ui/` est close. Pas de défaut visible sans jouer sur un vrai appareil. Rien d'essayé sans succès.

## 2026-11-02 — Coûts d'amélioration et mention d'attente du tutoriel lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Dernier reliquat de la relève des petits textes de `ui/` : coûts des améliorations et « Max » dans `HeroPanel.tsx` (0,65–0,68→0,72–0,74 rem, « Max » ambre plein), ligne « en attente » de `Tutorial.tsx` (0,68→0,74 rem). `ThreatMarkers` (0,6 rem) laissé : pastille 3D.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures `--village --wave 4` et `--village` ouvertes : mise en page inchangée, aucune erreur.

**Pas fait / à juger.** Ces éléments n'apparaissent pas sur les captures : vérifié par lecture du code. Rien d'essayé sans succès.

## 2026-11-01 — Écran de fin de vague et fiche de décor : petits textes lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Suite de la relève des tailles de texte : `WaveOutcome.tsx` (« Le noyau est réparé… / Touchez pour fermer », 0,65→0,74 rem, blanc 40→70 %) et `DecorPopup.tsx` (étiquette « Décor » 0,62→0,72 rem, description 0,7→0,74 rem, blanc 50→70 %). `ThreatMarkers` laissé (pastille 3D).

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village` ouverte : mise en page inchangée, aucune erreur.

**Pas fait / à juger.** Ces fenêtres n'apparaissent pas sur la capture : vérifié par lecture du code seulement. Pas joué sur un vrai téléphone. Rien d'essayé sans succès.

## 2026-10-31 — Fenêtre de zone et menu de construction : petits textes lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Suite de la relève des tailles de texte : `ZonePopup.tsx` et `BuildSheet.tsx` (0,6–0,7→0,74 rem, blanc 35–50→70 %, cyan 50–60→90 %). `ThreatMarkers` (0,6 rem) laissé : c'est une pastille de chiffre dans la scène 3D.

**Vérifié.** `pnpm install` d'abord (node_modules absent) ; typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village` ouverte : mise en page inchangée, aucune erreur.

**Pas fait / à juger.** Ces fenêtres ne s'ouvrent pas sur la capture : vérifié par lecture du code seulement. Pas joué sur un vrai téléphone. Les textes plus larges peuvent faire déborder des lignes étroites de `ZonePopup` ; à regarder au prochain passage. Rien d'essayé sans succès.

## 2026-10-30 — Fiches bâtiment et commandant : petits textes lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Suite de la relève des tailles de texte de `ui/` : `BuildingPopup.tsx` (pastille de rôle 0,6→0,72 rem ; « Recrute/Occupant » 0,6→0,72 rem, blanc 40→70 %) et `HeroPanel.tsx` (compteurs de niveau et recharge 0,62–0,65→0,74 rem, « Pouvoirs » 0,62→0,72 rem, blanc 40→70 %).

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village` ouverte : mise en page inchangée, aucune erreur.

**Pas fait / à juger.** Les fiches ne s'ouvrent pas sur la capture : vérifié par lecture du code seulement. Pas joué sur un vrai téléphone. Restent à 0,6–0,68 rem : `ZonePopup`, `ThreatMarkers`, `BuildSheet`. Rien d'essayé sans succès.

## 2026-10-29 — Écran de montée de niveau lisible

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En relisant les tailles de texte de `ui/`, l'écran `LevelUp.tsx` avait des textes à 0,6–0,65 rem et blanc 35–45 % — dont « Touchez pour continuer », la seule instruction pour sortir de l'écran. Passés à 0,72–0,76 rem, blanc 70 % / cyan plein.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5. La capture `shot.mjs --village` a dépassé 120 s dans cette séance et n'a pas été regardée ; l'écran de niveau n'apparaît de toute façon pas sur une capture de village — vérifié par lecture du code seulement.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. Restent à 0,6–0,66 rem : `BuildingPopup`, `ZonePopup`, `HeroPanel`, `ThreatMarkers`, `BuildSheet`. Rien d'essayé sans succès.

## 2026-10-28 — Compte à rebours des pouvoirs lisible

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En relisant les tailles de texte de `ui/`, le chiffre de recharge des boutons de pouvoir (`ui/PowerButtons.tsx`, affiché en plein combat) était à 0,6 rem, blanc 80 %. Passé à 0,75 rem, blanc plein.

**Vérifié.** `pnpm install` d'abord (node_modules absent dans la session) ; typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village --wave 3` ouverte : mise en page inchangée.

**Pas fait / à juger.** Les boutons de pouvoir n'apparaissent pas sur cette capture : le chiffre n'a été vérifié que par lecture du code. Pas joué sur un vrai téléphone. Restent à 0,6–0,66 rem : `BuildingPopup`, `ZonePopup`, `HeroPanel`, `LevelUp`, `ThreatMarkers`. Rien d'essayé sans succès.

## 2026-10-27 — Libellé « enchaînement » du combo lisible

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En relisant les captures `--village --wave 2` et `--empty`, puis les tailles de texte de `ui/`, le libellé « enchaînement » de `ui/ComboMeter.tsx` était à 0,58 rem, ambre 80 %. Passé à 0,7 rem, ambre plein.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village` sans erreur, mise en page inchangée.

**Pas fait / à juger.** Le combo n'apparaît qu'en plein combat : je ne l'ai pas vu en capture, seulement lu dans le code. Pas joué sur un vrai téléphone. Rien d'essayé sans succès.

## 2026-10-26 — Panneau de vague et détail d'objectif lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 5`, le panneau « VAGUE 5 » (titre, « abattus », « noyau », `ui/HUD.tsx`) était à 0,7 rem, et le détail d'objectif à 0,65 rem / blanc 45 %. Passés à 0,78 rem et 0,74 rem / blanc 70 %.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : le panneau se lit, mise en page inchangée.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Détail d'objectif (« 0/3 ») non vu en capture. Rien d'essayé sans succès.

## 2026-10-25 — Bouton « Passer le tutoriel » lisible

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --empty`, le bouton « Passer le tutoriel » (`ui/Tutorial.tsx`) était à 0,7 rem. Passé à 0,78 rem ; zone de toucher déjà à 44 px.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : le bouton se lit, rien ne chevauche la carte du tutoriel.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-24 — Barre d'XP : titre et compteurs lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 7`, le titre (« BRICOLEUR », 0,62 rem) et les compteurs étoile / crâne (0,7 rem, icônes 12 px) de la barre d'XP (`ui/XpBar.tsx`) étaient minuscules. Passés à 0,7 rem / 0,78 rem, icônes 14 px.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : la barre garde sa place, rien ne chevauche le bandeau d'objectif.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-23 — Écusson de niveau : zone de toucher à 44 px

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 3`, l'écusson de niveau (`ui/XpBar.tsx`), qui ouvre la fiche du commandant, ne faisait que 36 px. Ajout de `p-1 -m-1` sur le bouton : zone de 44 px, rendu inchangé.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : mise en page identique.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-22 — Légende de l'étiquette « NOYAU » lisible

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --empty`, la légende « réparé avant chaque vague » sous « NOYAU » (`scene/CrystalCore.tsx`) était à 0,52 rem, blanc 45 % : illisible. Passée à 0,66 rem, blanc 75 %.

**Vérifié.** typecheck, `wave.mjs --check`, `studio selftest`, capture avant/après : typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : la légende se lit, l'étiquette garde sa place.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-21 — Boutons « Annuler » / « Poser ici » à taille de doigt

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --placing`, les boutons de confirmation du bandeau de pose (`ui/HUD.tsx`) faisaient ~36 px de haut. Passés à 44 px minimum.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : boutons plus hauts, rien ne chevauche la légende.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-20 — Radar de vague : pastilles d'ennemis plus lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village`, la pastille « 3× Grognard » au-dessus de « Lancer la vague » (`ui/WaveRadar.tsx`) était à 0,68 rem. Passée à 0,78 rem, marges et fond un peu plus larges ; bandeau « Nouveau : … » à 0,72 rem.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : la pastille se lit, rien ne chevauche le bouton.

**Pas fait / à juger.** Bandeau « Nouveau : … » non vu en capture (vague 2+ avec nouvel ennemi). `smoke.mjs` non relancé. Rien d'essayé sans succès. Piège : `shot.mjs` écrase `game-shot.png`, qui est suivi par git — le restaurer avant de commiter.

## 2026-10-19 — Panneau de vague : libellés « abattus » / « noyau » lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 6`, les libellés « abattus » et « noyau » du panneau de vague (`ui/HUD.tsx`) étaient en blanc 60 % à 0,62 rem. Passés à blanc 75 %, 0,7 rem.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : le panneau garde sa taille, les libellés se lisent.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-18 — Bandeau d'objectif ne recouvre plus la barre d'XP

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 5`, le bandeau « Éliminez les monstres » (`ObjectiveChip`, `ui/HUD.tsx`) masquait la barre d'XP : les boutons du haut, passés à 44 px le 17/10, ont repoussé la barre sous le bandeau (positionné à 5,6 rem). Bandeau descendu à 6,5 rem, comme le bandeau de pose.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : la barre d'XP et ses compteurs se voient, le bandeau ne chevauche plus rien.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-17 — Boutons son et réinitialiser à taille de doigt

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 4`, les boutons son (32 px) et réinitialiser (~28 px, action destructive) en haut à droite (`ui/HUD.tsx`) étaient trop petits et collés l'un à l'autre. Passés à 44 px.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : la rangée tient dans 430 px, sans chevaucher la barre d'XP.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-16 — Bandeau de pose : légende et bouton « Poser ici » lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --placing`, la légende « vert = possible · rouge = occupé » (`ui/HUD.tsx`) était en blanc 50 % à 0,65 rem, et « Poser ici » inactif en blanc 30 % sur fond quasi transparent : presque invisibles sur le ciel. Légende passée à blanc 80 % / 0,72 rem avec ombre ; bouton inactif sur fond sombre, texte blanc 55 %.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : légende et bouton se lisent, rien ne bouge.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-15 — Stats « ★ / crâne » de la barre d'XP lisibles

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 2`, les compteurs meilleure vague / ennemis tués à droite de « Bricoleur » (`ui/XpBar.tsx`) étaient en blanc 40 % à 0,58 rem, quasi illisibles. Passés à blanc 75 %, 0,7 rem, icônes 12 px.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : les chiffres se lisent, la barre ne déborde pas.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Rien d'essayé sans succès.

## 2026-10-14 — Bouton « Passer le tutoriel » lisible et à taille de doigt

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --empty`, « Passer le tutoriel » (`ui/Tutorial.tsx`) était à peine lisible (blanc à 45 %) et haut d'environ 24 px. Passé à blanc 75 %, texte 0,7 rem, hauteur mini 44 px.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : le bouton se lit, rien ne chevauche le tutoriel ni la planète.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Non traité : le bloc boussole/flèches recouvre un arbre en bas à gauche (anodin).

## 2026-10-13 — Compteur de vague en double retiré du bandeau d'objectif

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village --wave 3`, « 1/7 » s'affichait deux fois : dans le bandeau d'objectif (« Éliminez les monstres », avec barre) et dans le panneau « Vague 3 » en bas à droite. `objectives.ts` ne renvoie plus ni `detail` ni `progress` pendant une vague ; le panneau reste l'indicateur. Le texte « Éliminez les monstres » est inchangé (lu par `wave.mjs`).

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : le bandeau n'a plus que la phrase, le panneau garde 1/7.

**Pas pu juger.** Le héros n'est pas identifiable sur les captures (cadrage large, rendu logiciel) : à regarder sur un vrai téléphone. `smoke.mjs` non relancé.

## 2026-10-12 — Bandeau « Nouveau : Grognard » retiré de la vague 1

**Fait.** Backlog vide (hors « En attente d'Allonzo »). Remarque laissée par la séance du 11/10 : au début de partie, le bandeau « Nouveau : … » de `ui/WaveRadar.tsx` s'ajoutait à la pastille « 3× Grognard » et au tutoriel. À la vague 1 tout est nouveau, rien à adapter : le bandeau n'apparaît plus qu'à partir de la vague 2.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village` avant/après ouvertes : le bandeau a disparu, la pastille reste, rien d'autre ne bouge.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. `smoke.mjs` non relancé. Le bandeau des vagues suivantes n'a pas été revu à l'œil.

## 2026-10-11 — Étiquette « NOYAU » dégagée du cristal

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village` et `--empty`, l'étiquette « NOYAU 100/100 » (`scene/CrystalCore.tsx`) mordait sur le haut du cristal avec la vue en portrait. `Html` remonté de y=3,5 à y=4,8.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; captures avant/après ouvertes : l'étiquette ne touche plus le cristal.

**Pas fait / à juger.** Pas joué sur un vrai téléphone. Remarque non traitée : au tout début de partie, le bandeau « Nouveau : Grognard » et la pastille « 3× Grognard » du radar s'ajoutent au tutoriel ; à juger. `smoke.mjs` non relancé.

## 2026-10-10 — Boutons de vue déplacés hors du village

**Fait.** Backlog vide (hors « En attente d'Allonzo »). En jouant `shot.mjs --village`, le bloc boussole + flèches de `ui/CameraControls.tsx`, posé à mi-hauteur à gauche, cachait le bâtiment du bord gauche. Il est maintenant en bas à gauche, juste au-dessus de « Construire » (`bottom: calc(5.5rem + var(--safe-bottom))`). Aucun changement de comportement.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ; capture `--village` avant/après ouvertes : le bâtiment est visible, pas de chevauchement avec « Construire » ni la bannière de vague. `smoke.mjs` non relancé.

**Pas fait / à juger.** Pas joué sur un vrai téléphone : le bloc peut gêner le pouce du joystick dynamique en bas à gauche. Pas essayé d'autre emplacement (côté droit pris par « Lancer la vague »).

## 2026-10-09 — Rotation de la vue moins pénible

**Fait.** Trois gênes identifiées à la lecture de `CameraControls.tsx` : boutons
de 36 px (sous les 44 px d'un doigt), vitesse fixe de 1,5 rad/s (un demi-tour =
2 s), et aucun moyen d'aller vite à un angle net. Corrigé : boutons 48 px ;
vitesse qui monte de 1,5 à 4 rad/s en 0,8 s de maintien (`ROTATE_SPEED_MAX`,
`ROTATE_RAMP`) ; un clic bref (< 0,22 s) cale la vue sur le prochain cran de
45° (`snapCamera`). Clavier : mêmes règles. Tout reste dans `cameraControl`
(refs), rien dans React/Zustand.

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `studio selftest` 5/5 ;
capture `--village` ouverte : boutons plus grands, sans chevauchement avec le
joueur ni le HUD. « Avant » = boutons de 36 px (entrée 2026-10-08).

**Pas fait / à juger.** Pas joué sur un vrai téléphone : les valeurs de rampe et
de cran sont des estimations. `smoke.mjs` non relancé. Écarté : rotation par
glissement (le joystick dynamique capture déjà le pointeur, voir en-tête de
`CameraControls.tsx`).

## 2026-10-08 — Poser un bâtiment sans tourner la vue

**Fait.** `scene/Camera.tsx` : tant que `placingBuilding` est non nul, la caméra
fond (amorti, ref `placeBlend`, rien dans React/Zustand) vers un cadrage de pose :
centré sur le village plutôt que sur le héros, 7 unités plus loin et 13 plus haut.
Toute la zone constructible tient à l'écran portrait, donc on vise partout d'un
seul doigt. Hors pose, fondu à 0 = cadrage d'avant, flèches inchangées. Cause
confirmée par la lecture du code : le héros étant le centre de la vue, une cible
loin de lui sortait du cadre. `shot.mjs --placing` (héros loin, pose en cours) ;
`smoke.mjs` gagne « pose loin du héros, sans flèches » (cible valide à >12 unités
du héros sans toucher aux flèches).

**Vérifié.** typecheck OK ; `wave.mjs --check` 2/2 ; `smoke.mjs` tous OK ;
capture `--village --placing` ouverte : planète et zone entières visibles.

**Essayé sans succès / écarté.** Suivi du point visé au bord de l'écran : plus
complexe, la vue bougerait sous le doigt pendant la visée. Le cadrage fixe large
est plus prévisible. Pas joué sur un vrai téléphone ; les bâtiments sont plus
petits à l'écran pendant la pose (à juger). Deuxième case (rotation moins
pénible) non traitée.

## 2026-10-07 — Clôture de « Deuxième planète »

**Fait.** Les six étapes (donnée, affichage, voyage, construction, vagues,
rapport) étant faites, la case « Deuxième planète » du backlog est cochée,
comme l'étape 6 le demandait. Aucun code touché.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `smoke.mjs`
lancé ; `studio selftest` 5/5 ; capture `--village` ouverte : village de la
Terre intact, aucune erreur.

**Essayé sans succès / restes.** Toujours pas joué 5 vagues sur Cristalline pour
voir le bonus +15 % s'activer, ni regardé le panneau Empire à l'œil sur
Cristalline (voir l'entrée du 06/10). Il ne reste plus de case non cochée hors
« En attente d'Allonzo » : à la prochaine séance, jouer au jeu et trouver
ce qui cloche (en commençant par ces deux vérifications).

## 2026-10-06 — 2e planète, étape 6 : ce qu'elle rapporte

**Fait.** `planets.ts` : `planetLootExtra` (sur Cristalline, chaque vague gagnée
ajoute `2×vague` matière floue et `⌈vague/2⌉` énergie de rire au butin),
`HOME_BONUS` + `planetTowerMultiplier` (avoir tenu 5 vagues sur Cristalline =
tours de la Terre +15 %, permanent, uniquement sur la Terre). `store.ts` : champ
`cristallineBest` (persisté, partagé, valeur initiale 0 donc sans migration),
mis à jour dans `rewardVictory`. Le multiplicateur est lu par `towerDps`
(`Buildings.tsx`) et par la fiche de tourelle (`BuildingPopup.tsx`), pour que
l'affichage ne mente pas. Le panneau Empire (`ZonePopup.tsx`) annonce le butin et
le bonus, avec la progression (meilleure vague/5).

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `smoke.mjs` 6/6 ;
`studio selftest` 5/5 ; capture `--village` ouverte, inchangée.

**Essayé sans succès / restes.** Je n'ai pas joué 5 vagues sur Cristalline pour voir
le bonus s'activer, ni regardé le panneau Empire à l'œil : seuls le typage et les
parcours existants le couvrent. `pnpm install` était nécessaire en début de séance
(node_modules absent). Valeurs (+15 %, 5 vagues, butin) non équilibrées. Reste à
cocher « Deuxième planète » plus bas dans le backlog une fois Allonzo satisfait.

## 2026-10-05 — 2e planète, étape 5 : ses vagues

**Fait.** Nouveau monstre **Géode** (`enemies.ts` + apparence dans `characters/defs.ts`) :
carapace de cristal, `armor: 0.4` = 40 % de dégâts en moins ; nouveau champ `armor`
(0 pour les autres) et `mitigatedDamage()` appliqué dans `damageEnemy` et
`damageEnemies` (`store.ts`). `CRISTALLINE_ROSTER` : peloton propre à la planète
(géode en fond de vague, fileur dès 1, écumeur dès 4, spectre dès 6, chaman dès 8) ;
`composeWave` / `rosterForWave` prennent la planète (défaut `terre`, donc Terre
inchangée), `startWave`, `WaveRadar` et `WaveIntro` lui passent `currentPlanet`.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; `smoke.mjs` 6/6 ;
`studio selftest` 5/5 (23 personnages) ; captures `--village` (inchangée) et
`--village --planet cristalline --wave 5 --wide` ouvertes : vague de 11 monstres
sur la planète rose, sans erreur.

**Essayé sans succès / restes.** Les monstres sont petits à l'échelle de la capture
large : je n'ai pas isolé un gros plan de la Géode pour juger sa silhouette. Le
compteur de vagues est commun aux planètes (non sauvegardé par planète), d'où des
`from` bas dans le peloton de Cristalline. Pas d'équilibrage fin des vagues.

## 2026-10-04 — 2e planète, étape 4 : y construire

**Fait.** `planets.ts` : `PlanetDef` gagne `coreColor` (cyan sur la Terre, rose
`#f0abfc` sur Cristalline) et `startBase` (vide sur la Terre ; hutte et tourelle
niveau 1 sur Cristalline, en (-5.8, -1.55) et (3.54, -3.54), positions libres de
décor). `store.ts` : `freshPlanetProgress(id)` pose la base de départ à la
première arrivée (`travelTo`) ; un retour ensuite relit la sauvegarde de la
planète, base comprise. `CrystalCore.tsx` lit la couleur de la planète courante.
Construire sur Cristalline fonctionnait déjà par le code commun : rien à ajouter
côté placement. `shot.mjs --planet` fait désormais un vrai `travelTo` (on voit
l'arrivée), et attend le délai habituel.

**Vérifié.** typecheck 6 projets OK ; `smoke.mjs` 6/6 — le parcours « voyage
planète 2 » vérifie la base (niveaux 1, positions valides selon `checkPlacement`)
et la pose d'un bâtiment de plus ; `wave.mjs --check` 2/2 ; captures
`--village --planet cristalline` (étroite et `--wide --wait 60000`) ouvertes :
cœur rose, hutte et tourelle en place ; `studio selftest` 5/5.

**Essayé sans succès.** Positions de la couronne `--arsenal` pour la base : elles
tombent sur du décor (`reason: decor`), le test l'a vu ; remplacées par des
positions balayées avec `checkPlacement`. Premier test cassé par moi (`.ok` au
lieu de `.valid`, et `placeBuilding` ouvre un panneau qui masquait les boutons).
Restes : les vagues sont encore celles de la Terre (étape 5), la coque extérieure
du cœur reste cyan clair (`#a5f3fc`), les secteurs de Cristalline ne sont pas
annexables.

## 2026-10-03 — 2e planète, étape 3 : y aller et revenir

**Fait.** `store.ts` : `travelTo(id)` et `planetSaves` (persisté). Par planète :
bâtiments (niveaux, positions, améliorations en cours), décor déblayé, secteurs
annexés, niveau du noyau. Partagés : ressources, niveau/XP du commandant, héros,
record. Refusé en pleine vague ou si verrouillé. Déblocage de Cristalline : les
quatre secteurs de la Terre annexés (`planetUnlocked`, texte affiché dans le
panneau). `ZonePopup.tsx` (`EmpirePanel`) : carte de l'autre planète avec
Partir / Rentrer ; sur Cristalline la liste des secteurs terrestres disparaît
(ses secteurs ne sont pas encore annexables, étape 4). Nouvelle sauvegarde sans
`planetSaves` : valeur initiale, pas de migration.

**Vérifié.** typecheck 6 projets OK ; `smoke.mjs` 6/6 dont le nouveau parcours
« voyage planète 2 et retour » (Partir désactivé tant que non annexé, arrivée
vierge, retour retrouve hutte et 4 secteurs) ; `wave.mjs --check` 2/2 ; capture
`--village` ouverte, inchangée ; `studio selftest` 5/5.

**Essayé sans succès.** Rien d'écarté. Un premier test échouait à cause du test
(`buildingLevels.bar` vaut `undefined`, pas 0, dans une sauvegarde de test sans
cette clé). Restes : sur Cristalline le héros repart en (0,0,0), les vagues sont
encore celles de la Terre (étape 5), et le panneau Empire n'a pas été vérifié à
l'œil sur Cristalline, seulement par le parcours automatisé.

## 2026-10-02 — 2e planète, étape 2 : l'afficher

**Fait.** La scène lit `currentPlanet` : `GameCanvas.tsx` (`SkyColor`, fond =
`palette.sky`), `Ground.tsx` (couleur d'herbe et de roche de la planète, secteurs
= `planet.zones`, arbres/buissons remplacés par des pointes de cristal
`CrystalSpire`, fleurs et champignons masqués, étang teinté). Planète 1 : rendu
identique. Outil : `shot.mjs --planet cristalline`. Toujours inaccessible depuis
le jeu (étape 3).

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; captures
`--village` (terre, inchangée) et `--village --planet cristalline` ouvertes :
sol violet, pointes lumineuses, aucune erreur ; `studio selftest` 5/5.

**Essayé sans succès.** Rien d'écarté. Restes : le ciel ne diffère que par la
couleur de fond (les étoiles/lunes/anneau sont ceux de la Terre) ; les bâtiments,
héros et ennemis gardent leurs couleurs ; `ZONES` reste utilisé hors rendu
(bonus, placement) — à traiter aux étapes 4-6.

## 2026-10-01 — 2e planète, étape 1 : la donnée

**Fait.** Nouveau `src/game/planets.ts` : `PlanetId` (`terre` | `cristalline`),
`PlanetDef` (nom, ambiance, palette dont `sky`, décor, secteurs sur le modèle de
`ZoneDef`), `PLANETS`, `planetById`. Planète 1 réutilise `ZONES` telle quelle.
Planète 2 « Cristalline » : cristal violet sous une aurore permanente (thème
choisi par l'agent, modifiable), deux secteurs (Champ de Géodes, Lac des
Miroirs). `store.ts` : `currentPlanet` (défaut `terre`), persisté sans
migration — une ancienne sauvegarde garde la valeur initiale. Rien de visible.

**Vérifié.** typecheck 6 projets OK (après `pnpm install`, node_modules
absents) ; `wave.mjs --check` 2/2 ; capture `--village` ouverte, identique à
avant, aucune erreur ; `studio selftest` 5/5.

**Essayé sans succès.** Rien d'écarté. Notes pour l'étape 2 : le décor de
Cristalline réutilise provisoirement `'ice'` (type `ZoneDef.decor` limité à 4
formes) ; l'étape 2 devra décider d'un vrai décor `crystal`. Les coûts des
secteurs de planète 2 ne sont pas calibrés.

## 2026-09-30 — Temps d'amélioration croissants

**Fait.** `gamedata.ts` : `upgradeDurationMs(niveauCible)` — construction et
niveau 2 instantanés, puis 10 s / 30 s / 90 s vers les niveaux 3 / 4 / 5.
`store.ts` : `upgrading` (id → horodatage de fin, persisté, donc l'attente
survit à la fermeture de l'onglet) ; `upgradeBuilding` paie tout de suite puis
démarre le minuteur ; `finishUpgrades` (appelé chaque seconde par
`PassiveTicker`) monte le niveau, donne l'XP et notifie le tutoriel. Le
bâtiment garde son niveau et sa production pendant l'attente. Fiche : durée
annoncée avant, compte à rebours à la place du bouton pendant. Scène :
pastille « ⚒ 9 s » au-dessus du bâtiment. Outil : `shot.mjs --upgrading`.

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; capture
`--village --upgrading` ouverte : pastille visible sur la tourelle, aucune
erreur ; `studio selftest` OK.

**Essayé sans succès.** Rien d'écarté. Non fait : pas de « terminer
maintenant » payant, pas de file de plusieurs améliorations en parallèle
limitée (elles le sont, une par bâtiment). Durées non calibrées sur appareil.

## 2026-09-29 — Les coûts d'amélioration accélèrent en fin de courbe

**Fait.** `gamedata.ts` : les niveaux 1 et 2 de chaque bâtiment gardent leur
prix (début de partie généreux, coût de déblocage des tourelles intact) ;
boulons et matière floue sont multipliés par 1,15 / 1,4 / 1,8 aux niveaux
3 / 4 / 5 (arrondis à 5 ou 50). Table de base renommée `BASE_BUILDINGS`,
`BUILDINGS` en est dérivé. Constat de départ : plusieurs pentes *baissaient*
en fin de course (tourelle ×4,4 → ×2,5 → ×2 → ×2). Noyau : 1200 / 3000 / 7000
→ 1200 / 3200 / 9000 (matière floue 180 → 200).

Boulons, niveau par niveau (avant → après) :

| bâtiment | avant | après |
|---|---|---|
| hutte | 50 → 120 → 400 → 900 → 2600 | 50 → 120 → 460 → 1250 → 4700 |
| ferme | 90 → 450 → 1200 → 3000 | 90 → 450 → 1400 → 4200 |
| bar | 150 → 700 → 2000 → 4500 | 150 → 700 → 2300 → 6300 |
| antenne | 350 → 1500 → 3500 → 7000 | 350 → 1500 → 4000 → 9800 |
| marché | 600 → 2500 → 5000 | 600 → 2500 → 5750 |
| tourelle | 180 → 800 → 2000 → 4000 → 8000 | 180 → 800 → 2300 → 5600 → 14400 |
| mortier | 420 → 1800 → 3800 → 7000 | 420 → 1800 → 4350 → 9800 |
| cryo | 540 → 2200 → 5000 | 540 → 2200 → 5750 |
| tesla | 720 → 2800 → 6000 → 12000 | 720 → 2800 → 6900 → 16800 |

**Vérifié.** typecheck 6 projets OK ; `wave.mjs --check` 2/2 ; capture
`--village` sans erreur ; `studio selftest` 5/5. Tableau calculé à part
(pas de tsx dans le dépôt pour l'importer).

**Essayé sans succès.** Rien d'écarté. Limite : les rapports restent non
monotones sur quelques bâtiments (le saut 1→2 est le plus fort), seule la fin
de courbe a été relevée. Chiffres non calibrés sur appareil réel.

## 2026-09-28 — Récolte boostée en tout début de partie

**Choix de la tâche.** Allonzo a tranché trois cases le 28/09 (voir
`BACKLOG.md`, section « Décisions d'Allonzo du 28/09 ») et demande de les
prendre une par séance, dans l'ordre. Première case : « le début est assez
rapide, sauf la récolte des ressources ; mais ensuite tout va à la même
vitesse ». Les deux cases suivantes (coûts qui montent, temps d'amélioration
qui grandissent) vont justement ralentir le milieu et la fin de partie —
cette case-ci ne doit toucher que le tout début, sans empiéter dessus.

**Fait**

- Un multiplicateur `EARLY_GAME_BOOST_MULTIPLIER = 2` actif pendant
  `EARLY_GAME_BOOST_DURATION_MS = 3 minutes` après le début d'une partie
  neuve (`gamedata.ts`, fonction `earlyGameBoost`).
- Appliqué à un seul endroit : `addResources` dans `store.ts`. C'est le seul
  point qui reçoit à la fois la production passive des bâtiments
  (`tickPassive`, appelé depuis `PassiveTicker` dans `GameCanvas.tsx`) *et*
  la récolte manuelle sur les gisements (`ResourceNodes.tsx`, tap sur un
  gisement) — vérifié en cherchant tous les appelants des deux fonctions
  (`grep addResources( tickPassive(` sur tout `src/`, deux appelants trouvés,
  tous deux couverts). Le déblayage de décor (`clearDecor`) et le butin de
  vague (`rewardVictory`) écrivent `resources` directement sans passer par
  `addResources` : ils ne sont pas concernés, volontairement — la demande
  porte sur la « récolte », pas sur ces deux systèmes à part.
- Nouveau champ `gameStartedAt` dans le store, horodatage posé à `Date.now()`
  à la création d'une partie neuve (`initialGameState`) et à chaque
  `resetGame()`. **Persisté** (ajouté à `partialize`) : sans ça, un simple
  rechargement de page aurait redémarré le minuteur pour n'importe quelle
  partie, boostant aussi une partie déjà avancée à chaque réouverture — ce
  qui aurait justement violé la contrainte « sans rien changer au milieu ni
  à la fin ». Version de sauvegarde montée à 3 ; `migrate` fixe
  `gameStartedAt = 0` (donc boost déjà expiré) pour toute sauvegarde
  antérieure à ce champ, plutôt que `Date.now()` — une partie déjà en cours
  ne doit pas se retrouver boostée au premier chargement après cette mise à
  jour.
- Le calcul est `(res.x || 0) * boost` avec `boost` qui vaut exactement `1`
  hors de la fenêtre des 3 minutes : la formule redevient bit à bit celle
  d'avant cette séance dès que le boost n'est pas actif, aucune valeur
  numérique existante n'a changé.

**Vérifié comment**

- `pnpm install` (nécessaire, `node_modules` absent au démarrage de la
  séance) puis `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le scénario `--tourelle` construit sa sauvegarde avec
  `version: 2`, donc migrée à `gameStartedAt = 0`, boost inactif : le combat
  n'est pas concerné par cette séance de toute façon).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression (changement de données/logique pures, aucun rendu
  touché).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.
- **Le chiffre avant/après, seule preuve qu'un multiplicateur temporel
  fonctionne réellement** (aucune des commandes standard ne mesure un débit
  dans le temps) : script Playwright ad hoc réutilisant `getChromium`/
  `serveStatic` de `lib.mjs`, partie neuve (aucune sauvegarde en
  `localStorage`, donc `gameStartedAt` tout juste posé), Hutte niveau 1
  posée via `window.__villageStore.setState`, lecture de `resources.boulons`
  à t=0 puis t=6s :
  - **Avec boost** (partie de moins de 3 minutes) : 50 → 98 boulons sur 6 s,
    soit **8,00/s** — exactement le double des 4/s de la Hutte niveau 1
    (`gamedata.ts`), comme attendu.
  - **Sans boost** (`gameStartedAt` forcé à 0, simulant une partie hors de
    la fenêtre ou une sauvegarde migrée) : 50 → 74 boulons sur 6 s, soit
    **4,00/s** — identique au taux d'avant cette séance, confirmant qu'aucun
    changement n'atteint le milieu ni la fin de partie.
  Script jetable, non ajouté au dépôt.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance côté implémentation. Une alternative envisagée
  puis abandonnée avant tout code : ne pas persister `gameStartedAt` et le
  fixer une seule fois au chargement du module JS (donc à chaque ouverture
  d'onglet). Plus simple, mais boosterait aussi une partie avancée à chaque
  rechargement de page — contraire à la demande explicite « sans rien
  changer au milieu ni à la fin ». Persister le champ et le figer au tout
  premier `Date.now()` d'une partie neuve règle ça proprement.

**Reste ouvert**

- Voir `BACKLOG.md` : la suite des décisions du 28/09 — coûts qui montent
  avec la progression, puis temps d'amélioration croissants façon Clash of
  Clans. Ces deux cases vont ralentir le milieu/la fin de partie, exactement
  ce que cette case-ci ne devait pas toucher.
- La durée (3 min) et le multiplicateur (×2) sont un premier chiffre
  raisonnable, pas calibré au ressenti sur un vrai appareil : à resserrer
  dans `gamedata.ts` (`EARLY_GAME_BOOST_DURATION_MS`,
  `EARLY_GAME_BOOST_MULTIPLIER`) si Allonzo le trouve trop court/long ou pas
  assez marqué une fois testé.

---

## 2026-09-27 — La fiche du Marché mentait sur son bonus de butin une fois « Dunes Dorées » annexée

**Ce qui a été trouvé en démarrant.** Pas de piège : `HEAD` local
(`claude/bold-brown-hq5puy`) et `origin/main` pointaient déjà sur le même
commit (`6f57da5`, le correctif du 26/09, radar de vague) après `git fetch
origin main --prune` — la branche de la veille avait bien été fusionnée.
`pnpm install` (`node_modules` absent), `pnpm run typecheck` (passe), `node
tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien de cassé
au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
44 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des ~47 défauts déjà corrigés
depuis le 25/08 et les deux non-bugs déjà écartés (Villageois 7, cas de
repli caméra aux alignements cardinaux), en ciblant explicitement des zones
moins fouillées que `ui/*.tsx` et `scene/*.tsx` (déjà passés au peigne fin le
25/09 et le 26/09) : `gamedata.ts` bâtiment par bâtiment, `zones.ts`,
`objectives.ts`, `progress.ts`, character-studio, panneaux Empire/secteur.

**Recherche.** L'agent a trouvé un défaut dans `gamedata.ts` (lignes
287-289, blurb du Marché) : le champ `effect` de chaque niveau du Marché
(« Butin de vague +15 % / +30 % / +45 % ») ne compte que le propre bonus de
niveau du bâtiment (`MARCHE_LOOT_BONUS = 0.15` par niveau), rendu tel quel
par `ui/BuildingPopup.tsx` (avant correctif, lignes 249-250 et 290). Or le
vrai multiplicateur appliqué à chaque victoire de vague (`store.ts` lignes
217-220, `lootBonus`) combine ce bonus **multiplicativement** avec
`zoneEffects(unlockedZones).loot`, qui inclut le bonus du secteur « Dunes
Dorées » une fois annexé (+30 %, `zones.ts` ligne 156) — jamais reflété dans
le texte. Même famille de défaut que les fiches de tour du 13/09 et du
23/09 (dégâts/ralentissement non multipliés par le bonus de secteur), mais
jamais traité pour le Marché : `TurretSheet` dans le même fichier recalcule
déjà `dps`/`slow` avec `zoneFx`, rien d'équivalent n'existait pour le Marché.

**Scénario concret vérifié en direct** (Playwright, script jetable) : Marché
niveau 3 (« Butin de vague +45 % » affiché) + secteur Dunes Dorées annexé.
Multiplicateur réel : (1 + 0,45) × (1 + 0,30) = 1,885, soit +88,5 % — presque
le double de ce qu'annonçait le texte. Déjà faux dès le niveau 1 (+15 %
annoncé contre +49,5 % réel une fois le secteur pris).

**Fait**

- `ui/BuildingPopup.tsx` : nouvelle fonction `marcheLootEffect(level,
  zoneFx)` qui recalcule le pourcentage réel à partir de
  `MARCHE_LOOT_BONUS` (exporté de `gamedata.ts`) et `zoneFx.loot` (déjà
  disponible via `zoneEffects`, importé pour `TurretSheet`). `shownEffect`
  et `nextEffect` remplacent les accès directs à `shownLevelData.effect` /
  `nextLevelData.effect` : pour tout bâtiment autre que le Marché, aucun
  changement (le texte brut de `gamedata.ts` continue d'être affiché tel
  quel) ; pour le Marché, le texte est recalculé à l'affichage avec le
  bonus de secteur courant, exactement comme `TurretSheet` le fait déjà pour
  dps/ralentissement.
- Aucun changement à `MARCHE_LOOT_BONUS`, à `store.ts` ni à `zones.ts` :
  uniquement le texte affiché, pas le calcul réel (déjà correct).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le Marché n'entre dans aucun des deux scénarios).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` : ouverte
  et regardée — village inchangé, aucune régression visuelle.
- Script Playwright jetable (non gardé, basé sur `lib.mjs` : sauvegarde avec
  Marché niveau 3, `window.__villageStore.setState` pour annexer `dunes` et
  sélectionner le bâtiment) : popup affiche bien « Butin de vague +89 % »
  (arrondi de 88,5 %) secteur annexé, puis « Butin de vague +45 % » une fois
  `dunes` retiré de `unlockedZones` — les deux valeurs correspondent
  exactement au calcul de `store.ts`, plus au texte figé d'avant correctif.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement le panneau de bâtiment du jeu.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée par lecture directe de `store.ts`/`zones.ts` puis confirmée en
  direct dans le jeu réel (popup affiché, deux valeurs avant/après secteur).

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.
- L'agent de recherche a aussi relu `objectives.ts`, `progress.ts`, les
  blurbs de Ferme/Hutte/Antenne/tours dans `gamedata.ts` et les commentaires
  de `zones.ts` sans trouver d'autre défaut de ce type cette fois-ci.

## 2026-09-26 — Le radar de vague annonçait un monstre qui n'apparaissait pas dans la vague

**Ce qui a été trouvé en démarrant.** Pas de piège : `origin/main` a
fast-forward de `d902830` à `600c2e5` (correctif du 25/09, Onde de choc)
pendant `git fetch origin main --prune`, confirmant que la branche de la
veille avait bien été fusionnée. Branche `claude/bold-brown-dzgemi` créée
fraîche depuis ce commit (aucune trace de la branche sur le remote au début
de la séance). `pnpm install` (`node_modules` absent), `pnpm run typecheck`
(passe), `node tools/game-check/wave.mjs --check` (2/2), capture `--village`
— rien de cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
43 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des ~45 défauts déjà corrigés
depuis le 25/08 et les deux non-bugs déjà écartés (Villageois 7, cas de
repli caméra aux alignements cardinaux), pour ne rien reproposer, en
ciblant explicitement des fichiers pas encore cités (fiches d'ennemis,
autres jauges du HUD, popups de secteur/décor, objectifs autres que la
hutte, progress.ts).

**Recherche.** L'agent a trouvé un vrai défaut dans `ui/WaveRadar.tsx`
(lignes 27-31 avant correctif). Le docstring du fichier promet : « La
composition est deterministe (voir `composeWave`), donc ce qui est annonce
est exactement ce qui sortira. » Le bandeau « Nouveau : {nom} » calculait
pourtant `newcomer` en comparant `rosterForWave(next)` (les profils
*éligibles* à partir de cette vague) à `rosterForWave(next - 1)` — jamais le
contenu réel tiré par `composeWave(next, count)`, la fonction qui pondère et
tire au sort (`enemies.ts`) ce qui compose vraiment la vague. Un profil qui
vient de devenir éligible peut très bien ne pas être tiré du tout dans une
petite vague. Rejoué le PRNG exact (mulberry32, graine `wave * 0x9e3779b1`,
copié tel quel depuis `enemies.ts`) dans un script jetable :
- **Vague 3** (7 monstres, Fileur devient éligible à `from: 3`) : composition
  réelle 100 % Grognard, aucun Fileur — le bandeau affichait pourtant
  « Nouveau : Fileur — Deux fois plus rapide, mais fragile. »
- **Vague 8** (17 monstres, Spectre devient éligible à `from: 8`) :
  composition réelle grognard/écumeur/fileur/bombeur uniquement, aucun
  Spectre — le bandeau affichait « Nouveau : Spectre — … ».

Déterministe et systématique pour ces deux vagues précises tant que
`WAVE_ROSTER` et la formule de graine ne changent pas (la graine ne dépend
que du numéro de vague, pas d'un tirage de partie).

**Fait**

- `ui/WaveRadar.tsx` : `kinds = composeWave(next, count)` calculé une seule
  fois (déjà nécessaire pour `summary`, réutilisé pour `newcomer`) ; un
  `Set<EnemyKind>` `present` en dérive. `newcomer` ne retient plus qu'un
  profil à la fois nouvellement éligible (`!previous.includes`) **et**
  réellement tiré dans cette vague (`present.has`). Aucun changement à
  `composeWave`, `rosterForWave` ni `WAVE_ROSTER` : uniquement la condition
  d'affichage du bandeau, pas le tirage lui-même.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le radar n'entre dans aucun calcul de combat).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` : ouverte
  et regardée — vague 1, bandeau « Nouveau : Grognard » toujours affiché
  correctement (cas où l'annonce reste vraie, la vague 1 est 100 % grognard).
- Script Node jetable (non gardé) reproduisant exactement `WAVE_ROSTER`,
  `composeWave` et l'ancien vs nouveau calcul de `newcomer` : confirme que
  l'ancien calcul annonçait bien « fileur » en vague 3 et « spectre » en
  vague 8 (les deux faux positifs trouvés par l'agent de recherche) et que
  le nouveau calcul renvoie `undefined` dans les deux cas — plus aucune
  fausse annonce pour ces vagues, sans toucher aux autres.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement l'affichage du radar de vague (hors système de personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte par lecture directe du code puis confirmée par rejeu du
  PRNG dans un script indépendant — pas de fausse piste explorée cette
  séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.
- D'autres bandeaux ou textes du jeu pourraient avoir le même genre de
  défaut (afficher une catégorie éligible plutôt qu'un résultat réellement
  tiré) — l'agent de recherche a relu la quasi-totalité de `ui/*.tsx` et
  plusieurs fichiers de `scene/` sans en trouver d'autre cette fois-ci.

## 2026-09-25 — L'Onde de choc du héros touchait des monstres bien au-delà de ce que montrait son propre éclair visuel

**Ce qui a été trouvé en démarrant.** Pas de piège : `origin/main` a
fast-forward de `d902830` à `288127e` (correctif du 24/09, objectif de la
seconde hutte) pendant le premier `git fetch origin`, confirmant que la
branche de la veille avait bien été fusionnée. Branche locale
`claude/bold-brown-pcji9z` déjà à jour sur ce commit, rien à rebaser.
`pnpm install` (`node_modules` absent), `pnpm run typecheck` (passe), `node
tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien de
cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
42 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des 32 défauts déjà corrigés
depuis le 25/08 et les deux non-bugs déjà écartés (Villageois 7, cas de
repli caméra aux alignements cardinaux), pour ne rien reproposer.

**Recherche.** L'agent a trouvé un défaut dans `heroPowers.ts` (ligne 96
avant correctif) : le déclenchement du pouvoir « Onde de choc » calcule les
dégâts et la poussée sur un vrai rayon, `SHOCK_RADIUS = 6.5` (`hero.ts`),
mais appelle `spawnBurst(hx, hy + 0.8, hz, POWERS.onde.color, 2.6, 0.65)` —
un `power` de 2,6 choisi indépendamment de ce rayon. Le rendu de l'anneau
(`scene/CombatEffects.tsx`, ligne 119 : `r = t * power * 2.1`, appliqué à
une géométrie de rayon de base 0,78) n'atteint donc que
`0,78 × 2,6 × 2,1 ≈ 4,26` unités à pleine expansion — 65 % du rayon réel de
6,5. Un monstre touché entre 4,3 et 6,5 unités du héros encaisse les 220
dégâts (`SHOCK_DAMAGE`) et se fait repousser sans que l'éclair ne semble
l'atteindre. Confirmé en direct par l'agent de recherche : quatre monstres
placés à 6,4 unités ont bien perdu 220 pv en déclenchant le pouvoir via le
vrai bouton du HUD, largement au-delà du rayon que l'anneau visuel peut
couvrir.

**Fait**

- `heroPowers.ts`, ligne 96 : `power` passé à `spawnBurst` remplacé par
  `SHOCK_RADIUS * 0.8` (au lieu de `2.6` fixe) — même convention que le
  mortier (`scene/Buildings.tsx` ligne 1044, `stats.splash * 0.8`), le seul
  autre appel de `spawnBurst` déjà dérivé d'un vrai rayon de jeu plutôt que
  d'un facteur d'échelle arbitraire. Rayon visuel maximal désormais
  `0,78 × (6,5 × 0,8) × 2,1 ≈ 8,52` : l'anneau dépasse le rayon réel
  d'environ 31 %, exactement comme le fait déjà le mortier pour son propre
  rayon de zone — aucun monstre dans le vrai rayon de dégâts ne peut plus
  rester hors de portée visuelle de l'anneau en expansion.
- Aucun changement à `SHOCK_DAMAGE`, `SHOCK_RADIUS`, `SHOCK_PUSH` ni à la
  logique de dégâts/poussée elle-même (`triggerPower` lignes 78-93,
  inchangées) : uniquement la taille du retour visuel, pas l'équilibrage.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle,
  victoire avec — inchangé (le pouvoir du héros n'entre dans aucun des deux
  scénarios, qui ne touchent jamais aux boutons de pouvoir).
- `node tools/game-check/shot.mjs --village --out …` : identique à la
  référence — capture statique du village, aucun pouvoir déclenché, non
  affectée par ce changement.
- Script Playwright jetable (non gardé, basé sur `lib.mjs`/`build.mjs`,
  méthode reprise de l'agent de recherche) : vague lancée, niveau du
  commandant forcé à 5 (débloque le pouvoir, requiredLevel 4), clic sur le
  vrai bouton « Onde de choc » du HUD une fois des monstres en approche.
  Un monstre passe de 120 à ~0 pv (le `SHOCK_DAMAGE` de 220 dépasse ses 120
  pv de base) au déclenchement — le pouvoir touche toujours normalement.
  Tentative de mesurer la distance exacte du monstre touché : le champ
  `enemy.pos` du magasin est la position de **spawn**, pas la position
  vivante (tenue dans `enemyPositions`, une `Map` interne à la scène, non
  exposée sur `window`) — non concluant, abandonné au profit du calcul
  géométrique ci-dessus (exact, ne dépend d'aucune mesure en direct) et de
  la vérification déjà faite par l'agent de recherche à distance connue
  (6,4 unités).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement les effets visuels de combat du jeu (hors système de
  personnages).

**Essayé sans succès, à ne pas refaire**

- Mesurer la distance réelle du monstre touché via `enemy.pos` dans le
  magasin (`window.__villageStore.getState().enemies`) : ce champ est figé
  au point d'apparition de la vague, pas la position courante pendant la
  marche vers le cœur. Pour une prochaine séance qui aurait besoin de la
  position vivante d'un monstre depuis un script externe, il faudrait soit
  exposer `enemyPositions` (actuellement interne à `scene/utils.ts`) sur
  `window` à des fins de test, soit lire les coordonnées d'un objet 3D
  directement via Three.js — pas fait ici, le calcul géométrique a suffi.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.
- L'anneau de l'Onde de choc dépasse maintenant le vrai rayon d'environ
  31 %, comme celui du mortier — cohérent avec la convention existante,
  mais si une séance future veut une correspondance exacte plutôt
  qu'approximative pour tous les bursts liés à un vrai rayon de jeu, il
  faudrait revoir ensemble les constantes de `scene/CombatEffects.tsx`
  (rayon de base 0,78, facteur 2,1) et le mortier en même temps — pas fait
  ici pour rester sur un correctif minimal d'une seule séance.

## 2026-09-24 — L'objectif « une seconde hutte doublerait vos boulons » mentait passé le niveau 1

**Ce qui a été trouvé en démarrant.** Pas de piège : `HEAD` local et
`origin/main` pointaient déjà sur le même commit (`81270d3`, le correctif du
23/09, fiche du Cryo-diffuseur) après `git fetch origin main`
(`git ls-remote origin 'refs/heads/claude/*'` : rien, la branche de la veille
avait bien été fusionnée puis supprimée). Branche déjà positionnée sur
`claude/bold-brown-p0w8pa` à ce même commit. `pnpm install` (`node_modules`
absent). `pnpm run typecheck` (passe), `node tools/game-check/wave.mjs
--check` (2/2), capture `--village` — rien de cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
41 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des 31 défauts déjà corrigés
depuis le 25/08 et les deux non-bugs déjà écartés (Villageois 7, cas de
repli caméra aux alignements cardinaux), pour ne rien reproposer.

**Recherche.** L'agent a trouvé un vrai défaut dans `objectives.ts` (ligne
94-96, avant correctif) : dès que le joueur n'a qu'une seule hutte posée,
l'objectif affiché est « Une seconde hutte doublerait vos boulons », sans
condition sur le niveau de cette hutte. Or chaque exemplaire produit pour
son propre compte (`gamedata.ts`, `levels[i].passive.boulons` : 4/6/8/11/16
selon le niveau 1 à 5 ; `GameCanvas.tsx`, `PassiveTicker`, somme sur tous les
exemplaires) et une seconde hutte démarre toujours au niveau 1 (+4/s) : le
doublement n'est vrai que si la première hutte est encore au niveau 1
elle-même. Cet objectif ne s'affiche qu'en dernier dans l'échelle de
conditions (après « deuxième défense » vague 3, Bar vague 4, Tesla vague 5,
Cryo vague 6) — au moment où le joueur l'atteint réellement, sa première
hutte est le plus souvent déjà montée : niveau 3 (8/s) + 4/s = 12/s, soit
+50 %, pas +100 % ; niveau 4 (11/s) + 4/s = 15/s, soit +36 %. Le même genre
de défaut que les fiches de tour corrigées le 13/09 et le 23/09 (un chiffre
affiché qui ignore l'état réel du bâtiment), mais dans le système
d'objectifs plutôt qu'une fiche.

**Fait**

- `objectives.ts` : nouvelle fonction `passiveBoulons(state, base)` qui
  additionne la production réelle de tous les exemplaires déjà construits
  d'un type (même logique que `PassiveTicker`, via `buildingData(id)` comme
  l'exige le commentaire de tête de `gamedata.ts`). La condition « moins de
  deux huttes posées » compare maintenant la production actuelle de la
  première hutte au gain d'une seconde hutte fraîche (toujours +4, niveau
  1) : le texte reste « doublerait » seulement si ce gain double ou plus le
  total actuel, sinon bascule sur « augmenterait vos boulons » — vrai dans
  tous les cas, sans jamais chiffrer un ratio qu'il ne peut pas garantir.
- `BUILDINGS` et `buildingData` importés ensemble depuis `gamedata.ts`
  (`buildingData` ajouté à l'import existant).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle,
  victoire avec — inchangé (le texte d'un objectif n'entre dans aucun
  calcul de combat).
- `node tools/game-check/shot.mjs --village --out /tmp/apres-village.png` :
  identique à la référence historique (le scénario `--village` a deux
  huttes dès le départ dans une version antérieure du village de référence,
  et de toute façon `tutorialStep: 5` masque `ObjectiveChip` seulement au
  tout début — capture non affectée par ce changement de texte).
- Script Playwright jetable (non gardé, basé sur `tools/game-check/lib.mjs`
  et `build.mjs`) : une seule hutte posée, tourelle + tourelle#2 + bar +
  tesla + cryo construits, `waveNumber: 6` (pour dépasser tous les paliers
  de mi-partie et atteindre la branche « seconde hutte »), lecture directe
  du texte affiché par `ObjectiveChip`. Hutte au niveau 1 : « Une seconde
  hutte doublerait vos boulons » (inchangé, cas où l'affirmation reste
  vraie). Hutte au niveau 3 : « Une seconde hutte augmenterait vos boulons »
  (avant correctif, affichait à tort « doublerait »). Les deux captures
  confirment la bascule exactement au seuil attendu.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement un texte d'objectif du jeu (hors système de personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte à la première lecture puis confirmée en direct — pas de
  fausse piste explorée cette séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-23 — La fiche du Cryo-diffuseur mentait sur son ralentissement une fois la Toundra annexée

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `git
ls-remote origin refs/heads/main` renvoyait déjà `ad4acac` (le correctif du
22/09, onglet Production), et un premier `git fetch origin main` local avait
affiché par erreur `d902830` (cache/latence) avant qu'un second fetch ne
confirme `ad4acac` — la branche de la veille avait bien été fusionnée et
supprimée (`git ls-remote origin 'refs/heads/claude/*'` : rien). Branche
redémarrée depuis `origin/main` (`git checkout -B claude/bold-brown-4m90ap
origin/main`, comme demandé quand la branche précédente est déjà fusionnée).
`pnpm install` (`node_modules` absent). `pnpm run typecheck` (passe), `node
tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien de
cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
40 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des 30 défauts déjà corrigés
depuis le 25/08 (pour ne rien reproposer), plus les deux non-bugs déjà
écartés (Villageois 7, cas de repli caméra aux alignements cardinaux).

**Recherche.** L'agent a trouvé un vrai défaut dans `BuildingPopup.tsx`
(`TurretSheet`, ligne 71-76 avant correctif) : la ligne « Ralentissement »
de la fiche du Cryo-diffuseur affichait `stats.slow` brut (35/45/55 % selon
le niveau), sans jamais tenir compte du bonus de secteur — exactement le
même genre de défaut que celui corrigé le 13/09 pour la ligne « Dégâts »
d'une tour (non multipliée par `zoneEffects().towerDamage`), et dont le
commentaire laissé au-dessus de `TurretSheet` avertissait explicitement
(« Les degats affiches doivent donc... tenir compte du bonus... ») — mais
sans jamais étendre l'avertissement au ralentissement, son cas jumeau.

Le combat réel (`scene/Enemies.tsx` lignes 224-242) additionne au
ralentissement du Cryo-diffuseur (`slow`, écrit sur le monstre par la tour)
le froid ambiant de la zone « Toundra de Givre » une fois annexée
(`zoneChill = zoneEffects(...).enemySlow`, +12 %, `zones.ts` ligne 128),
plafonné à 85 % (`Math.min(0.85, slow + zoneChill)`). Un Cryo-diffuseur de
niveau 1 (35 % affiché) ralentissait donc réellement les monstres de 47 %
une fois la Toundra annexée, sans que la fiche ne le dise jamais.

En vérifiant en direct (voir « Vérifié comment »), un second défaut est
apparu, provoqué par le premier correctif : `gamedata.ts` portait aussi un
champ `effect` statique et redondant sur les trois niveaux du
Cryo-diffuseur (`'Ralentit de 35 % dans un rayon de 5,7'`), qui dupliquait
exactement les deux mêmes informations (pourcentage + rayon) déjà rendues,
correctement et dynamiquement, par les lignes « Ralentissement » et « Zone
de gel » de `TurretSheet` juste en dessous. Avant le correctif du jour, ce
texte statique et la ligne dynamique affichaient par coïncidence le même
chiffre faux (35 %) ; après avoir corrigé la ligne dynamique, les deux se
sont mis à se contredire dans le même panneau (35 % contre 47 %) —
nouvelle incohérence introduite par le premier correctif, repérée sur la
capture de vérification avant de committer. Plutôt que dupliquer le calcul
une seconde fois dans une nouvelle chaîne, le champ `effect` — purement
redondant — a été supprimé des trois niveaux du Cryo-diffuseur.

Cette suppression a révélé un troisième problème, préexistant celui-là et
sans lien avec le ralentissement : le bloc « Après amélioration » de
`BuildingPopup.tsx` (ligne ~283) s'affichait sans condition dès que
`level > 0`, même quand `nextLevelData.passive` est vide et
`nextLevelData.effect` absent — un encadré bleu vide, juste l'en-tête sans
contenu. Repéré sur la capture après suppression du champ `effect` du
Cryo-diffuseur (encadré vide), puis confirmé déjà présent avant toute
modification de cette séance pour la Tourelle laser et le Mortier (aucun
des deux n'a jamais eu de champ `effect` ni de `passive` non vide à aucun
niveau) — donc déjà en production, invisible faute d'avoir jamais regardé
ce panneau précis pour ces deux tours avec `--wave`/`--village` seuls (ni
l'un ni l'autre n'ouvre de fiche). Corrigé en conditionnant l'affichage du
bloc à la présence réelle de contenu (`passive` non vide OU `effect`
défini), comme le fait déjà le bloc « Actuellement » juste au-dessus
(`hasPassive`/`shownLevelData?.effect`/`shownLevelData?.turret`).

**Fait**

- `BuildingPopup.tsx` (`TurretSheet`) : lecture de `zoneEffects().enemySlow`
  en plus de `.towerDamage` (un seul `useGameStore`, renommé `zoneFx`),
  ligne « Ralentissement » recalculée en `Math.min(0.85, stats.slow +
  zoneFx.enemySlow)` pour la valeur actuelle et la valeur « après
  amélioration », au même plafond que `scene/Enemies.tsx`. Commentaire de
  tête de `TurretSheet` complété pour couvrir ce cas jumeau.
- `gamedata.ts` : champ `effect` retiré des trois niveaux du
  Cryo-diffuseur (texte statique et redondant, devenu incohérent avec la
  ligne dynamique corrigée).
- `BuildingPopup.tsx` : le bloc « Après amélioration » ne s'affiche plus
  que s'il a un contenu réel (`passive` non vide ou `effect` présent) —
  corrige un encadré vide préexistant pour la Tourelle laser et le
  Mortier, révélé par la suppression du champ `effect` du Cryo-diffuseur.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe, avant et après le dernier
  correctif du bloc « Après amélioration ».
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle,
  victoire avec — inchangé (aucune des trois corrections ne touche au
  calcul de combat, seulement à son affichage).
- `node tools/game-check/shot.mjs --village --out /tmp/apres-village.png` :
  identique à la référence historique.
- `node tools/game-check/shot.mjs --arsenal --out /tmp/apres-arsenal.png` :
  rien de changé dans la vue d'ensemble (aucune fiche ouverte dans ce
  scénario).
- Trois scripts Playwright jetables (non gardés, basés sur
  `tools/game-check/lib.mjs`) : (1) Cryo-diffuseur niveau 1 posé, panneau
  ouvert via `window.__villageStore.setState({selectedBuilding: 'cryo'})`,
  d'abord sans zone débloquée (35 % → 45 %, comme avant), puis avec
  `unlockedZones: {givre: true}` posé par le même `setState` — capture
  montrant bien « 47 % → 57 % » sur la ligne Ralentissement, et « 5,7 →
  6,9 » sur Zone de gel, cohérents entre eux ; capture intermédiaire ayant
  servi à repérer l'encadré vide, capture finale confirmant sa disparition.
  (2) Même méthode pour la Bobine Tesla (a un vrai `effect`, « 2 cibles
  simultanées ») : encadré « Après amélioration » toujours affiché avec son
  contenu, non affecté par le changement de condition. (3) Tourelle laser
  niveau 2 : plus d'encadré vide sous « Coût du niveau suivant ».
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement des fiches et des données de tour (hors système de
  personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort au sens propre, mais une fausse bonne idée évitée de
  justesse : corriger uniquement la ligne « Ralentissement » sans toucher
  au champ `effect` du Cryo-diffuseur aurait laissé la fiche se contredire
  elle-même (35 % dans la phrase, 47 % dans le tableau juste en dessous) —
  repéré seulement grâce à la capture de vérification avec zone débloquée,
  pas par la seule lecture du diff. Sans cette capture, cette séance aurait
  fini avec un nouveau mensonge à la place de l'ancien.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.
- Aucun autre champ `effect` statique ne duplique une donnée affectée par
  un bonus de secteur (vérifié : seuls Cryo-diffuseur et Antenne avaient un
  `effect` chiffré ; Antenne décrit un bonus du héros non lu par
  `zoneEffects()`, Tesla décrit un nombre de cibles non affecté par les
  zones) — rien d'autre à corriger dans l'immédiat sur ce point précis.

## 2026-09-22 — Le panneau Construire ne s'ouvrait pas sur l'onglet promis par le tutoriel

**Ce qui a été trouvé en démarrant.** Pas de piège : `HEAD` local et
`origin/main` pointaient déjà sur le même commit (`c8df817`, la fiche du
Tesla corrigée le 21/09) après `git fetch origin main` — la branche de la
veille avait bien été fusionnée. Branche redémarrée depuis `origin/main`
(`git checkout -B claude/bold-brown-jhakbo origin/main`, comme demandé quand
la branche précédente est déjà fusionnée). `pnpm install` (`node_modules`
absent). `pnpm run typecheck` (passe), `node tools/game-check/wave.mjs
--check` (2/2), capture `--village` — rien de cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
39 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des 29 défauts déjà corrigés
depuis le 25/08 (pour ne rien reproposer).

**Recherche.** L'agent a trouvé un vrai défaut dans `BuildSheet.tsx` (ligne
82) : l'onglet actif du panneau de construction était initialisé par
`useState<Tab>(tutorialStep === 2 ? 'production' : 'defense')`, avec un
commentaire explicite juste au-dessus disant l'intention : pendant l'étape
« bâtissez une hutte » du tutoriel, la feuille doit s'ouvrir directement sur
l'onglet Production, puisque le tutoriel l'annonce (`Tutorial.tsx` ligne 64 :
« Choisissez la hutte : Onglet « Production », puis « Placer » »).

Le problème : l'argument passé à `useState` n'est évalué qu'**une seule
fois**, au montage du composant — sémantique standard de React, pas une
supposition. `BuildSheet` est monté en permanence dès le début de partie :
`App.tsx` rend `<HUD />` sans condition, et `HUD.tsx` (ligne 255) rend
toujours `<BuildSheet open={sheetOpen} .../>` — seul le contenu interne est
montré ou caché via `open`, le composant lui-même n'est jamais
démonté/remonté (pas de `key`, vérifié par recherche du seul appel du
composant dans tout `src/`). Au moment du montage, en tout début de partie,
`tutorialStep` vaut `0` (`store.ts` ligne 253) : l'initialisation figeait
donc `tab` sur `'defense'` pour toujours, rien ne le resynchronisant ensuite
(aucun `useEffect`, seuls les clics sur les boutons d'onglet changent `tab`).
Le joueur qui atteint réellement l'étape 2 et ouvre « Construire » tombait
donc sur l'onglet Défense, devait chercher lui-même l'onglet Production —
exactement ce que le commentaire disait vouloir éviter.

Vérifié par lecture de code (`BuildSheet.tsx` lignes 73-88, `HUD.tsx` ligne
255, `App.tsx` ligne 31, `store.ts` ligne 253, `Tutorial.tsx` lignes 60-66),
puis en direct : script Playwright jetable (sauvegarde `tutorialStep: 2`,
clic sur le bouton « Construire », lecture des classes/styles des quatre
boutons d'onglet). Avant correctif : l'onglet Défense porte la classe active
(fond blanc translucide, texte blanc), Production reste au style inactif.
Après correctif : c'est Production qui porte `background-color: rgb(74, 222,
128)` (le vert du rôle) et le style actif, Défense retombe au style inactif
— capture jointe (`tab_check.png`) montrant le panneau ouvert directement sur
Production, avec la Hutte cerclée du liseré magenta du tutoriel en tête de
liste.

**Fait**

- `BuildSheet.tsx` : l'initialiseur figé de `useState<Tab>` est remplacé par
  `useState<Tab>('defense')` plus un `useEffect` qui bascule sur
  `'production'` quand la feuille s'ouvre (`open`) pendant l'étape 2 du
  tutoriel (`tutorialStep === 2`). Import de `useEffect` ajouté. Le
  commentaire d'intention est conservé et complété pour expliquer pourquoi un
  simple initialiseur ne suffisait pas (composant monté en permanence).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (l'onglet ouvert par défaut n'entre dans aucun calcul de
  combat).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à la référence historique (le scénario `--village` démarre avec
  `tutorialStep: 5`, hors de l'étape concernée, aucune raison que la capture
  change).
- Script Playwright jetable (non gardé) : sauvegarde `tutorialStep: 2`, clic
  sur « Construire », lecture des classes/styles des boutons d'onglet avant
  et après correctif (voir « Recherche » ci-dessus) — bascule confirmée sans
  ambiguïté, capture visuelle à l'appui.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement l'onglet par défaut d'un panneau UI du jeu (hors système de
  personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte à la première lecture puis confirmée en direct — pas de
  fausse piste explorée cette séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-21 — Le push de la veille récupéré, et la fiche du Tesla mentait sur l'exclusivité anti-aérien

**Ce qui a été trouvé en démarrant.** Piège cette fois, contrairement aux
huit dernières séances : le conteneur avait persisté depuis la séance du
20/09, `HEAD` local était déjà sur la branche `claude/bold-brown-25pnot`
avec un commit du 20/09 (`c442af7`, le correctif du faisceau de la Tourelle
laser) — mais `git ls-remote origin 'refs/heads/claude/*'` ne renvoyait
**aucune** branche `claude/*` sur le dépôt distant, et `origin/main`
pointait encore sur `d902830` (la veille de `c442af7`) : le push de fin de
la séance du 20/09 n'avait jamais atteint le serveur. Le commit local était
complet et déjà vérifié (voir son entrée ci-dessous) — poussé directement
(`git push -u origin claude/bold-brown-25pnot`), sans rejouer le travail.
La fusion automatique (`auto-merge.yml`) l'a intégré à `main` en un peu
moins d'une minute (`git fetch origin main` confirmant `origin/main` à
`c442af7`). Branche ensuite redémarrée depuis `origin/main`
(`git checkout -B claude/bold-brown-25pnot origin/main`), comme demandé
quand la branche de la veille a déjà été fusionnée. `pnpm install`
(`node_modules` absent). `pnpm run typecheck` (passe), `node
tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien de
cassé au départ, une fois le retard rattrapé.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête
de `BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil
requis, 38 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration, avec la liste complète des 28 défauts déjà corrigés
depuis le 25/08 (pour ne rien reproposer).

**Recherche.** L'agent a trouvé un vrai défaut dans `gamedata.ts` (ligne
363, blurb de la Bobine Tesla) : « Arc qui frappe plusieurs monstres à la
fois — la seule tour qui abat les volants. » Or le Cryo-diffuseur a lui
aussi `hitsAir: true` à ses trois niveaux (lignes 348, 351, 354), bel et
bien exploité en combat (`Buildings.tsx:455` filtre les cibles volantes sur
ce champ, `:485`/`:1043` appliquent les dégâts de zone en conséquence) — et
sa propre fiche le confirme sans détour : « Ralentit tous les monstres de
sa zone, volants compris. » (ligne 342). Le commentaire de code
équivalent, au-dessus de la définition des tours (lignes 295-299), avait
déjà été identifié faux et corrigé le 09/09 (commit `6481f53`) — mais ce
correctif n'avait touché que le commentaire interne, jamais le texte
réellement affiché au joueur dans le panneau de construction
(`BuildSheet.tsx:191`, `{data.blurb}`) et la fiche du bâtiment posé
(`BuildingPopup.tsx:221`, même rendu direct). Un même mensonge factuel,
recopié une fois du commentaire de code vers le texte joueur, jamais
corrigé de ce côté-là en douze jours.

Vérifié par lecture de code des deux côtés (`gamedata.ts` lignes 342-363
contre `Buildings.tsx` lignes 455, 485, 1043) : aucune ambiguïté, le champ
`hitsAir` est identique sur les deux tours et produit le même effet réel en
combat.

**Fait**

- `gamedata.ts` (blurb du Tesla) : « la seule tour qui abat les volants »
  remplacé par « volants compris », au même gabarit que le blurb du Cryo
  qui dit déjà « volants compris » — sans revendiquer d'exclusivité que le
  code ne tient pas.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle,
  victoire avec — inchangé (un texte de fiche n'entre dans aucun calcul de
  combat).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à la référence historique (un changement de texte de fiche
  n'affecte aucun rendu 3D visible dans ce scénario).
- Lecture directe des deux composants qui rendent `data.blurb`
  (`BuildSheet.tsx:191`, `BuildingPopup.tsx:221`) : rendu brut, sans
  transformation ni troncature — le nouveau texte s'affichera tel quel.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement un texte de fiche de bâtiment (`gamedata.ts`, hors système de
  personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte à la première lecture — pas de fausse piste explorée
  cette séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le piège du push oublié (déjà vu les 29/08, 31/08, 01/09, 06/09, 08/09) a
  refait surface, sous une forme légèrement différente : cette fois le
  conteneur avait persisté d'une séance à l'autre au lieu d'être recréé,
  et l'entrée du 20/09 ne mentionne aucune trace d'un `git push` exécuté
  ni de son résultat — le commit était prêt et vérifié, mais semble n'avoir
  jamais été poussé. Le contrôle `git merge-base --is-ancestor HEAD
  origin/main` en tout début de séance (la parade posée après le 08/09)
  a de nouveau fait son travail : détecté immédiatement, corrigé en un
  `git push` avant de commencer le vrai travail du jour. Toujours la bonne
  habitude à garder en ouverture de chaque séance.
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-20 — Le faisceau de la Tourelle laser s'arrêtait avant d'atteindre sa cible

**Ce qui a été trouvé en démarrant.** Pas de piège : `HEAD` local (`d902830`,
le correctif de la jauge noyau du HUD du 19/09) et `origin/main` pointaient
déjà sur le même commit après `git fetch origin main`
(`git merge-base --is-ancestor` vrai immédiatement). Branche recréée depuis
`origin/main` (`git checkout -B claude/bold-brown-n9sba3 origin/main`).
`pnpm install` (`node_modules` absent). `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien de
cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
37 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration en tâche de fond, avec la liste complète des 26 défauts
déjà corrigés depuis le 25/08 (pour ne rien reproposer).

**Recherche.** L'agent a trouvé un vrai défaut dans `Buildings.tsx`
(`BuildingTourelle`) : le rayon laser visible est un cylindre enfant du
canon, positionné et dimensionné **en dur** — `position={[0, 0, 4.5]}` et
hauteur `8` dans la géométrie — soit un segment couvrant toujours
exactement [0,5 ; 8,5] unités devant le canon, quelle que soit la distance
réelle de la cible verrouillée. Or la portée de la tourelle laser
(`gamedata.ts`) va de 9,1 (niveau 1) à 12 (niveau 5), toujours strictement
au-delà de 8,5 : le rayon visible s'arrêtait donc systématiquement avant
d'atteindre le monstre qu'il blessait réellement (`findTargets` autorise le
tir jusqu'à `stats.range`, bien plus loin que 8,5). Le Tesla et les
Chasseurs spatiaux du Bar recalculent au contraire la longueur exacte de
leur effet chaque frame (`worldToLocal` + `scale.set`) — la tourelle laser
avait été oubliée lors de ce traitement, jamais touchée depuis sa création.

Vérifié par lecture de code (`Buildings.tsx` lignes 963-967 contre
`gamedata.ts` lignes 310-314) puis en direct, en deux temps :
- **Visuellement** : script Playwright jetable (préréglage `--village`,
  tourelle niveau 2, portée 9,8) avec un monstre injecté directement dans
  `enemies` (comme le 15/09, sans passer par `startWave`, pour éviter la
  bannière) à une distance calculée de 9,75 unités de la tourelle. Capture
  avant correctif : le rayon s'arrête net à mi-chemin, loin avant le
  monstre. Après correctif : le rayon s'étire jusqu'à lui. Un monstre
  injecté marche vers le cristal à chaque frame, et sous SwiftShader une
  seule frame peut représenter plusieurs secondes de temps simulé (déjà
  documenté le 15/09) : les captures suivantes montrent le monstre ayant
  dérivé plus ou moins loin selon les essais, mais toujours avec un rayon
  qui s'étire visiblement bien au-delà de l'ancienne longueur fixe pour le
  rejoindre — jamais un simple segment court comme avant.
- **Numériquement, pour trancher sans dépendre du rendu** : instrumentation
  temporaire (`console.log`, retirée avant ce commit) comparant, sur la
  toute première frame où la cible est verrouillée (distance réelle exacte
  de placement, 9,75 unités, non encore parcourue), la position du bout du
  rayon en coordonnées **monde** à la position réelle de la cible. Avant
  correctif (bout du rayon recalculé à l'ancienne longueur fixe) : écart de
  2,10 unités. Après correctif : écart de 6,6×10⁻¹⁵ (zéro aux erreurs
  d'arrondi flottant près). Preuve directe, indépendante du facteur
  d'échelle du bâtiment (×1,35 à ×1,4175 selon le niveau) qui rendait la
  comparaison des seules valeurs en repère local peu lisible.

**Fait**

- `Buildings.tsx` (`BuildingTourelle`) : après le `lookAt` du canon vers la
  cible, `barrelRef.current.updateWorldMatrix(true, false)` force la mise à
  jour de `matrixWorld` (sinon `worldToLocal` mesurerait l'orientation de la
  frame précédente — `lookAt` ne touche que le quaternion local). La
  distance réelle à la cible est ensuite mesurée dans le repère local du
  canon (`worldToLocal`, même technique que les arcs du Tesla, invariante à
  la rotation) puis appliquée au rayon : `position.z` et `scale.y`
  calculés à partir de cette distance au lieu des valeurs fixes `4,5`/`8`.
  Un décalage de départ (`BEAM_START = 0.5`) est conservé pour que le rayon
  ne démarre pas visuellement dans le canon, comme avant.
- Deux constantes nommées (`BEAM_START`, `BEAM_GEOMETRY_HEIGHT`) remplacent
  les nombres en dur `4.5`/`8`, en commentaire au-dessus de la fonction.
- La géométrie du cylindre (rayon dépendant du niveau, inchangé) n'a plus de
  position fixe dans le JSX : elle est posée par le `useFrame` comme la
  visibilité l'était déjà.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (la longueur visuelle du rayon n'entre dans aucun calcul
  de dégâts, seul `towerDps(stats.dps)` compte, non touché).
- `node tools/game-check/shot.mjs --village --out /tmp/apres_final.png` :
  identique à la référence historique (aucune tourelle active dans ce
  scénario, aucune raison que la capture change).
- Script Playwright jetable (non gardé, deux variantes) : capture visuelle
  avant/après (voir « Recherche » ci-dessus) et instrumentation numérique
  avant/après (écart de 2,10 unités ramené à ~0). Les deux racontent la
  même histoire.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement le rendu d'un effet de la tourelle laser (`scene/Buildings.tsx`,
  hors système de personnages).

**Essayé sans succès, à ne pas refaire**

- **Juger le correctif à l'œil sur un monstre injecté en direct, avec une
  seule capture après une attente fixe (400 ms).** Le monstre marche vers
  le cristal à chaque frame, et sous SwiftShader une frame peut représenter
  plusieurs centaines de ms à plusieurs secondes de temps simulé (déjà
  documenté le 15/09, confirmé à nouveau ici) : une position de départ mal
  choisie (alignée à peu près sur l'axe tourelle-cristal) ne laisse qu'une
  marge de progression de ~0,1 unité avant de retomber sous l'ancien
  plafond de 8,5 — largement moins qu'un seul pas de simulation. Une
  position cherchée par script pour maximiser la marge (perpendiculaire à
  l'axe tourelle-cristal, ~1,44 unité de marge avant 8,5) a réduit le
  problème sans l'éliminer : plusieurs essais ont quand même montré le
  monstre dérivé loin de sa position de départ avant la capture. **Ne pas
  compter sur une capture d'écran unique pour juger la longueur d'un effet
  qui suit une cible mobile dans cet environnement** — soit figer la cible
  (aucun mécanisme simple trouvé pour cela : réécrire `store.enemies` à
  chaque `requestAnimationFrame` ne l'a pas empêché de dériver, l'intervalle
  entre deux réécritures laissant passer un pas de simulation parfois très
  long), soit instrumenter le calcul directement (ce qui a été fait ici,
  et qui a tranché sans ambiguïté).
- **Comparer les distances en unités locales (repère du canon) directement
  au `target.dist` retourné par `findTargets` (en unités monde).** Écart
  inexpliqué au premier essai (9,75 contre 7,01) qui a semé le doute sur la
  justesse du correctif, avant de comprendre qu'il s'agit simplement du
  facteur d'échelle du bâtiment (`BUILDING_SCALE` combiné au bonus de
  niveau, ~1,42 pour une tourelle niveau 2) : `worldToLocal` annule
  correctement ce facteur, et l'appliquer ensuite en position/échelle dans
  ce même repère local restitue la bonne longueur une fois rendu — comme le
  fait déjà le Tesla. Comparer plutôt les positions **du bout du rayon** et
  de la cible, toutes deux reconverties en coordonnées monde
  (`localToWorld`), a tranché sans ambiguïté et évite ce piège pour une
  future vérification similaire.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-19 — La jauge « noyau » du HUD restait rouge même à pleine vie

**Ce qui a été trouvé en démarrant.** Pas de piège : `HEAD` local
(`90baf1a`, le correctif de la couleur du cristal du 18/09) et `origin/main`
pointaient déjà sur le même commit après `git fetch origin main`
(`git merge-base --is-ancestor HEAD origin/main` vrai immédiatement).
Branche recréée depuis `origin/main` (`git checkout -B
claude/bold-brown-tgr2na origin/main`). `pnpm install` (`node_modules`
absent). `pnpm run typecheck` (passe), `node tools/game-check/wave.mjs
--check` (2/2) — rien de cassé au départ.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête
de `BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil
requis, 35 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large déléguée à un
agent d'exploration en tâche de fond, avec la liste complète des sujets
déjà couverts depuis le 25/08 (pour ne rien reproposer).

**Recherche.** L'agent a trouvé un vrai défaut dans `HUD.tsx` (le mini
panneau de statut affiché en bas à droite pendant une vague, à ne pas
confondre avec l'anneau 3D autour du cristal) : la jauge « abattus » suit
bien `waveKills/waveEnemyCount` en vert, mais la jauge « noyau », censée
représenter `coreHp/coreMaxHp`, utilisait une classe Tailwind fixe
(`bg-gradient-to-r from-red-600 to-red-400`) — seule sa **largeur**
dépendait des PV réels (`animate={{ width: ... }}`), jamais sa couleur.
Un joueur voyait donc un signal d'alarme rouge en permanence, y compris à
100 % de vie. Or le jeu a justement posé la convention vert (> 60 %) →
ambre (> 30 %) → rouge pour la santé du noyau, dans `CrystalCore.tsx`
(`ringColor`, corrigé le 18/09 pour que ce soit *l'anneau au sol*, pas le
cristal, qui porte ce code couleur) — cette jauge du HUD affiche la même
information mais n'avait jamais reçu la même règle, contredisant le
principe que la correction de la veille venait d'établir.

Vérifié par lecture de code (`HUD.tsx` lignes 223-234 contre `CrystalCore.tsx`
ligne 57) puis en direct : `node tools/game-check/shot.mjs --village --wave 5
--wide` (coeur à 100/100 pendant la vague 5) montrait la barre entièrement
rouge avant le correctif.

**Fait**

- `HUD.tsx` : ajout de `coreHpPercent` et `coreHpBarColor` (mêmes seuils
  0,6/0,3 et mêmes couleurs `#34d399`/`#fbbf24`/`#f87171` que `ringColor`
  dans `CrystalCore.tsx`), appliqués en `style={{ backgroundColor: ... }}`
  sur la barre au lieu de la classe Tailwind statique. Un commentaire
  renvoie explicitement à `CrystalCore.tsx` comme source de vérité des
  seuils, pour qu'une future séance ne les fasse pas diverger.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle,
  victoire avec — inchangé (la couleur de cette jauge n'entre dans aucun
  calcul de combat).
- `node tools/game-check/shot.mjs --village --wave 5 --wide
  --out /tmp/hud_full.png` : noyau à 100/100, barre verte (avant le
  correctif : rouge). Capture à l'appui.
- Script Playwright jetable (non gardé) : `coreHp` forcé à 20 % puis 45 %
  du maximum pendant la vague 5 (`store.setState`) — barre rouge à 20 %,
  ambre à 45 %, cohérent avec les seuils de `CrystalCore.tsx`. Captures à
  l'appui pour les trois paliers (100 %, 45 %, 20 %).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à la référence historique (le mini panneau de statut de vague
  ne s'affiche que pendant une vague, absent de ce scénario).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement le HUD du jeu (`ui/HUD.tsx`, hors système de personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte à la première lecture — pas de fausse piste explorée
  cette séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-18 — Le cristal du noyau tournait au rouge, contre son propre commentaire

**Ce qui a été trouvé en démarrant.** Pas de piège : `HEAD` local
(`da99169`, le correctif du panneau villageois du 17/09) et `origin/main`
pointaient déjà sur le même commit après `git fetch origin main`
(`git merge-base --is-ancestor HEAD origin/main` vrai immédiatement).
Branche recréée depuis `origin/main` (`git checkout -B
claude/bold-brown-fyqd94 origin/main`). `pnpm install` (`node_modules`
absent). `pnpm run typecheck` (passe), `node tools/game-check/wave.mjs
--check` (2/2), capture `--village` — rien de cassé à l'œil nu.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête
de `BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil
requis, 34 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : recherche large d'un bug de
contenu ou d'affichage, déléguée à un agent d'exploration en tâche de fond
avec la liste complète des sujets déjà couverts depuis le 25/08 (pour ne
rien reproposer).

**Recherche.** L'agent a relu `JOURNAL.md` et le code, et trouvé
`CrystalCore.tsx` (lignes 51-58), jamais mentionné dans les 34 séances
précédentes. Le docstring du fichier (lignes 22-38) raconte un retour de
playtest — « on ne comprend pas pourquoi il devient rouge ou bleu » — et
annonce la correction : « le cyan est la couleur d'identité du cristal, pas
celle de sa santé (...) seul le cristal lui-même reste cyan », tout le code
vert → ambre → rouge étant déplacé sur l'anneau au sol. Le code
n'implémentait pas cette promesse : `const color = isDanger ? '#ff4444' :
'#7df9ff'` faisait dépendre la couleur du cristal (`isDanger = hpPercent <
0.5`) de la même santé que l'anneau, avec un seuil différent (50 % contre
60 %/30 % pour l'anneau) — deux signaux de danger désynchronisés sur le
même objet, exactement la confusion que le commentaire dit avoir éliminée.
`color` est réutilisé par le maillage du cristal, son enveloppe filaire,
les trois éclats flottants et le point light : toute l'identité visuelle du
noyau basculait donc au rouge sous 50 % de vie.

Vérifié par lecture de code puis en direct : script Playwright jetable
(scénario `--village`, `store.setState({ coreHp: 30 })` pour passer sous le
seuil de 50 %) — avant le correctif, cristal, enveloppe et éclats rouges ;
capture à l'appui après correctif : cristal resté cyan à 30/100 PV, seul
l'anneau au sol vire au rouge (sous 30 %, comme prévu).

**Fait**

- `CrystalCore.tsx` : `color` fixé à `'#7df9ff'` (le cyan constant), plus
  de dépendance à `isDanger`. `isDanger` reste utilisé ailleurs dans le
  fichier (vitesse de rotation, pulsation de l'anneau), non touché — seule
  la couleur du cristal correspondait au bug signalé par le commentaire.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle,
  victoire avec — inchangé (la couleur du cristal n'entre dans aucun calcul
  de combat).
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png` :
  rendu normal, cristal cyan à pleine vie.
- Script Playwright jetable : `store.setState({ coreHp: 30 })` sur le
  scénario `--village` — capture montre le cristal toujours cyan à 30/100
  PV, l'anneau au sol rouge (sous le seuil de 30 % de l'anneau). Avant le
  correctif, le cristal lui-même passait au rouge dès 50 %.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement la couleur du noyau de cristal (`scene/CrystalCore.tsx`, hors
  système de personnages).

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte à la première lecture — pas de fausse piste explorée
  cette séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-17 — Le panneau d'un deuxième exemplaire de bâtiment promettait un villageois qui ne viendrait jamais

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `HEAD` local
(`7898425`, le correctif de la caméra du 16/09) et `origin/main` pointaient
déjà sur le même commit après `git fetch origin main` (`git log
origin/main` montrait la même tip). Branche recréée depuis `origin/main`
(`git checkout -B claude/bold-brown-e0j2g4 origin/main`). `pnpm install`
(`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
33 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien
de cassé à l'œil nu.

**Recherche.** Déléguée à un agent d'exploration en tâche de fond : lecture
complète de `JOURNAL.md` (4128 lignes) et `BACKLOG.md` pour lister tout ce
qui a déjà été vérifié correct ou écarté, puis recherche dans le code actuel
d'un texte affiché qui ne correspond plus à la logique réelle — le motif le
plus fréquent des 30+ dernières séances.

L'agent a trouvé un vrai défaut, apparu après les relectures précédentes des
`blurb` de bâtiments (09-04, 09-05, qui ne couvraient que le cas à un seul
exemplaire) : `scene/Villagers.tsx` fait apparaître un villageois en
parcourant `BUILDING_RESIDENT` (`gamedata.ts`) par identifiant de **base**
(`hutte`, `ferme`, `marche`, `bar`, `antenne`, `tourelle`) et en testant
`buildingLevels[buildingId]` — jamais `hutte#2` ou `tourelle#3`, qui
n'existent dans `buildingLevels` que depuis l'ajout des exemplaires
multiples le 21/08. Construire une deuxième ou troisième Hutte (ou Ferme,
ou Tourelle laser — les trois seuls types à la fois dans
`BUILDING_RESIDENT` et à `maxInstances` supérieur à 1) ne fait donc jamais
venir de second villageois. Or `BuildingPopup.tsx` résolvait le portrait et
le bandeau « OCCUPANT » sur `data.id`, l'identifiant de base partagé par
tous les exemplaires (`data = buildingData(selectedBuilding)`), donc
affichait le même portrait pour « Hutte n°2 » que pour la première — et le
blurb de la Hutte disait explicitement « Un villageois vient s'y installer »
quel que soit l'exemplaire construit.

Vérifié par lecture de code (les trois fichiers) puis confirmé en direct :
script Playwright jetable réutilisant le scénario `ARSENAL` de `shot.mjs`
(qui construit déjà `hutte#2` et `tourelle#2`), panneau ouvert par
`selectBuilding('hutte#2')` — texte DOM extrait montrait bien « OCCUPANT »
et « Un villageois vient s'y installer » pour la Hutte n°2, comme pour la
première.

**Fait**

- `gamedata.ts` : blurb de la Hutte réduit à « Produit des boulons en
  continu tant que la partie est ouverte. » — la phrase sur le villageois
  n'était vraie que pour le premier exemplaire ; le portrait + bandeau
  « OCCUPANT » du panneau suffit à communiquer l'information pour celui-là,
  sans texte redondant à corriger par exemplaire.
- `BuildingPopup.tsx` : le calcul de `residentIndex`/`resident` (portrait +
  bandeau « OCCUPANT »/« Recrute ») est désormais conditionné à
  `copy === 1` (`copy = instanceNumber(selectedBuilding)`, déjà lu plus haut
  dans le fichier pour le suffixe « n°2 » du titre) — plus aucun portrait
  pour un exemplaire au-delà du premier, cohérent avec ce que
  `Villagers.tsx` peuple réellement.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le panneau d'un bâtiment n'entre dans aucun calcul de
  vague).
- Script Playwright jetable (scénario `ARSENAL`, non gardé) : panneau ouvert
  successivement sur `hutte`, `hutte#2` et `tourelle#2`. Avant le correctif,
  les trois affichaient « OCCUPANT » (et `hutte`/`hutte#2` la phrase sur le
  villageois). Après : `hutte` affiche toujours le portrait et « OCCUPANT »
  (capture à l'appui, mise en page inchangée, blurb réduit sans la phrase
  redondante) ; `hutte#2` et `tourelle#2` n'affichent plus ni portrait ni
  bandeau, seule la description de production/défense reste, sans trou dans
  la mise en page (le bloc entier disparaît proprement, pas de portrait vide).
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png` :
  identique à avant (le scénario `--village` n'a qu'un seul exemplaire de
  chaque bâtiment, aucun panneau ouvert non plus).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a touché ni le rig ni les registres de personnages,
  seulement le texte et l'affichage du panneau du jeu.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste unique proposée par l'agent de recherche,
  vérifiée exacte à la première lecture — pas de fausse piste explorée
  cette séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts du
  correctif de caméra du 16/09 : toujours pas raffiné, toujours pas gênant
  (voir cette entrée).
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-16 — La caméra coincée au sud (signalée depuis le 08/09) enfin corrigée

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `HEAD` local
(`dfbcceb`, le correctif de la barre de vie du 15/09) et `origin/main`
pointaient déjà sur le même commit après `git fetch origin main`
(`git merge-base --is-ancestor dfbcceb origin/main` vrai immédiatement).
Branche recréée depuis `origin/main` (`git checkout -B claude/bold-brown-yy41n3
origin/main`). `pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
32 séances de suite écartée depuis le 15/08), « faire le tour de la planète »
et « deuxième planète » (chantiers à part entière depuis le 22/08). Suivant la
consigne pour ce cas : `pnpm run typecheck` (passe), `node
tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien de cassé
à l'œil nu.

**Reprise d'un vrai bug diagnostiqué et jamais traité, pas une nouvelle
recherche.** `JOURNAL.md` du 08/09 (repris à chaque séance depuis dans « reste
ouvert », jusqu'au 15/09 inclus) documentait un bug de caméra complet — la vue
reste bloquée dans le village de départ (regard traversant la Ferme) quand le
héros s'éloigne loin au sud sans tourner la boussole, pire dans Dunes Dorées
(rayon 19) mais déjà présent dans le plateau de base au-delà de z ≈ −13 — sans
jamais le corriger, jugé à chaque fois « risqué sans pouvoir tester les
commandes sur un vrai appareil » parce que la piste envisagée alors (rendre le
décalage caméra relatif à la direction radiale du héros) touchait aussi à
`cameraControl.yaw`, partagé avec la conversion du joystick dans `Hero.tsx`.

Relu `scene/Camera.tsx` avec ce diagnostic en tête : la caméra vise une
position `heroPos + (sin(yaw)×13, ground+13.5, cos(yaw)×13)`, où `ground =
surfaceY(heroPos.x, heroPos.z)` — le sol **sous le héros**, pas sous la
caméra. Or `surfaceY` ne dépend que du rayon au centre de la planète
(`sqrt(PLANET_RADIUS² − r²) − PLANET_RADIUS`, `world.ts`). Tant que la caméra
reste à peu près au même rayon que le héros, l'approximation tient. Mais à
yaw 0, un héros plein sud (rayon 19) donne un décalage `(0, +13)` presque
exactement opposé à sa propre direction depuis le centre : la caméra retombe
à un rayon de 6 (bien plus près du centre que le héros), avec une hauteur
calculée pour un rayon de 19 (beaucoup plus bas) — elle plonge sous le
terrain, bien plus haut à ce rayon-là, pile au niveau des toits du village.
Confirmé par calcul (`ground` à r=19 : −8,25 ; caméra à −8,25+13,5 = 5,25,
quasi identique aux 5,26 mesurés par debug le 08/09) puis par script
Playwright jetable reproduisant l'état exact du 08/09 (téléportation du héros
en `[0, 0, -19]`, zones débloquées) : capture identique à la description
d'alors, vue bloquée sur le village de départ.

**Correctif retenu : un plancher sur le rayon de la caméra, pas un
changement de repère.** Plutôt que la piste écartée le 08/09 (rendre le
décalage relatif à la direction radiale, qui touche `yaw`), empêché la
position visée de se rapprocher du centre plus que le héros lui-même : si
`(x, z)` calculé tombe à un rayon inférieur à celui du héros, il est
redimensionné radialement jusqu'au rayon du héros (même direction, magnitude
étendue). Comme `surfaceY` ne dépend que du rayon, ce plancher restaure
exactement l'hypothèse dont dépend le calcul de hauteur : caméra et héros au
même rayon (ou plus loin), donc à peu près à la même hauteur de sol. Ne
touche ni `cameraControl.yaw` ni sa direction — donc pas d'impact sur la
conversion du joystick dans `Hero.tsx`, qui reste inchangée. Le plancher ne se
déclenche jamais en jeu normal près du centre (rayon héros ≈ 0 < rayon caméra
naturel ≈ 13), donc aucun risque sur le cadrage par défaut, dont dépendent
toutes les captures existantes.

**Fait**

- `scene/Camera.tsx` : calcul de `targetX`/`targetZ` inchangé dans le
  principe, mais si leur rayon (`Math.hypot`) tombe sous le rayon du héros, il
  est redimensionné à ce rayon (repli sur `heroPos` lui-même si le vecteur
  calculé est quasi nul, pour éviter une division par une valeur proche de
  zéro). Commentaire ajouté expliquant l'hypothèse sur `surfaceY` et pourquoi
  ce correctif ne touche pas `yaw`.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (la caméra n'entre dans aucun calcul de combat).
- `node tools/game-check/smoke.mjs` : 5/5, dont le parcours « caméra tournée +
  pose », qui exerce justement `cameraControl.yaw` en dehors de 0 — inchangé.
- Script Playwright jetable reproduisant l'état exact du bug du 08/09
  (héros téléporté en `[0, 0, -19]`, zones débloquées, `yaw` par défaut à 0) :
  avant le correctif, capture identique à la description du 08/09 (vue
  bloquée sur le village) ; après, le héros et le décor de Dunes Dorées
  (sable doré, pitons sombres) apparaissent correctement — vue du dessus,
  attendue puisqu'à cet angle précis le décalage est exactement opposé à la
  direction du héros et le plancher ramène la caméra exactement au-dessus de
  lui (voir « essayé sans succès » plus bas pour pourquoi cet angle précis
  dégénère en vue plongeante plutôt qu'en vue de trois-quarts).
- Même script avec `yaw` tourné d'environ 1 s vers la droite (touche flèche,
  comme un joueur le ferait) avant la téléportation : vue de trois-quarts
  normale sur le héros dans Dunes Dorées, aucune trace de clipping — confirme
  que le cas plongeant ci-dessus est propre à l'alignement exact yaw=0/plein
  sud, pas un défaut général du correctif.
- `node tools/game-check/shot.mjs --village --out /tmp/village_apres_fix.png` :
  comparé pixel à pixel (Pillow) à une capture d'avant le correctif — diff non
  nul (mean 1,40/255, 6,6 % des pixels), mais deux captures **consécutives
  après** le correctif, code strictement identique, montrent un écart du même
  ordre (mean 0,99/255, 4,5 % des pixels) : bruit inhérent aux animations
  suivant l'horloge réelle (étoiles, planètes, ressources qui tickent), pas un
  effet du correctif. Confirmé aussi par simple lecture du code : au centre
  (rayon du héros nul), le plancher ne peut jamais se déclencher, donc la vue
  par défaut est mathématiquement inchangée, pas seulement supposée telle.
- `node tools/game-check/shot.mjs --arsenal --wide --out /tmp/arsenal_apres.png` :
  inspecté à l'œil, rendu correct (même raison : rayon du héros nul dans ce
  scénario).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Une limite du correctif à connaître, pas un échec : à
  l'alignement exact yaw=0 plein sud (et par symétrie, aux trois autres
  alignements cardinaux équivalents), le plancher ramène la caméra math
  exactement à la verticale du héros (le vecteur décalage est alors
  anti-parallèle au vecteur héros, donc leur somme reste sur le même axe) —
  la vue passe en plongée plutôt qu'en trois-quarts. Dès que le joueur tourne
  la boussole (n'importe quel `yaw` hors de cet axe précis, testé ci-dessus),
  la vue redevient normale. Un cas de repli plongeant occasionnel dans un
  angle précis, loin du centre, est une nette amélioration par rapport à une
  caméra plantée dans un bâtiment — pas retenté de le raffiner davantage
  (ça rejoindrait la piste « repère radial complet » déjà écartée le 08/09
  pour son risque sur les commandes).

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le cas de repli en vue plongeante aux alignements cardinaux exacts (yaw=0/
  90°/180°/270° avec le héros sur l'axe correspondant), loin du centre : pas
  gênant (le joueur tourne alors la vue normalement), mais si une séance
  future veut l'affiner, il faudrait probablement un mélange progressif entre
  le décalage plat et le plancher radial plutôt qu'un `if` net — pas fait ici
  pour rester sur un correctif simple à vérifier sans vrai appareil.
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-15 — Correctif tout prêt appliqué : la barre de vie restait affichée pendant l'animation de mort

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `HEAD` local
(`fe88c73`, le correctif du saut de niveaux du 12/09 — l'entrée du 14/09
n'avait rien changé au code du jeu, seulement au studio) et `origin/main`
pointaient déjà sur le même commit après `git fetch origin main`
(`git merge-base --is-ancestor` vrai immédiatement). Branche recréée depuis
`origin/main` (`git checkout -B claude/bold-brown-beupe7 origin/main`).
`pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
31 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Un agent de recherche dédié a relu tout `JOURNAL.md` (2026-08-15 au
2026-09-06, la partie que je n'avais pas encore en tête) pour lister ce qui
restait ouvert en dehors de ces trois cases. Un correctif tout prêt, jamais
appliqué, en ressort : la note de la toute première séance (09-08) sur
`Enemies.tsx` — « la barre de vie flottante reste affichée à 0 % pendant
l'écrasement (elle ne se cache que quand `hpPercent === 1`) [...] une séance
future pourrait la masquer explicitement dès `hp <= 0` ». Vérifié encore
valide par lecture directe du fichier actuel : la condition est toujours
`hpPercent < 1` (`Enemies.tsx` ligne 345), inchangée depuis.

**Traité.** `EnemyNode` calcule `hpPercent = enemy.hp / enemy.maxHp` et
n'affiche la plaque de vie (fond sombre + remplissage teinté) que si
`hpPercent < 1`. Un monstre à 0 pv reste dans `enemies` le temps de son
animation de mort (`isDead`/`deathSquash`, voir le commentaire de
`damageEnemy` dans `store.ts` — c'est volontaire depuis le 18/08, pour
laisser jouer l'écrasement avant `removeEnemy`), donc `hpPercent` vaut alors
exactement 0, qui vérifie toujours `hpPercent < 1` : la plaque de fond reste
affichée, vide, tout le temps de l'écrasement (~0,5 s), sur un cadavre qui
rétrécit. Pas gênant en pratique (déjà noté ainsi le 09-08 : une barre vide
sur un corps qui disparaît reste lisible), mais un correctif d'une ligne,
identifié depuis plus d'un mois.

**Fait**

- `Enemies.tsx` : condition changée en `hpPercent > 0 && hpPercent < 1`, plus
  le commentaire au-dessus expliquant pourquoi (`isDead` démonte le noeud
  après coup, pas avant).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (la barre de vie n'entre dans aucun calcul de combat).
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png` :
  identique pixel pour pixel à avant (aucun monstre blessé dans ce scénario).
- Script Playwright jetable (non gardé) : un monstre isolé injecté
  directement dans `enemies` (sans passer par `startWave`, qui déclenche la
  bannière « ATTAQUE » — voir plus bas) à mi-vie (50/100) affiche la plaque
  rouge à moitié pleine comme avant, aucune régression sur le cas normal.
  Mise à 0 pv directement (`setState`, pas `damageEnemy`, pour isoler le
  rendu du reste) : capture avant et après le correctif, dans les deux cas la
  plaque n'apparaît déjà plus sur la capture — voir ci-dessous pourquoi ça ne
  prouve rien dans un sens ou dans l'autre, et pourquoi je m'appuie sur la
  lecture de code plutôt que sur cette capture pour conclure.

**Essayé sans succès, à ne pas refaire**

- **Capturer visuellement la plaque vide pendant l'écrasement (avant le
  correctif), pour prouver le bug par l'image plutôt que par la lecture de
  code.** Plusieurs approches, toutes infructueuses pour la même raison
  de fond :
  - Forcer `waveActive: true` par `setState` direct (sans passer par
    `startWave`) déclenche la bannière « ATTAQUE VAGUE N » (`WaveIntro.tsx`,
    sur le front montant de `waveActive`) — mais celle-ci ne disparaît
    jamais dans cet environnement, même après 90 s d'attente réelle : son
    minuteur (1,9 s) se déclenche bien, mais l'animation de sortie
    d'`AnimatePresence` (framer-motion, pilotée par `requestAnimationFrame`)
    ne semble jamais aller à son terme sous ce rendu logiciel très lent — le
    texte reste dans le DOM (`document.body.innerText` le voit encore)
    largement après que l'opacité soit visuellement retombée à 0 sur les
    captures. Contournement qui marche : ne jamais toucher `waveActive` —
    `Enemies()` (le composant parent) affiche `store.enemies` sans condition
    sur `waveActive`, donc un monstre injecté directement s'affiche très
    bien sans déclencher la bannière.
  - Même en évitant la bannière, capturer la fenêtre exacte où `hp` vient de
    tomber à 0 mais où `isDead`/`removeEnemy` n'a pas encore démonté le
    noeud s'est révélé impossible à obtenir de façon fiable : `delta` dans
    `useFrame` suit le temps réel écoulé depuis la dernière image, et sous
    SwiftShader (quelques images par seconde, parfois beaucoup moins), une
    seule image peut représenter plusieurs centaines de millisecondes de
    temps simulé — largement plus que les ~0,5 s de l'écrasement
    (`deathSquash`/`deathScale`, `Enemies.tsx`). Résultat observé à répétition
    (avant et après le correctif) : le monstre passe de « affiché normalement
    » à « entièrement retiré du magasin » en une seule image rendue, sans
    qu'aucune capture n'attrape d'état intermédiaire — testé avec des
    captures en rafale (jusqu'à 8 d'affilée, sans délai) juste après avoir
    forcé `hp: 0`, toujours le même résultat. Ce n'est pas spécifique à ce
    correctif : c'est une limite de fond de ce harnais pour tout ce qui doit
    durer moins d'une seconde. **Ne pas retenter empiriquement une capture
    d'un état transitoire aussi court dans cet environnement — s'appuyer sur
    la lecture de code, comme la note du 09-08 l'avait déjà fait à l'origine
    sans capture.**

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Camera coincée au sud (Dunes Dorées), signalée depuis le 08/09 : toujours
  pas traitée, même raison qu'à chaque séance précédente (correctif risqué
  sans pouvoir tester les commandes sur un vrai appareil).
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.
- Digest complet du reste de `JOURNAL.md` (15/08 au 06/09) produit par
  l'agent de recherche de cette séance : au-delà du correctif retenu
  ci-dessus, rien d'autre n'y ressort comme piste neuve non déjà refermée —
  seuls des points cosmétiques mineurs déjà connus et explicitement
  optionnels (libellé « Retry » du bouton de vague, bannière de
  confirmation du déplacement de bâtiment identique à celle de la pose,
  chevauchement possible du label 3D « Construire » avec le panneau) restent
  non traités, sans qu'aucune séance ne les ait jamais jugés prioritaires
  face aux trois cases bloquées.

## 2026-09-14 — Correctif tout prêt appliqué : `GAME_VIEW_HEIGHT` du character-studio

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `git fetch
origin main` puis `git merge-base --is-ancestor HEAD origin/main` répondaient
vrai immédiatement — `HEAD` local (`254a397`, le correctif des dégâts de tour
du 13/09) était déjà fusionné dans `main`. Branche recréée depuis
`origin/main` (`git checkout -B claude/bold-brown-x4xpgl origin/main`).
`pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
30 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien
de cassé à l'œil nu.

**Traité : le correctif laissé tout prêt par l'entrée du 13/09.** Cette
entrée notait, sans le traiter (une seule tâche par séance, priorité donnée
ce jour-là au bug affectant directement le joueur), une incohérence dans
`character-studio/src/studio/three/constants.ts` : le commentaire
au-dessus de `GAME_VIEW_HEIGHT` donnait le décalage caméra du jeu comme
`héros + (0, 14, 10)`, alors que `scene/Camera.tsx` place la caméra à
`heroPos + (sin(yaw)×13, ground + 13,5, cos(yaw)×13)` — soit `(0, 13,5, 13)`
à yaw nul — depuis toujours (avant même l'introduction du fichier de
constantes, seule ligne de son historique git). Confirmé par lecture directe
de `Camera.tsx` (lignes 34-42) : le commentaire du jeu lui-même dit « le
cadrage d'origine » pour `(0, +13,5, +13)`. La valeur recalculée
(`python3` : `2 × √(13,5² + 13²) × tan(37,5°) ≈ 28,76`) diffère de l'ancienne
(26,4) de 9 %.

`GAME_VIEW_HEIGHT` n'alimente qu'une fonctionnalité du studio (`Editor.tsx`,
`frameLikeGame`, bouton « taille jeu ») : elle recule la caméra d'édition à
la distance où le personnage occupe la même part d'écran qu'en jeu, pour
juger sa taille apparente réelle. Jamais vue du joueur — pas urgent, mais
fausse depuis l'origine du fichier.

**Fait**

- `character-studio/src/studio/three/constants.ts` : commentaire corrigé
  (`(0, 13,5, 13)` au lieu de `(0, 14, 10)`, distance `≈ 18,74` au lieu de
  `17,2`) et `GAME_VIEW_HEIGHT` passé de `26.4` à `28.76`. Le commentaire
  sur la part d'écran occupée par un personnage d'1,5 unité mis à jour de
  « ~6 % » à « ~5 % » (`1,5 / 28,76 ≈ 5,2 %`).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (cette constante n'entre dans aucun calcul de vague).
- Studio lancé (`pnpm run dev`, port 5173) et piloté par un script
  Playwright jetable (chromium pris directement dans `/opt/pw-browsers/`,
  la résolution du module `playwright` par défaut échouait dans ce
  répertoire) : bibliothèque ouverte (kit auto-chargé, `localStorage` vide),
  fiche du Héros ouverte, capture avant clic sur « taille jeu » (personnage
  cadré de près, cadrage par défaut de l'éditeur), puis après clic — la
  caméra recule et le personnage devient une petite silhouette au centre
  d'un sol vert, cohérent avec le village vu de loin en jeu (`shot.mjs
  --village`, où le héros n'occupe qu'une fraction du village). Pas de
  régression : le bouton fonctionne toujours, juste avec la bonne distance.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique pixel pour pixel à avant (le studio et le jeu sont deux projets
  distincts, cette constante du studio n'entre dans aucun calcul du jeu).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5, avant et après le correctif — `selftest` ne couvre pas le rendu de
  l'éditeur (voir `AGENTS.md` : il rejoue les invariants du format
  d'échange, pas le rendu 3D), cohérent avec le fait qu'aucun personnage n'a
  changé de forme.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Piste déjà entièrement diagnostiquée par l'entrée du
  13/09 (calcul vérifié par `python3`, décalage caméra confirmé par lecture
  de `Camera.tsx`) : cette séance a appliqué le correctif préparé sans
  détour, pas de nouvelle recherche large nécessaire.
- Note pratique pour une future séance : dans ce dépôt, `import 'playwright'`
  échoue selon le répertoire de travail (résolution de module Node) — passer
  par le chemin absolu `/opt/node22/lib/node_modules/playwright/index.mjs`,
  et fournir explicitement `executablePath: '/opt/pw-browsers/chromium'`
  avec `args: ['--no-sandbox']` à `chromium.launch()`. `waitUntil:
  'networkidle'` sur `page.goto` d'un serveur Vite ne se résout jamais (le
  websocket HMR reste ouvert) : utiliser `waitUntil: 'load'` à la place.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Camera coincée au sud (Dunes Dorées), signalée depuis le 08/09 : toujours
  pas traitée, même raison qu'à chaque séance précédente (correctif risqué
  sans pouvoir tester les commandes sur un vrai appareil).
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-13 — La fiche d'une tour mentait sur ses dégâts une fois un secteur de bonus annexé

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `git fetch
origin main` puis `git merge-base --is-ancestor HEAD origin/main` répondaient
vrai immédiatement — `HEAD` local (`fe88c73`, le correctif du saut de niveaux
du 12/09) était déjà fusionné dans `main`. Branche recréée depuis
`origin/main` (`git checkout -B claude/bold-brown-xuw7ib origin/main`).
`pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
29 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), capture `--village` et
`--arsenal --wide` — rien de cassé à l'œil nu (l'enseigne du Bar, l'Antenne
et le Marché zoomés, tous corrects).

**Recherche.** Faute de piste visuelle nouvelle, recherche large déléguée à
un agent d'exploration en tâche de fond (`store.ts`, `world.ts`,
`gamedata.ts`, `HUD.tsx`, `ComboMeter.tsx`/`hudTiers.ts`, `Hunters.tsx`,
`Camera.tsx`, `effects.ts`, `BuildingPopup.tsx`, etc. — tout ce qui n'avait
pas déjà été relu dans une séance précédente), pendant que je vérifiais moi
même le studio de personnages (`selftest` 5/5, `audit` : toujours les six
mêmes notes de palette déjà confirmées voulues, rien de neuf) et une
incohérence que j'avais repérée en passant dans
`character-studio/src/studio/three/constants.ts` (`GAME_VIEW_HEIGHT` dérivé
d'un décalage caméra `(0, 14, 10)` alors que `scene/Camera.tsx` utilise
`(0, 13.5, 13)` depuis toujours — jamais corrigé depuis l'introduction du
fichier). Cette dernière piste n'a pas été traitée : une seule tâche par
séance, et le résultat de l'agent (ci-dessous) touchait directement à ce que
voit le joueur en jeu, pas seulement un outil du studio — priorité donnée à
celui-là. Laissée notée en fin d'entrée pour une séance future.

L'agent a confirmé un vrai défaut dans `BuildingPopup.tsx` (`TurretSheet`) :
le panneau d'une tour affiche `stats.dps` — la valeur brute de
`gamedata.ts` — alors que la boucle de combat (`scene/Buildings.tsx`,
fonction `towerDps`, appelée aux quatre points de dégâts : laser, mortier,
cryo, tesla) multiplie ce même `dps` par
`zoneEffects(unlockedZones).towerDamage`, qui vaut `1,2` une fois le
secteur « Plaines de Cendre » annexé (`zones.ts` : `+20 % de dégâts`,
accessible dès le niveau de commandant 3, donc tôt en partie). Le
commentaire juste au-dessus de `TurretSheet` affirme pourtant explicitement
« les memes donnees que celles que lit la boucle de combat — impossible
qu'elles mentent » : faux dès que Cendres est annexé. Une tourelle laser de
niveau 5 (`dps: 160` dans `gamedata.ts`) affichait toujours « 160/sec »
alors qu'elle infligeait réellement 192/sec en combat.

**Fait**

- `BuildingPopup.tsx` : `TurretSheet` lit désormais
  `zoneEffects(unlockedZones).towerDamage` (import de `zones.ts`) et
  multiplie `stats.dps`/`next.dps` par ce facteur avant affichage
  (`Math.round`, comme les autres valeurs arrondies du panneau), exactement
  ce que fait `towerDps` dans `scene/Buildings.tsx`. Portée, splash,
  ralentissement, nombre de cibles et « atteint les volants » n'entrent
  dans aucun bonus de secteur actuel, laissés inchangés.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (la fiche d'une tour n'entre dans aucun calcul de vague).
- Script Playwright jetable (non gardé) : sauvegarde avec une tourelle laser
  au niveau 5 (5/5, `dps` de base 160), panneau ouvert
  (`selectBuilding('tourelle')`). Avant annexion de Cendres : « 160/sec ».
  Après `unlockedZones: { cendres: true }` injecté dans le magasin : «
  192/sec » — capture d'écran à l'appui, mise en page inchangée (aucun
  débordement, même les autres lignes du panneau intactes).
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png` :
  identique pixel pour pixel à avant (le panneau d'une tour n'est pas ouvert
  dans ce scénario, aucune raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort sur le fond. Recherche large (agent de fond) : hunters,
  antenne, marché, noyau, tesla/cryo altitude, combo, objectifs, WaveOutcome
  — tous relus et corrects, rien de neuf en dehors du défaut retenu. Ne pas
  reparcourir ces zones sans piste neuve.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- **Nouveau, pas dans le backlog** : `character-studio/src/studio/three/constants.ts`,
  `GAME_VIEW_HEIGHT` (26,4) est calculé à partir d'un décalage caméra
  `(0, 14, 10)` documenté en commentaire — mais `scene/Camera.tsx` place la
  caméra à `(0, 13.5, 13)` depuis toujours (avant même l'introduction de ce
  fichier de constantes, seule ligne de son historique git). La valeur
  correcte serait `2 × √(13,5² + 13²) × tan(37,5°) ≈ 28,76`, pas 26,4 —
  vérifié par calcul (`python3`), pas seulement supposé. Cette constante
  n'alimente qu'une fonctionnalité du studio (`Editor.tsx`,
  `frameLikeGame` : le bouton qui recadre la caméra d'édition « comme en
  jeu » pour juger un personnage à la bonne taille apparente) — jamais vue
  du joueur, donc pas urgent, mais fausse depuis l'origine du fichier et
  jamais corrigée. Non traité cette séance (une seule tâche, et le défaut
  du panneau de tour touchait directement le joueur) ; correctif tout prêt
  pour une séance future : remplacer `(0, 14, 10)` par `(0, 13.5, 13)` dans
  le commentaire et `26.4` par `28.76` (ou une valeur recalculée) dans la
  constante.
- Camera coincée au sud (Dunes Dorées), signalée depuis le 08/09 : toujours
  pas traitée, même raison qu'à chaque séance précédente (correctif risqué
  sans pouvoir tester les commandes sur un vrai appareil).
- Villageois 7 (palette terne) : toujours confirmé pas un bug, pas une
  priorité.

## 2026-09-12 — Un saut de plusieurs niveaux d'XP perdait les déblocages d'interface intermédiaires

**Ce qui a été trouvé en démarrant.** Piège habituel évité de justesse par une
fausse alerte : `git fetch origin main` en tout début de séance a d'abord
semblé montrer `origin/main` bloqué cinq jours en arrière (au commit du
04/09, « fiche de la Ferme »), ce qui aurait signifié cinq séances jamais
fusionnées malgré des runs `auto-merge.yml` tous marqués succès. Vérifié
directement contre l'API GitHub (`list_commits` sur `main`) avant de
conclure à un vrai problème : la tip réelle de `main` était bien `83e1bee`
(le correctif de l'Écumeur du 11/09), identique à `HEAD` local. Le premier
`git fetch` avait juste été lancé en parallèle d'autres commandes et a
ramené un `origin/main` local perimé — un second `git fetch origin main -v`
isolé a corrigé le ref local immédiatement. Rien à signaler ni à corriger
dans le workflow ; juste une precaution utile a noter : ne pas faire
confiance a un `git fetch` execute en parallele d'autres commandes shell
pour juger si `main` a bien recu une fusion, revérifier isolément ou via
l'API si le résultat semble anormal. Branche recréée depuis `origin/main`
(`git checkout -B claude/bold-brown-y9slwr origin/main`). `pnpm install`
(`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
28 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), capture `--village` — rien
de cassé à l'œil nu.

**Recherche.** Piste laissée ouverte le 11/09 : le compteur d'enchaînement
(`ComboMeter.tsx`, débloqué au niveau 6) n'avait jamais été vu à l'écran.
Vérifié avec un script Playwright jetable : magasin forcé à `playerLevel: 6`,
vague lancée, trois monstres tués simultanément par écriture directe de leur
pv à 0 (`window.__villageStore.setState`). Le compteur **s'affiche bien**
(« ×5 ENCHAÎNEMENT » capturé à l'écran, cadre `max-w` respecté) — piste
refermée, ce n'est pas un bug, juste jamais observé faute d'avoir forcé la
situation.

En lisant le code du compteur pour cette vérification (`ComboMeter.tsx`,
`hudTiers.ts`, `store.ts`), repéré un vrai défaut dans la carte de montée de
niveau : `hudUnlockedAt(level)` (dans l'ancienne version de `hudTiers.ts`)
ne cherchait un déblocage que sur le niveau **final** atteint après la
boucle `while` d'`addXp`. Le commentaire de cette boucle dit lui-même
qu'« un gros gain peut franchir deux paliers d'un coup, surtout aux premiers
niveaux où le seuil est bas » — exactement le cas des trois seuils du HUD
(3, 4, 6), tous à des niveaux bas et rapprochés. Un joueur passant du niveau
2 au niveau 4 en un seul gain (une grosse récompense de vague, par exemple)
ne voyait jamais l'annonce « Les chiffres de dégâts » (seuil 3) : la
fonctionnalité s'activait bien en silence (`hudHas` compare `>=`, pas `==`),
mais l'annonce dans la carte de montée de niveau — la seule notification
prévue, voir le commentaire d'en-tête de `hudTiers.ts` — sautait purement et
simplement l'un des deux déblocages.

**Fait**

- `hudTiers.ts` : `hudUnlockedAt(level)` remplacé par
  `hudUnlockedBetween(fromLevel, toLevel)`, qui renvoie la liste (triée) de
  tous les affichages dont le seuil tombe dans l'intervalle franchi, pas
  seulement au niveau d'arrivée.
- `store.ts` : `addXp` retient le niveau de départ (`startLevel`) avant la
  boucle et le passe à `hudUnlockedBetween` ; `LevelUp.unlocked` devient un
  tableau (`HudFeature[]`) au lieu d'un seul champ dérivé après coup.
- `ui/LevelUp.tsx` : le bloc « Affichage débloqué » de la carte plein écran
  liste désormais chaque élément débloqué (une ligne par affichage) au lieu
  d'en montrer un seul. Le bandeau compact affiché pendant une vague ne
  montrait déjà aucun déblocage avant ce correctif — inchangé, hors de
  portée de ce bug précis.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (la carte de montée de niveau n'entre dans aucun calcul de
  vague).
- Script Playwright jetable : magasin forcé au niveau 2 puis `addXp` d'un
  million (saut direct jusqu'au niveau 32, franchissant les trois seuils 3,
  4 et 6 d'un coup) — la carte affiche bien les trois lignes « Les chiffres
  de dégâts », « Les flèches de menace » et « Le compteur d'enchaînement »
  ensemble, sans débordement du cadre. Deuxième script : saut d'un seul
  niveau pile sur un seuil (2 → 3) — une seule ligne affichée, pas de
  régression sur le cas courant.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à la capture d'avant (aucune carte de montée de niveau ouverte
  dans ce scénario, ce correctif ne touche pas le rendu du village).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Le compteur d'enchaînement lui-même : vérifié correct à l'écran (voir
  ci-dessus), ce n'était pas la piste — inutile de le reparcourir sans
  nouvelle raison d'en douter.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Toujours pas dans `BACKLOG.md`, signalé le 08/09 : la caméra peut se
  retrouver coincée dans le village de départ quand le héros s'éloigne au
  sud sans tourner la boussole (pire dans Dunes Dorées). Pas retouché cette
  séance, même raison que le 08/09 au 11/09 : correctif risqué sans pouvoir
  tester les commandes sur un vrai appareil.
- Villageois 7 (palette terne, `primary`≈`secondary`) : toujours confirmé
  pas un bug fonctionnel (voir le 10/09), pas une priorité.
- Nouvelle précaution pour la prochaine séance : si le `git fetch` de départ
  semble montrer `origin/main` en retard par rapport à `HEAD` local, ne pas
  conclure trop vite à des séances jamais fusionnées — revérifier avec un
  `git fetch` isolé ou l'API GitHub avant d'agir, ce fetch-ci s'était avéré
  périmé plutôt que réel.

## 2026-09-11 — Rien à récupérer, et le conseil de l'Écumeur restait imprécis après sa propre correction du 03/09

## 2026-09-11 — Rien à récupérer, et le conseil de l'Écumeur restait imprécis après sa propre correction du 03/09

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `HEAD` local
(`7ce9be3`, le retrait du code mort du panneau Construire du 09-10) et
`origin/main` pointaient déjà sur le même commit après `git fetch origin
main` (`git merge-base --is-ancestor 7ce9be3 origin/main` vrai immédiatement).
Branche recréée depuis `origin/main` (`git checkout -B claude/bold-brown-8gbpa2
origin/main`). `pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
27 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), `node
tools/game-check/smoke.mjs` (5/5), capture `--village` — rien de cassé à
l'œil nu.

**Recherche.** Relecture de `gamedata.ts` (bâtiments, bonus de Marché et
d'Antenne, formule de butin combinant Marché et zones) et de `zones.ts`
(bornes angulaires des quatre secteurs) contre leur texte affiché et leurs
constantes : tout concordait (le bonus du Marché par niveau, `+1,1
portée/+12 dégâts` par niveau d'Antenne, les bornes de secteur qui
s'emboîtent exactement sans trou ni chevauchement). Écrans jamais capturés
avant explorés en combat (niveau de commandant 10, vague 9, flèches de
menace et chiffres de dégâts visibles ensemble) : rendu correct, les
distances affichées par les flèches de menace correspondent à la distance
réelle au cristal.

En relisant les sept `tip` d'`enemies.ts` (déjà tous vérifiés corrects le
09-08), un doute sur le seul déjà retouché : celui de l'Écumeur, corrigé le
03/09 de « les tourelles au sol ne le touchent pas » (faux, 0 sur 4) vers
« la plupart des tours au sol ne l'atteignent pas » (voulu vrai, 2 sur 4).
Mais 2 sur 4, c'est exactement la moitié, pas une majorité — « la plupart »
reste un abus de langage, moins grave que l'original mais toujours imprécis.

**Fait**

- `enemies.ts`, profil `ecumeur` : `tip` remplacé par « Vole : la moitié des
  tours au sol ne l'atteignent pas. », exact (laser et mortier ont
  `hitsAir: false`, cryo et tesla `hitsAir: true` dans `gamedata.ts`, aux
  quatre niveaux de chacun).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le champ `tip` n'entre dans aucun calcul de combat).
- Script Playwright jetable rejouant la bannière radar de la vague 5
  (`waveNumber: 4, waveActive: false`) : « Nouveau : Écumeur — Vole : la
  moitié des tours au sol ne l'atteignent pas. », sans débordement dans le
  cadre `max-w-[68vw]` de la bannière.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à avant (l'Écumeur n'apparaît pas dans ce scénario, aucune raison
  que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Bonus de Marché/Antenne, bornes de zones, flèches de
  menace en combat (niveau 10, vague 9) : tous relus et corrects cette fois,
  inutile de les reparcourir sans piste neuve.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Toujours pas dans `BACKLOG.md`, signalé le 08/09 : la caméra peut se
  retrouver coincée dans le village de départ quand le héros s'éloigne au
  sud sans tourner la boussole (pire dans Dunes Dorées). Pas retouché cette
  séance, même raison que le 08/09 au 10/09 : correctif risqué sans pouvoir
  tester les commandes sur un vrai appareil.
- Le compteur d'enchaînement (`ComboMeter.tsx`, débloqué au niveau 6) n'est
  toujours pas apparu sur une capture — pas un bug identifié, juste pas
  encore vérifié à l'œil : il faut plusieurs coups rapprochés en combat pour
  qu'il s'affiche, jamais obtenu sur les quelques secondes de rendu logiciel
  capturées jusqu'ici. Piste à essayer si une future séance manque encore de
  bug réel.

## 2026-09-10 — Cinq commits de la veille récupérés, et retrait du code mort « Complet » du panneau Construire

**Ce qui a été trouvé en démarrant.** Même piège que d'habitude, en pire :
`HEAD` local portait **cinq** commits jamais poussés (05/09 blurb de la Hutte,
06/09 carte du Noyau, 07/09 déblayage de géode, 08/09 conseil du Bombeur,
09/09 commentaire du Tesla), tous déjà documentés faits et vérifiés dans
`BACKLOG.md`/`JOURNAL.md` mais absents d'`origin` — `git fetch origin
claude/bold-brown-s2n5cw` répondait « couldn't find remote ref ».
`origin/main` était resté bloqué sur le commit du 04/09 (fiche de la Ferme)
pendant cinq séances. Poussé en tout premier (`git push -u origin
claude/bold-brown-s2n5cw`), puis vérifié avec `git merge-base --is-ancestor
6481f53 origin/main` en boucle jusqu'à réponse vraie (quelques secondes) :
les cinq commits sont bien passés dans `main` avant de commencer le travail
du jour. Rebranché ensuite sur `origin/main` (`git checkout -B
claude/bold-brown-s2n5cw origin/main`), comme prévu par la consigne pour ce
cas. `pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
26 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), captures `--village`,
`--arsenal`, `--wave 12` — rien de cassé à l'œil nu.

**Deux pistes explorées sans rien trouver de neuf.**

- Les six notes de palette « skin = primary invisible » du `studio audit`
  (laissées ouvertes le 09-09 comme piste à vérifier à l'œil) : chargées
  dans l'éditeur du studio (`localStorage` rempli directement avec les six
  `CharacterDef` du kit, script Playwright jetable — le studio n'a pas de
  bibliothèque par défaut, tout vient de `localStorage`). Les cinq monstres
  (grognard, fileur, écumeur, bombeur, chaman) rendent bien comme des
  créatures d'une seule matière, sans peau nue distincte — cohérent avec
  l'hypothèse déjà posée le 09-09, pas un bug. Le septième cas, Villageois 7
  (`primary`/`secondary` quasi identiques, rôle « secondary » invisible),
  rend un personnage un peu terne (capuche et corps du même brun) mais reste
  lisible et cohérent avec les autres villageois — une question de variété
  de palette, pas un défaut fonctionnel ; laissé tel quel.
- Vague 18 jamais capturée auparavant (la plus tardive à ce jour était la
  vague 12) : `--wave 18 --village --wide`, 37 monstres annoncés. Rendu
  correct, rien de cassé visuellement malgré le nombre d'ennemis à l'écran.

**Fait, faute de mieux : le code mort « Complet » de `BuildSheet.tsx`,
signalé depuis le 09-09.** Vérifié par lecture de code plutôt que supposé :
`nextFreeInstance` (`gamedata.ts`) ne renvoie `null` que si **tous** les
exemplaires d'un bâtiment sont déjà posés — ce qui implique
`placedIds.length === maxInstances`. Comme `maxInstances` vaut toujours ≥ 1
pour les dix bâtiments du jeu (vérifié un par un dans `gamedata.ts`), la
condition `!free && placedIds.length === 0` ne peut jamais être vraie
simultanément : le bloc affichant « Complet » était inatteignable depuis son
introduction. De toute façon, quand un bâtiment est complet, l'un des deux
autres blocs (bouton « Améliorer » pour un seul exemplaire, rangée de puces
pour plusieurs) prend déjà le relais — « Complet » n'avait donc aucune place
utile même en théorie. Bloc retiré.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le panneau Construire n'entre dans aucun calcul de vague).
- `node tools/game-check/smoke.mjs` : 5/5, dont le parcours « tous les
  panneaux » qui ouvre justement l'onglet Défense.
- Script Playwright jetable : panneau Construire ouvert sur un village avec
  une tourelle laser posée sur trois possibles (`1/3`), capture d'écran — le
  bouton « Placer » (exemplaire libre) et le bouton « Améliorer » (exemplaire
  posé) s'affichent côte à côte comme avant, aucune trace de « Complet »
  nulle part, mise en page inchangée pour les autres bâtiments (mortier,
  cryo, tesla à 0 posé n'affichent que « Placer »).
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png` :
  identique à avant (le panneau Construire n'est pas ouvert dans ce
  scénario, aucune raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté à tort. Les deux pistes explorées (palette « skin = primary »,
  vague 18) ont toutes deux été vérifiées correctes par capture d'écran,
  pas seulement supposées telles — inutile de les reparcourir sans piste
  neuve.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Toujours pas dans `BACKLOG.md`, signalé le 08/09 : la caméra peut se
  retrouver coincée dans le village de départ quand le héros s'éloigne au
  sud sans tourner la boussole (pire dans Dunes Dorées). Pas retouché cette
  séance, même raison que le 08/09 : correctif risqué sans pouvoir tester
  les commandes sur un vrai appareil.
- Le piège du push oublié s'est aggravé cette fois (cinq séances
  accumulées au lieu d'une ou deux) : le contrôle `merge-base
  --is-ancestor` en tout début de séance reste la parade qui marche à
  chaque fois qu'elle est appliquée — à ne jamais sauter, et peut-être à
  vérifier plus souvent que « juste en début de séance » si ce décalage
  continue de grossir.
- Villageois 7 (palette terne, `primary`≈`secondary`) : confirmé pas un
  bug fonctionnel, juste une variante moins contrastée que ses voisins —
  pas une priorité, mais une piste de retouche cosmétique si une séance
  future manque encore de bug réel.

## 2026-09-09 — Recherche large sans nouveau bug trouvé ; correctif du commentaire du Tesla, signalé depuis le 31/08

**Ce qui a été trouvé en démarrant.** Pas de piège cette fois : `HEAD` local
(`7c01b6c`, le correctif du Bombeur du 08/09) et `origin/main` pointaient déjà
sur le même commit après `git fetch origin main` — le travail de la veille
était déjà fusionné. Branche recréée depuis `origin/main` (`git checkout -B
claude/bold-brown-to9y9w origin/main`). `pnpm install` (`node_modules`
absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
25 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), `node
tools/game-check/smoke.mjs` (5/5), captures `--village`, `--arsenal`,
`--wave 9`, `--wave 12` — rien de cassé à l'œil nu.

**Recherche large, plus poussée que d'habitude, sans rien trouver de neuf.**
Faute de piste visuelle sur les captures habituelles, exploration
systématique de tout ce que `shot.mjs`/`smoke.mjs` ne montrent jamais en
image (seulement en absence d'erreur console) :

- Panneau Empire et fiche de secteur (`ZonePopup.tsx`/`EmpirePanel`) :
  capturés à l'écran pour la première fois (scripts Playwright jetables,
  non gardés) — rendu correct, texte cohérent avec `zones.ts` (« un quart de
  la couronne » vérifié exact : quatre zones de 90° chacune, coûts et
  bonus affichés conformes aux données).
- Fiche du commandant (`HeroPanel.tsx`) : capturée à l'écran pour la
  première fois — rendu correct. Le titre « Commandant » du panneau et le
  titre de rang « Commandant » (niveaux 12-15, `progress.ts`) coïncident à
  l'écran par hasard à ces niveaux ; pas un bug, juste une coïncidence de
  vocabulaire, laissée telle quelle.
- Bâtiment posé à l'intérieur d'une zone annexée (jamais couvert par aucun
  script existant) : script jetable plaçant une deuxième tourelle en
  secteur Cendres et déplaçant le héros à proximité, capture d'écran.
  Rendu correct — `BuildingWrapper` recalcule toujours la position via
  `surfacePos(pos[0], pos[2])`, donc le `y` stocké (toujours 0, voir
  `HUD.tsx` ligne `placeBuilding(placingBuilding, [pendingPlacement.x, 0,
  pendingPlacement.z])`) n'a aucune importance — pas de bug de hauteur
  malgré la courbure de la sphère à ce rayon.
- `WaveOutcome.tsx` (bandeau de victoire/défaite) : contrairement au bug du
  09-07 sur `DecorPopup.tsx`, celui-ci utilise déjà une liste qui affiche
  toutes les ressources gagnées/perdues, pas seulement les boulons — rien à
  corriger, le bug du 09-07 était isolé au déblayage de décor.
- `BuildingPopup.tsx` (`TurretSheet`) : les statistiques affichées
  (dégâts, portée, ralentissement, cibles, « Atteint les volants ») sont
  lues en direct sur les mêmes données que la boucle de combat — aucune
  affirmation figée à vérifier, ce panneau ne peut pas mentir par
  construction.
- `BuildSheet.tsx` : le texte « Complet » (bâtiment dont tous les
  exemplaires sont posés) est en fait du code mort — la condition
  `!free && placedIds.length === 0` ne peut jamais être vraie puisque
  `maxInstances` est toujours ≥ 1 pour tous les bâtiments. Jamais affiché
  au joueur, donc pas un bug visible ; pas touché cette séance, à nettoyer
  si une séance future retouche ce fichier.
- `Tutorial.tsx` (treize cartes) : relu contre la mécanique réelle,
  notamment « Plus de la moitié passe = cristal détruit » — vérifié par le
  calcul (`coreBreachDamage` : le noyau meurt à `floor(enemyCount/2) + 1`
  brèches, toujours strictement plus de la moitié, quel que soit
  `enemyCount`) : exact.
- `WaveRadar.tsx` (composition annoncée) : la formule `count = 1 + next *
  2` utilisée pour l'aperçu est exactement celle de `startWave` dans
  `store.ts` — l'annonce ne peut pas diverger du résultat réel.
- `heroPowers.ts` (Onde de choc, Surcharge) : recharge, répulsion et durée
  vérifiées par lecture de code — correctes, y compris la répulsion à
  amplitude constante (`SHOCK_PUSH`) quelle que soit la distance à
  l'intérieur du rayon, qui aurait pu sembler suspecte au premier regard
  (`dx * (SHOCK_PUSH / dist)` est algébriquement `unitX * SHOCK_PUSH`).
- Bibliothèque de personnages : `studio audit` sur le kit du jeu (22
  personnages) donne 0 avertissement et 6 notes de palette — quatre
  monstres (grognard, fileur, écumeur, bombeur) ont une couleur de peau
  identique à leur couleur primaire, donc un rôle « skin » invisible.
  Vraisemblablement voulu (créatures à corps d'une seule matière, pas de
  peau nue distincte) plutôt qu'un oubli, mais pas vérifié à l'œil sur le
  rig — à confirmer visuellement si une séance future manque encore de
  piste.

**Fait, faute de mieux : le commentaire du Tesla, signalé depuis le 31/08.**
`gamedata.ts`, au-dessus de la définition de `tourelle` : le commentaire
affirmait « le tesla est le seul, avec le heros, a atteindre les monstres
volants ». Faux depuis l'ajout du Cryo-diffuseur avec `hitsAir: true` (voir
le correctif du 02/09 sur l'arc du Tesla, qui avait déjà établi ce fait) —
signalé comme non urgent (jamais montré au joueur) dans le journal de
chaque séance du 31/08 au 09-08 sans jamais être corrigé, faute d'un
bâtiment de la section à retoucher. Cette séance a relu ce fichier en
détail sans rien y changer d'autre ; corrigé à cette occasion plutôt que
laissé une neuvième fois.

**Fait**

- `gamedata.ts`, commentaire au-dessus de `tourelle` : remplacé par « le
  cryo et le tesla sont, avec le heros, les seuls a atteindre les monstres
  volants (laser et mortier ne les touchent pas). Voir `hitsAir` plus
  bas. » — vérifié contre les quatre tours : `hitsAir: false` pour laser et
  mortier, `hitsAir: true` pour cryo et tesla à tous les niveaux.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (un commentaire n'entre dans aucun calcul).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique pixel pour pixel à avant (aucune raison qu'un commentaire change
  le rendu).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Aucune piste de bug réel écartée à tort : toutes les zones explorées
  cette séance (listées ci-dessus) ont été vérifiées correctes par lecture
  de code et/ou capture d'écran, pas seulement supposées telles. Ne pas
  reparcourir à l'identique sans raison neuve : Empire/secteur, fiche du
  commandant, bâtiment en zone annexée, `WaveOutcome`, `TurretSheet`,
  tutoriel, radar de vague, pouvoirs du héros — tous relus et corrects
  cette fois.
- Le texte mort « Complet » de `BuildSheet.tsx` (voir ci-dessus) a été
  identifié comme inatteignable mais volontairement pas retiré : il
  n'apparaît jamais au joueur, un nettoyage pur sans bug à corriger ne
  justifiait pas de sortir du fil de la séance.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Toujours pas dans `BACKLOG.md`, signalé le 09-08 : la caméra peut se
  retrouver coincée dans le village de départ quand le héros s'éloigne au
  sud sans tourner la boussole (pire dans Dunes Dorées). Pas retouché cette
  séance, même raison que le 09-08 : correctif risqué sans pouvoir tester
  les commandes sur un vrai appareil. Si Allonzo veut que ce soit traité,
  ça vaut une entrée dédiée.
- Le texte mort « Complet » de `BuildSheet.tsx` : à retirer si une séance
  future retouche ce fichier, aucune urgence puisqu'invisible.
- Les six notes de palette « skin = primary » du `studio audit` (voir
  ci-dessus) : probablement voulu, pas vérifié à l'œil — piste à essayer si
  une future séance manque encore de bug visuel.
- Recherche de bug visuel/de contenu maintenant très large (voir la liste
  ci-dessus) sans rien trouver de neuf en dehors du commentaire corrigé :
  si une séance future se retrouve dans la même situation avec les trois
  cases toujours bloquées, il faudra sans doute élargir encore — zones
  angulaires proches des limites (0°, 90°, 180°, 270°), ou rejouer une
  partie complète jusqu'à une vague très tardive (15+) jamais capturée.

## 2026-09-08 — Un triple push oublié récupéré, le conseil du Bombeur exagérait ses dégâts, et un vrai bug de caméra trouvé dans les zones annexées (non traité)

**Ce qui a été trouvé en démarrant.** Piège habituel, en pire cette fois :
`HEAD` local portait trois commits jamais poussés (05/09 « blurb de la Hutte »,
06/09 « carte du Noyau », 07/09 « déblayage de géode »), tous déjà documentés
faits et vérifiés dans `BACKLOG.md`/`JOURNAL.md` mais absents d'`origin` —
`git fetch origin claude/bold-brown-0rjjh3` répondait même « couldn't find
remote ref ». Poussé en tout premier (`git push -u origin
claude/bold-brown-0rjjh3`), puis vérifié avec `git merge-base --is-ancestor
e701ae9 origin/main` en boucle jusqu'à réponse vraie (une dizaine de
secondes) : les trois commits sont bien passés dans `main` avant de commencer
le travail du jour. Rebranché ensuite sur `origin/main`, comme prévu par la
consigne. `pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
24 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), captures `--village`,
`--arsenal`, `--wave 9` — rien de cassé à l'œil nu.

**Une piste sérieuse explorée puis mise de côté : la caméra dans les zones
annexées.** En rejouant la suggestion laissée ouverte le 06/09 et le 07/09
(revoir l'onglet Empire, les secteurs annexés, tout ce que `shot.mjs` ne
couvre jamais puisqu'aucun de ses scénarios ne construit dans une zone), un
script Playwright jetable a téléporté le héros dans chacun des quatre
secteurs (`window.__villageStore.setState({ heroPos: [...] })`, avec
`unlockedZones` forcé à `true` pour les quatre). Trois zones (Cendres,
Givre, Spores) se sont bien affichées, décor du bon biome inclus. La
quatrième — **Dunes Dorées, au sud (angle 270°, z négatif)** — a toujours
montré la vue par défaut du village, jamais le héros ni le sable doré,
quelle que soit l'attente (testé jusqu'à 9 s, très au-delà des 30 s de
`SETTLE_MS` habituels).

Diagnostiqué par lecture de `Camera.tsx` puis confirmé en exposant
temporairement `window.__cameraDebug` (retiré avant le commit, jamais gardé
dans le dépôt) : la caméra calcule sa cible comme `heroPos + rotation(yaw) ×
(0, 13.5, 13)` — un décalage **fixe en Z du monde**, tourné seulement par la
boussole manuelle (`cameraControl.yaw`), jamais par la position du héros
lui-même. À yaw 0 (par défaut), `target.z = heroPos.z + 13` : pour un héros
au sud (z négatif), plus il s'éloigne, plus `target.z` se rapproche de zéro
puis le dépasse — au lieu de suivre le héros vers l'extérieur comme pour les
trois autres directions (où `heroPos + 13` s'éloigne d'autant plus de
l'origine que le héros s'éloigne). Concrètement, pour Dunes Dorées (rayon
19, sud), la caméra confirmée par le debug retombait en `(0, 5.26, -5.98)`
— **à l'intérieur même du village de départ**, à hauteur des toits, avec le
regard qui traverse la Ferme (postée en `(0, 0, -4.4)`) presque exactement
sur la ligne de mire, au lieu d'être positionnée dans la zone aux côtés du
héros. D'où l'écran figé sur la vue du village : la caméra n'a jamais
vraiment bougé, elle est restée coincée entre les bâtiments.

Vérifié que ce n'est pas propre aux zones : le même calcul dégénère déjà
dans le plateau de base (avant toute zone), dès que le héros descend sous
z ≈ −13 sans tourner la caméra — `target.z` devient nul ou négatif, la
caméra se retrouve au-dessus du cristal ou plus au sud que prévu. Les zones
n'ont fait qu'étendre la portée sud jusqu'à 22, rendant le pire cas (caméra
en plein village) atteignable alors qu'avant il s'arrêtait à « caméra très
proche du cristal », déjà limite mais moins spectaculairement cassé.

**Pas traité cette séance.** Un correctif correct doit rendre le décalage
caméra conscient de la direction radiale du héros par rapport au centre de
la planète (« derrière lui, vu du centre » plutôt que « au nord, dans le
repère du monde ») — mais `cameraControl.yaw` sert aussi à convertir la
direction du joystick (écran) en direction monde dans `Hero.tsx`
(`heroDir` tourné par `sin/cos(yaw)`) : changer la référence de la caméra
sans toucher à cette conversion désynchroniserait les commandes du joueur
dès qu'il s'éloigne du centre, dans toutes les directions, pas seulement au
sud. C'est un chantier de la même famille que « faire le tour de la
planète » (le jeu raisonne en `(x, z)` plat, seul le rendu suit la sphère) :
risqué à corriger à l'aveugle sans pouvoir vérifier au doigt et à l'œil sur
un vrai appareil que les commandes restent nettes dans toutes les
directions. Laissé en l'état, documenté ici pour qu'Allonzo décide s'il en
fait une entrée de `BACKLOG.md` dédiée — ce n'est pas une des trois cases
déjà bloquées, c'est une découverte neuve.

**Traité à la place : le conseil d'arrivée du Bombeur exagérait ses dégâts.**
Repris le fil du 04/09 (« l'écart de `breach: 1.9` contre `dégâts doublés`
est trop faible pour induire une vraie décision de jeu erronée... pas
traité cette séance ») : faute d'un deuxième bug de rendu à traiter cette
fois (la caméra ci-dessus n'étant pas un correctif sûr à faire à l'aveugle),
et le journal du 03/09 ayant laissé ouvert « les six autres profils de
monstre n'ont pas été relus pour d'éventuels tips erronés », relecture des
sept `tip` d'`enemies.ts` contre le comportement réel : six corrects
(spectre et chaman vérifiés contre leurs mécanismes dans `Enemies.tsx` —
intangibilité un tiers du temps, soin de zone — tous deux exacts). Le
`tip` du Bombeur, affiché par `WaveRadar.tsx` à sa première apparition
(vague 6), dit « dégâts doublés sur le cristal » ; `breach: 1.9` dans
`enemies.ts` donne un dégât de 90 % supérieur à la normale, pas 100 %. Le
commentaire de code juste au-dessus le dit lui-même plus honnêtement
(« degats au noyau presque doubles ») — seul le texte montré au joueur
surclamait l'écart.

**Fait**

- `enemies.ts`, profil `bombeur` : `tip` remplacé par « Explose au contact :
  dégâts presque doublés sur le cristal. », cohérent avec le commentaire de
  code et avec `breach: 1.9`.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le champ `tip` n'entre dans aucun calcul de combat).
- Script Playwright jetable : `waveNumber` posé à 5 (`waveFailed: false,
  waveActive: false`) pour afficher le radar de la vague 6 sans la lancer
  (lancer la vague masque le radar — `WaveRadar` ne s'affiche que hors
  combat). Bannière capturée : « Nouveau : Bombeur — Explose au contact :
  dégâts presque doublés sur le cristal. », sur deux lignes, sans
  débordement du cadre `max-w-[68vw]`.
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png` :
  identique à avant (le Bombeur n'apparaît pas dans ce scénario, aucune
  raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond pour le correctif retenu. Sur la piste caméra
  abandonnée : une première tentative de correctif rapide (clamper le
  rayon horizontal de la caméra à ne jamais descendre sous `WORLD_RADIUS`)
  a été envisagée puis rejetée sans être codée — la vue par défaut, héros
  au centre, place déjà la caméra à un rayon de 13 (`< WORLD_RADIUS = 16`)
  intentionnellement, un tel clamp aurait changé le cadrage de référence de
  **toutes** les captures existantes, pas seulement corrigé le cas sud. La
  bonne piste est probablement de rendre le décalage relatif à la direction
  radiale du héros plutôt qu'à un axe fixe du monde, mais voir plus haut
  pourquoi ce n'est pas un correctif sûr à faire sans pouvoir tester les
  commandes sur un vrai appareil.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- **Nouveau, pas dans le backlog** : la caméra peut se retrouver coincée à
  l'intérieur du village de départ (regard qui traverse la Ferme) quand le
  héros s'éloigne loin au sud sans que le joueur ait tourné la boussole —
  pire dans Dunes Dorées (atteignable dès le rayon 19) mais déjà présent
  dans le plateau de base au-delà de z ≈ −13. Voir la section dédiée
  ci-dessus pour le diagnostic complet et pourquoi ce n'est pas corrigé.
  Si Allonzo veut que ce soit traité, ça vaudrait une entrée dédiée dans
  `BACKLOG.md` plutôt que d'être confondu avec « faire le tour de la
  planète » (qui est un problème différent : le raisonnement plat au-delà
  de l'équateur, pas le cadrage de la caméra).
- Les sept `tip` d'`enemies.ts` sont maintenant tous relus et corrects (fil
  ouvert depuis le 03/09, maintenant clos).
- Le piège du push oublié continue de se reproduire presque à chaque
  séance récente. Toujours rattrapable par le contrôle
  `merge-base --is-ancestor` en tout début de séance — à ne jamais sauter.

## 2026-09-07 — Le déblayage d'une géode ne montrait jamais le gain de matière floue

**Ce qui a été trouvé en démarrant.** `HEAD` local, `origin/main` et la
branche de la veille (`5b400b7`, le correctif de la carte du Noyau du 09-06)
pointaient déjà tous les trois sur le même commit — vérifié avec `git fetch
origin main` puis `git merge-base --is-ancestor 5b400b7 origin/main` (vrai
immédiatement) : rien à rattraper cette fois, contrairement à la plupart des
séances précédentes. `pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
23 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), `node
tools/game-check/smoke.mjs` (5/5), captures `--village`, `--arsenal`
(+`--wide`), `--wave 9`, `--wave 12` — zoomées (Pillow, réinstallé) sur
l'enseigne du Bar, le rayon du héros contre l'Écumeur en vague 9 (monte bien
jusqu'à son altitude de vol, correctif du 30/08 toujours bon) et les
monstres de vague 12 : rien de nouveau côté rendu 3D.

Faute de piste visuelle nouvelle, même démarche que le 03/09 au 06/09 :
recherche d'un texte ou d'un affichage qui décrit mal ce que fait vraiment
le jeu. Élargi cette fois au-delà des `blurb`/`tip`/`effect` déjà relus
(tous corrects, voir les séances précédentes) vers les *chiffres flottants*
que le jeu fait apparaître dans la scène 3D à chaque gain de ressource
(`effects.ts`, `spawnPopup`). `DecorPopup.tsx` (le bandeau de déblayage d'un
arbre/rocher/buisson/champignon/géode) n'affichait que
`` `+${gain.boulons ?? 0}` `` après le clic sur « Déblayer » — alors que le
bouton, juste avant le clic, montre bien les deux ressources d'une géode
(`DECOR_REWARD.crystal = { boulons: 10, matiere_floue: 2 }`, voir la séance
du 04/09). Le joueur voyait donc la promesse des deux gains sur le bouton,
payait le même geste, et ne voyait plus qu'un seul chiffre apparaître dans
le monde — la matière floue gagnée restait invisible hors du HUD en haut de
l'écran, silencieusement.

**Fait**

- `DecorPopup.tsx` : la boucle sur `Object.entries(gain)` fait apparaître un
  chiffre flottant par ressource réellement gagnée (`val > 0`), et non plus
  seulement les boulons. Les quatre autres décors (arbre, rocher, buisson,
  champignon) ne rapportent qu'une seule ressource chacun (voir
  `DECOR_REWARD` dans `store.ts`) : pour eux le changement ne change rien à
  l'écran, seule la géode (boulons + matière floue) était concernée.
- Premier essai : les deux chiffres à la même hauteur, décalés seulement par
  le `jitter` horizontal existant (± 27 px, prévu pour « deux chiffres
  simultanés ne se superposent pas », voir `effects.ts`). Vérifié à l'écran
  (script Playwright jetable, capture juste après le clic) : `+10` et `+2`
  se chevauchent presque entièrement, illisibles l'un sur l'autre — le
  jitter suffit à séparer deux chiffres à un ou deux chiffres qui bougent
  chacun leur tour, pas deux chiffres qui naissent au même instant au même
  endroit. Corrigé en empilant verticalement (décalage de 0,7 unité de
  monde par ressource, en plus du `y + 1.5` d'origine) plutôt qu'en comptant
  sur le jitter horizontal seul. Revérifié : `+2` et `+10` lisibles l'un
  au-dessus de l'autre sur la capture.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le déblayage de décor n'entre dans aucun calcul de
  vague).
- `node tools/game-check/smoke.mjs` : 5/5.
- Script Playwright jetable (non gardé dans le dépôt) : sauvegarde avec
  ressources à zéro, `window.__villageStore.getState().selectDecor
  ('crystal-0')` pour ouvrir le bandeau sans dépendre du raycasting 3D,
  clic direct sur le bouton DOM « Déblayer » (le sélecteur texte Playwright
  ne déclenchait pas le clic à travers l'animation framer-motion — clic DOM
  direct sur l'élément à la place). Resources avant/après lues dans le
  store : `boulons 500→510`, `matiere_floue 0→2`, conforme à
  `DECOR_REWARD.crystal`. Capture d'écran prise juste après le clic : les
  deux chiffres `+10` et `+2` visibles et lisibles, empilés verticalement.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à avant (le bandeau de déblayage n'est pas ouvert dans ce
  scénario, aucune raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Le premier correctif (jitter horizontal seul, sans décalage vertical)
  fonctionnait au sens où les deux ressources étaient bien créditées et les
  deux popups bien créés, mais produisait un nouveau défaut visuel
  (chiffres superposés illisibles) — capturé à l'écran avant d'être
  remplacé par l'empilement vertical, voir « Fait » ci-dessus. Ne pas
  réutiliser le jitter horizontal seul pour deux popups nés au même instant
  et à la même position : il n'écarte que des popups déjà en mouvement à
  des instants différents.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le commentaire de code imprécis sur le Tesla (signalé depuis le 31/08)
  n'est toujours pas corrigé — invisible au joueur, donc de peu d'urgence.
- Les chiffres flottants d'autres sources multi-ressources n'ont pas été
  passés en revue systématiquement au-delà de la géode : la récompense de
  victoire de vague et la montée de niveau de commandant utilisent des
  panneaux dédiés (pas `spawnPopup` dans la scène 3D d'après une recherche
  rapide), donc probablement pas concernés par le même défaut, mais pas
  vérifié ligne à ligne — piste à essayer si une future séance manque à
  nouveau de bug visuel.

## 2026-09-06 — Un push oublié récupéré, et la carte du Noyau exagérait le gain des paliers 2 et 3

**Ce qui a été trouvé en démarrant.** Même piège que le 27/08 au 01/09 :
`HEAD` portait un commit (`a36d8c5`, le correctif du blurb de la Hutte du
09-05, déjà documenté fait et vérifié dans `BACKLOG.md`/`JOURNAL.md`) jamais
poussé — `origin/claude/bold-brown-c5al8s` n'existait même pas côté distant.
Poussé en tout premier (`git push -u origin claude/bold-brown-c5al8s`), puis
vérifié en boucle avec `git merge-base --is-ancestor a36d8c5 origin/main`
jusqu'à réponse vraie (une dizaine de secondes) : le commit du 09-05 est
passé dans `main` avant de commencer le travail du jour. Rebranché ensuite
sur `origin/main` (`git checkout -B claude/bold-brown-c5al8s origin/main`),
comme prévu par la consigne pour ce cas. `pnpm install` (`node_modules`
absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
22 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), `node
tools/game-check/smoke.mjs` (5/5), captures `--village`, `--arsenal`
(+`--wide`), `--village --wide`, `--wave 9`, `--wave 12`, `--empty` —
zoomées (Pillow, réinstallé — absent de l'environnement) sur l'enseigne du
Bar, la tour de l'Antenne, la Ferme et deux monstres à aura visibles en
vague 12 (des cercles orange translucides superposés autour d'un profil de
monstre — soigneur, effet de zone déjà connu et voulu, pas un artefact) :
rien de nouveau côté rendu 3D.

Faute de piste visuelle nouvelle, même démarche que le 03/09 au 05/09 :
relecture des textes affichés au joueur plutôt que du rendu, en reprenant le
fil laissé ouvert le 09-05 (« les fiches de secteur, les descriptions de
pouvoirs du héros et les textes des onglets Empire/Soutien... pistes à
essayer »). Les quatre `blurb` de zones (`zones.ts`) et les cinq blurbs de
pistes/pouvoirs du héros (`hero.ts`, trois pistes + deux pouvoirs actifs)
relus un par un contre le code réel : tous corrects (vérifié notamment que
`SURCHARGE_FACTOR = 2` et `duration: 8` correspondent bien à « Double les
dégâts du héros pendant huit secondes », et que les valeurs `towerDamage`,
`enemySlow`, `loot`, `hunters` de chaque zone correspondent aux libellés
`bonus.label`). L'onglet « Soutien » cité le 09-05 n'existe pas sous ce nom
— c'est un rôle de bâtiment (`ROLE_LABEL.soutien`, une des trois familles de
l'onglet Construire), déjà couvert par la relecture des dix `blurb` de
bâtiments le 09-05.

En élargissant à `BuildSheet.tsx` (le panneau qui affiche tous ces textes),
la carte du Noyau de cristal, en tête de l'onglet Défense, affiche `Encaisse
${coreLevel + 1} monstre${coreLevel > 0 ? 's' : ''} de plus par vague.` —
un nombre qui grossit à chaque achat (1, puis 2, puis 3 aux rangs 0, 1, 2).

**Fait**

- Vérifié par lecture de code : `coreBreachDamage` (`gamedata.ts`) calcule
  `survivable = Math.floor(enemyCount / 2) + coreLevel`. Chaque achat de
  `upgradeCore` (`store.ts`) ne fait que `coreLevel + 1` : la tolérance
  gagnée par un achat est donc toujours exactement +1, quel que soit le rang
  de départ — passer de 0 à 1 ajoute 1 monstre de tolérance, tout comme
  passer de 1 à 2 ou de 2 à 3. Le commentaire au-dessus de la formule le dit
  lui-même explicitement : « chaque cran lui accorde un monstre de tolerance
  en plus », et plus loin « un monstre de tolerance en plus ... "le noyau
  encaisse un monstre de plus" ». Le texte affiché (`coreLevel + 1`)
  décrivait en réalité le gain *cumulé* depuis le rang 0, pas le gain de
  l'achat en cours — au rang 1, le bouton « Renforcer » promettait « 2
  monstres de plus » alors que l'achat n'en apporte qu'un seul de plus que
  l'état actuel du joueur. Un joueur au rang 1 ou 2 payait donc un prix
  croissant (`coreUpgradeCost`, jusqu'à ×5,8 en boulons du rang 0 au rang 2)
  pour un texte qui laissait croire à un gain croissant, alors que le gain
  réel par achat est plat.
- `BuildSheet.tsx`, `CoreCard` : texte remplacé par une phrase constante,
  « Encaisse un monstre de plus par vague. », qui ne dépend plus de
  `coreLevel` — exactement la formulation que le commentaire de
  `gamedata.ts` annonçait déjà comme l'intention d'origine.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le texte de la carte n'entre dans aucun calcul).
- `node tools/game-check/smoke.mjs` : 5/5.
- Script Playwright jetable (`core_check.mjs`, non gardé dans le dépôt) :
  ouvre le panneau Construire, onglet Défense, lit le texte de la carte du
  Noyau et achète trois renforcements de suite en relisant le texte à
  chaque rang. Avant le correctif (vérifié en remettant temporairement
  l'ancien calcul) : « Encaisse 1 monstre... » puis « Encaisse 2
  monstres... » puis « Encaisse 3 monstres... ». Après : « Encaisse un
  monstre de plus par vague. » aux trois rangs, capture d'écran à l'appui —
  sur une seule ligne, sans débordement, cohérent avec les cartes de tours
  voisines dans le même onglet.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à avant (le panneau Construire n'est pas ouvert dans ce
  scénario, aucune raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond. Une piste explorée puis classée sans suite :
  deux monstres visibles en vague 12 (`--wave 12`) portaient chacun un halo
  orange translucide qui se chevauchait — inquiétant au premier regard,
  mais confirmé être l'effet de zone d'un profil connu (soigneur, voir
  `enemies.ts`) plutôt qu'un artefact de rendu ; pas un bug.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le commentaire de code imprécis sur le Tesla (« le tesla est le seul, avec
  le heros, a atteindre les monstres volants », signalé depuis le 31/08)
  n'est toujours pas corrigé — invisible au joueur, donc de peu d'urgence.
- Les blurbs de zones, pistes et pouvoirs du héros sont maintenant relus et
  corrects. Textes affichés au joueur encore non passés en revue
  systématiquement de la même façon : les tips de montée de niveau
  (`LevelUp.tsx`), le contenu détaillé de `EmpirePanel`/`ZonePopup` au-delà
  des `blurb` de zone déjà vérifiés (promesses de la « deuxième planète »,
  texte des paliers de commandant), et les textes d'erreur/désactivé des
  boutons (« Complet », etc.) — pistes à essayer si une future séance manque
  à nouveau de bug visuel.
- Le piège du push oublié continue de se reproduire quasi systématiquement
  (27/08, 29/08, 31/08, 01/09, et maintenant 09-05→09-06) : la vérification
  en tout début de séance (`merge-base --is-ancestor` en boucle) reste la
  parade qui marche à chaque fois qu'elle est appliquée, donc toujours la
  faire avant tout autre travail.

## 2026-09-05 — La fiche de la Hutte mentait sur la production hors ligne

**Ce qui a été trouvé en démarrant.** `HEAD`, `origin/main` et
`origin/claude/bold-brown-d7cjej` pointaient tous les trois sur le même
commit (`9938430`, le correctif du blurb de la Ferme du 04/09) : le travail
de la veille était déjà fusionné, rien à rattraper cette fois. Rebranché
depuis `origin/main` (`git checkout -B claude/bold-brown-d7cjej
origin/main`), comme prévu par la consigne pour ce cas. `pnpm install`
(`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
21 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm run typecheck` (passe),
`node tools/game-check/wave.mjs --check` (2/2), `node
tools/game-check/smoke.mjs` (5/5), captures `--village`, `--arsenal`
(+`--wide`), `--wave 9`, `--wave 12`, `--village --wide`, `--empty` —
zoomées (Pillow, réinstallé — absent de l'environnement) sur l'enseigne du
Bar et la tour en spirale de l'Antenne : rien de nouveau côté rendu 3D,
tout cohérent avec les correctifs déjà en place.

Faute de piste visuelle nouvelle, même démarche que le 03/09 et le 04/09 :
relecture des textes affichés au joueur, en reprenant le fil laissé ouvert
le 04/09 (« les `blurb` des autres bâtiments... pas vérifiés un par un »).
Les dix `blurb` de `gamedata.ts` relus un par un contre le code réel. Neuf
corrects. Celui de la Hutte, premier bâtiment du jeu et le plus lu par tout
nouveau joueur, affirme « Produit des boulons en continu, même jeu
fermé. » — une promesse de production hors ligne, courante dans les jeux
d'incrémentation (Clash of Clans compris, cité dans le compte-rendu
d'Allonzo du 15/08), mais vérifiable et fausse ici.

**Fait**

- Vérifié par lecture de code plutôt que supposé : la production passive
  (Hutte, Ferme, Marché) est appliquée par `PassiveTicker` dans
  `GameCanvas.tsx`, un `setInterval(…, 1000)` posé dans un `useEffect` du
  composant racine du jeu. Ce minuteur ne tourne que pendant que l'onglet du
  jeu est ouvert et monté — fermer l'onglet ou l'application arrête le
  `setInterval` comme n'importe quel minuteur JavaScript, il ne continue pas
  en arrière-plan. Cherché aussi un éventuel rattrapage au rechargement
  (horodatage sauvegardé, calcul du temps écoulé depuis la dernière visite) :
  aucun — `store.ts` ne persiste que `resources`, `buildingLevels`,
  `buildingPositions` et `tutorialStep` (`partialize`), rien d'un instant de
  dernière sauvegarde, et `migrate` ne fait que renommer d'anciens champs,
  sans jamais ajouter de production hors ligne. Aucun `serviceWorker` ni
  écouteur `visibilitychange` lié à la production nulle part dans
  `artifacts/3d-game/src` (le seul `visibilitychange` trouvé, dans
  `Joystick.tsx`, ne fait que réinitialiser le joystick au changement d'onglet).
  « Même jeu fermé » est donc une affirmation fausse montrée au joueur dès
  la toute première carte du panneau Construire — dans le même esprit que
  le conseil erroné de l'Écumeur (03/09) et la fiche de la Ferme (04/09),
  cette fois sur le tout premier bâtiment que voit un joueur.
- `gamedata.ts`, bâtiment `hutte` : blurb remplacé par « Produit des boulons
  en continu tant que la partie est ouverte. Un villageois vient s'y
  installer. » — garde l'information utile (production continue, pas
  seulement au clic) sans revendiquer une continuité hors ligne fausse.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le champ `blurb` n'entre dans aucun calcul).
- `node tools/game-check/smoke.mjs` : 5/5.
- Script Playwright jetable réutilisant `tools/game-check/build.mjs` et
  `lib.mjs` (panneau Construire ouvert, onglet Production sélectionné,
  texte extrait du DOM puis capture d'écran) : le nouveau texte s'affiche
  sur deux lignes dans la carte de la Hutte, sans déborder ni casser la
  mise en page, cohérent avec les cartes voisines (Ferme, Marché) dans le
  même panneau. Script et capture non gardés dans le dépôt.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` :
  identique à avant (le panneau Construire n'est pas ouvert dans ce
  scénario, aucune raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond. Les neuf autres `blurb` relus un par un contre le
  code réel (Ferme, Bar, Antenne, Marché, tourelle laser, mortier,
  cryo-diffuseur, bobine Tesla, noyau de cristal) : tous corrects, y compris
  la formulation « la seule tour qui abat les volants » de la Bobine Tesla,
  déjà examinée et volontairement laissée telle quelle le 31/08 (nuance
  entre « atteindre » et « abattre », pas une erreur factuelle). Aucune
  nouvelle affirmation douteuse trouvée parmi eux cette fois — la relecture
  complète laissée en suspens le 04/09 est maintenant faite.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le commentaire de code imprécis sur le Tesla (« le tesla est le seul, avec
  le heros, a atteindre les monstres volants », signalé le 04/09 et avant)
  n'est toujours pas corrigé — invisible au joueur, donc de peu d'urgence,
  mais à corriger si une séance future retouche `gamedata.ts` près de la
  section des tours.
- La relecture des dix `blurb` de bâtiments est maintenant complète et n'a
  rien trouvé d'autre. Il reste d'autres textes affichés au joueur non
  passés en revue systématiquement de la même façon : les fiches de secteur
  (`zones.ts`), les descriptions de pouvoirs du héros et les textes des
  onglets Empire/Soutien du panneau Construire — pistes à essayer si une
  future séance manque à nouveau de bug visuel.

## 2026-09-04 — La fiche de la Ferme mentait sur l'exclusivité de la matière floue

**Ce qui a été trouvé en démarrant.** Même piège que le 27/08, le 29/08, le
31/08 et le 01/09 : la séance du 03/09 avait committé
(`897b17c`, le correctif du conseil de l'Écumeur) sans jamais pousser —
`origin/claude/bold-brown-a9lyxv` n'existait pas côté distant. Poussé en tout
premier (`git push -u origin claude/bold-brown-a9lyxv`), puis vérifié en
boucle avec `git merge-base --is-ancestor 897b17c origin/main` jusqu'à
réponse vraie (une quarantaine de secondes) : le commit du 03/09 est passé
dans `main` avant de commencer le travail du jour. Rebranché ensuite sur
`origin/main` (`git checkout -B claude/bold-brown-a9lyxv origin/main`), comme
prévu par la consigne pour ce cas.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
20 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm install` (`node_modules`
absent), `pnpm run typecheck` (passe), `node tools/game-check/wave.mjs
--check` (2/2), `node tools/game-check/smoke.mjs` (5/5), captures
`--village`, `--arsenal`, `--arsenal --wide`, `--village --wide`, `--wave 9`,
`--wave 12`, `--empty` — rien de cassé à l'œil nu. Zoomé (Pillow, réinstallé
— absent de l'environnement) sur l'enseigne du Bar (déjà des anneaux plats
concentriques, correctif du 01/09 toujours bon) et sur plusieurs tuiles de
`--arsenal --wide` : rien de nouveau côté rendu 3D.

Faute de piste visuelle nouvelle, même démarche que le 03/09 : relecture des
textes affichés au joueur plutôt que du rendu. Les sept `tip` de monstres
(`enemies.ts`, signalés comme non relus dans le « reste ouvert » du 03/09)
se sont révélés corrects un par un, vérifiés contre le code réel (vitesse,
pv, dégâts au noyau, mécanisme de soin/invisibilité). En élargissant aux
`blurb` des bâtiments (même mécanisme d'affichage, `BuildSheet.tsx` et
`BuildingPopup.tsx`), la fiche de la Ferme prétend être « la seule source
régulière de matière floue, la ressource des tours ».

**Fait**

- Vérifié par lecture de code plutôt que supposé : au moins cinq autres
  sources régulières de matière floue existent en dehors de la Ferme — le
  gisement de base du plateau (`ResourceNodes.tsx`, `NODES`, 2 unités toutes
  les 14 s, disponible dès le début de partie, aucune zone requise), les
  gisements des secteurs Toundra de Givre et Jungle de Spores une fois
  annexés (`zones.ts`, `node: { resource: 'matiere_floue', ... }`), la
  récompense de chaque vague gagnée à partir de la vague 2
  (`gamedata.ts`, `reward.matiere_floue = scale((wave - 1) * 3)`), la
  récompense d'une montée de niveau de commandant paire
  (`progress.ts`, `if (level % 2 === 0) reward.matiere_floue = ...`), et le
  déblaiement d'une géode (`DECOR_REWARD.crystal` dans `store.ts`, +2). La
  Ferme reste la source la plus généreuse en continu (jusqu'à 1/s au niveau
  4, contre des gains ponctuels ou espacés ailleurs), mais « la seule » est
  une affirmation fausse montrée au joueur — dans le même esprit que le
  conseil erroné de l'Écumeur corrigé le 03/09, une fiche de bâtiment plutôt
  qu'un conseil de vague cette fois.
- `gamedata.ts`, bâtiment `ferme` : blurb remplacé par « La source la plus
  fiable de matière floue, la ressource des tours. » — garde l'information
  utile (c'est la meilleure option pour cette ressource) sans revendiquer une
  exclusivité fausse.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le champ `blurb` n'entre dans aucun calcul).
- `node tools/game-check/smoke.mjs` : 5/5.
- Script Playwright jetable (panneau Construire ouvert, texte extrait du DOM
  puis capture d'écran) : le nouveau texte s'affiche sur une seule ligne,
  sans débordement ni retour à la ligne supplémentaire, cohérent avec les
  fiches voisines (Hutte, Marché) dans le même panneau. Script et capture non
  gardés dans le dépôt.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` : identique
  à avant (le panneau Construire n'est pas ouvert dans ce scénario, aucune
  raison que la capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond. Deux fils explorés puis abandonnés faute de bug
  réel : le commentaire de code (pas affiché au joueur) de `gamedata.ts`
  au-dessus de `tourelle` (« le tesla est le seul, avec le heros, a
  atteindre les monstres volants ») reste imprécis pour la même raison que
  relevée le 31/08 (le Cryo touche aussi les volants, juste avec moins de
  dégâts) — mais ce n'est qu'un commentaire de code, jamais montré au joueur,
  contrairement au `blurb` de la Ferme ; pas traité cette séance, priorité
  donnée à un texte réellement visible en jeu. Le bombeur (`enemies.ts`, tip
  « dégâts doublés au contact ») a un multiplicateur `breach: 1.9`, pas
  exactement 2 — mais le commentaire de code au-dessus le dit déjà lui-même
  (« degats au noyau presque doubles ») et l'écart est trop faible pour
  induire une vraie décision de jeu erronée, contrairement au « la seule
  source » de la Ferme qui était factuellement faux et vérifiable en
  quelques lignes de recherche.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le commentaire de code imprécis sur le Tesla (voir « essayé sans succès »)
  n'est toujours pas corrigé — invisible au joueur, donc de peu d'urgence,
  mais à corriger si une séance future retouche `gamedata.ts` près de la
  section des tours.
- Les `blurb` des autres bâtiments (Hutte, Bar, Antenne, Marché, tours) ont
  été lus en passant pendant cette recherche mais pas vérifiés un par un
  contre le code aussi systématiquement que celui de la Ferme — aucune autre
  affirmation d'exclusivité (« la seule », « le seul ») trouvée parmi eux,
  mais une relecture complète et ciblée n'a pas été faite faute de temps.

## 2026-09-03 — Le conseil d'arrivée de l'Écumeur mentait sur les tours qui le touchent

**Ce qui a été trouvé en démarrant.** `claude/bold-brown-ceyd5b` pointait déjà
sur le même commit qu'`origin/main` (`dc09583`, le correctif du Tesla du
02/09) : encore une fois la branche précédente avait été fusionnée sans
travail local en attente. Redémarrée depuis `origin/main`
(`git checkout -B claude/bold-brown-ceyd5b origin/main`), comme prévu par la
consigne. `pnpm install` (`node_modules` absent).

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
19 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `wave.mjs --check` (2/2),
`smoke.mjs` (5/5), captures `--village`, `--arsenal` (+`--wide`), `--wave 9`,
`--wave 12`, `--village --wide`, `--empty` — rien de cassé à l'œil nu ni dans
les vérifications automatiques.

Faute de piste visuelle nouvelle sur ces captures, élargi la recherche :
scripts Playwright jetables pour regarder ce que `shot.mjs` ne couvre pas
(onglets Défense/Production/Soutien/Empire du panneau Construire, fiche de
secteur, fiche du commandant, bannières de victoire/défaite/niveau supérieur).
Tout était lisible et cohérent — aucun bug trouvé de ce côté. Deux fausses
pistes explorées et écartées (voir « Essayé sans succès »).

En relisant `enemies.ts` pendant cette recherche, un commentaire mort signalé
depuis le 31/08 (« Voir `canHit` dans Enemies.tsx », fonction inexistante,
jamais traité faute de temps trois séances de suite) a mené à relire le champ
`tip` voisin, **affiché au joueur** par `WaveRadar.tsx` (`Nouveau : {nom} —
{tip}`) à la première apparition de chaque profil de monstre — pas seulement
un commentaire de code cette fois.

**Fait**

- `enemies.ts`, profil `ecumeur` : le commentaire mort renvoyant à `canHit`
  (fonction qui n'existe pas dans `Enemies.tsx`) remplacé par une description
  correcte du mécanisme réel (`findTargets` dans `Buildings.tsx`, filtré par
  `hitsAir` de `gamedata.ts`).
- Le `tip` du même profil, **celui-là bien affiché en jeu** — bannière
  « Nouveau : Écumeur — … » à la vague 5, capturée avec un script jetable
  (`waveNumber: 4, waveActive: false`, radar visible sans lancer la vague) —
  disait « Vole : les tourelles au sol ne le touchent pas. » C'est faux :
  `gamedata.ts` donne `hitsAir: true` au Cryo-diffuseur et à la Bobine Tesla,
  deux tours posées au sol. Seules la tourelle laser et le mortier ratent
  l'Écumeur. Le texte pouvait convaincre un joueur de ne pas investir dans
  Cryo/Tesla contre les volants, sur une information fausse donnée par le jeu
  lui-même — pas un problème de rendu 3D cette fois, un problème de contenu.
  Remplacé par « Vole : la plupart des tours au sol ne l'atteignent pas. »,
  vrai (2 sur 4) et toujours aussi court.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le champ `tip` n'entre dans aucun calcul de combat).
- `node tools/game-check/smoke.mjs` : 5/5.
- Script Playwright jetable rejouant la bannière radar de la vague 5 (avant
  puis après le changement, capture d'écran à chaque fois) : « Vole : les
  tourelles au sol ne le touchent pas. » avant, « Vole : la plupart des tours
  au sol ne l'atteignent pas. » après, sans débordement ni retour à la ligne
  supplémentaire dans le cadre `max-w-[68vw]` de la bannière.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` : identique
  à avant (l'Écumeur n'apparaît pas dans ce scénario, aucune raison que la
  capture change).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Le popup de secteur (`ZonePopup`, celui qui montre « Secteur à annexer » et
  un bouton « Annexer ») ne tient pas compte de `unlockedZones` : appelé sur
  un secteur déjà possédé via `selectZone(id)` en direct depuis la console, il
  réaffiche quand même l'écran d'achat (le bouton ne fait rien,
  `unlockZone` renvoyant `false` sans rien casser). Vérifié que ce n'est pas
  atteignable en jeu : les deux seuls appelants de `selectZone` avec un id de
  zone — le tap au sol dans `Ground.tsx` (`ZoneSector`) et le bouton « Voir »
  de `EmpirePanel` — sont tous les deux gardés par `!unlocked`. Rien à
  corriger, l'incohérence est un état que le joueur ne peut pas produire.
- Un petit point ambré est apparu, à des positions légèrement différentes
  d'une capture à l'autre, juste après le libellé « BRICOLEUR » du bandeau de
  haut d'écran sur deux captures prises pendant une vague (`--wave 12`, puis
  une reproduction au script). Vérifié par lecture du DOM
  (`scrollWidth`/`clientWidth` du span, plusieurs niveaux et titres jusqu'à
  22 caractères) qu'aucune troncature ne se produit jamais sur ce libellé — le
  texte affiché est exactement `Bricoleur`, sans caractère en trop. Une
  capture prise hors combat au même endroit (`outcome_victoire.png`) montre le
  même point, mais visiblement détaché du texte, à sa droite, dans le ciel
  étoilé du décor : c'est une étoile du fond de scène qui passe par hasard à
  cet endroit de l'écran selon la caméra, pas un élément d'interface. Ne pas
  ré-instruire ce fil : le DOM ne truque rien ici.
- `node tools/game-check/smoke.mjs` a dépassé une fois le délai de 120 s
  du terminal en cours de séance (aucune erreur, juste plus long que la
  fenêtre par défaut) : relancé en tâche de fond avec un délai de 180 s,
  terminé normalement à 5/5. Pas un bug du script, juste une variance de
  temps de rendu logiciel d'une exécution à l'autre — au besoin, relancer
  avec plus de marge plutôt que conclure à un échec depuis un timeout de
  terminal.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Les six autres profils de monstre (`enemies.ts`) n'ont pas été relus pour
  d'éventuels `tip` erronés du même genre — seul l'Écumeur a été vérifié,
  parce que c'est lui qui a mené à cette découverte. Une relecture complète
  des sept `tip` face au comportement réel de chaque profil serait rapide et
  n'a pas été faite faute de temps.

## 2026-09-02 — L'arc du Tesla ignorait aussi l'altitude des monstres volants

**Ce qui a été trouvé en démarrant.** `origin/claude/bold-brown-mr9xym`
pointait déjà sur le même commit que `origin/main` (`18f35e1`, le correctif
de l'enseigne néon du 01/09) : la branche avait été fusionnée, pas de travail
local à récupérer cette fois. Redémarrée depuis `origin/main`
(`git checkout -B claude/bold-brown-mr9xym origin/main`), comme prévu par la
consigne pour ce cas.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
18 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm install` (`node_modules`
absent), `wave.mjs --check` (2/2), `smoke.mjs` (5/5), captures `--village`,
`--arsenal`, `--wave 9`, `--wide`, `--empty` — rien de cassé à l'écran au
premier coup d'œil ni dans les vérifications automatiques.

Faute de piste visuelle nouvelle, élargi la recherche à une lecture de code,
comme le 31/08 : le journal de cette date-là affirmait que « le rayon des
tourelles/mortier/cryo/tesla n'a pas ce problème par construction : elles ne
ciblent jamais un monstre volant sans `hitsAir` ». Vérification de cette
affirmation plutôt que confiance aveugle : `gamedata.ts` montre que le Cryo
**et** le Tesla portent `hitsAir: true` sur tous leurs niveaux — la
conclusion du 31/08 était fausse pour ces deux-là, seulement vraie pour la
tourelle laser et le mortier.

**Fait**

- Le Cryo-diffuseur ne dessine aucun rayon vers une cible précise (bulle de
  gel au sol, `ringGeometry`/`circleGeometry` centrées sur la tour) : son
  `hitsAir` n'a donc pas d'effet visuel, juste un ralentissement/dégât de
  zone qui touche aussi les volants dans le rayon. Rien à corriger là.
- Le Tesla (`BuildingTesla` dans `Buildings.tsx`), en revanche, dessine bien
  un arc tendu de la bobine jusqu'à chaque cible — même mécanisme que le
  rayon du héros (corrigé le 30/08) et des Chasseurs spatiaux (corrigé le
  31/08). Le calcul de la position de la cible utilisait
  `surfaceY(target.x, target.z) + 0.7` : hauteur du sol, sans tenir compte de
  l'altitude de vol. Un Écumeur ciblé par un Tesla (autorisé par `hitsAir`)
  recevait donc un arc qui s'arrêtait à hauteur de sol + 0,7, plat, au lieu
  de monter jusqu'à la cible qui plane à 2,2 unités au-dessus.
- `findTargets` (fonction partagée par les quatre tours, `Buildings.tsx`) ne
  gardait que `x`/`z`/`dist` par cible. Ajouté `y`, capturé depuis
  `live.y` (position réelle publiée par le monstre, qui porte déjà
  sol + altitude de vol + flottement — voir `Enemies.tsx`) : sans coût pour
  les trois autres tours, qui l'ignorent simplement. `BuildingTesla` utilise
  maintenant `target.y + 0.7` au lieu de `surfaceY(target.x, target.z) +
  0.7` — comportement inchangé contre un monstre au sol (`target.y` y vaut
  exactement `surfaceY(x,z)`, altitude 0), corrigé contre un volant.

**Vérifié comment**

- Comparaison avant/après avec un script Playwright jetable (posait un seul
  Tesla niveau 4 près du cristal, relançait la vague 9 en boucle jusqu'à
  trouver un Écumeur en portée, capturait l'écran) : une instrumentation
  temporaire (`window.__teslaDebugTargets`, exposant `y` et `groundY` par
  cible, retirée avant le commit) confirmait qu'une cible avait `y -
  groundY > 0,5` avant de déclencher la capture. Capture **avant**
  correctif (calcul temporairement remis à `surfaceY(...)+0.7`, restauré
  ensuite) : arc quasiment horizontal, semblant raser le sol jusqu'à un
  point court de la cible qui plane près de la lisière d'arbres. Capture
  **après** correctif : deux arcs visiblement inclinés, montant en diagonale
  vers des cibles hors cadre en haut à gauche — même changement de forme que
  la comparaison du 31/08 sur les Chasseurs spatiaux. Script et captures de
  travail jetables, non gardés dans le dépôt (seule `tesla_check.mjs`
  utilisée est restée dans le répertoire de travail temporaire de la
  séance).
- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé.
- `node tools/game-check/smoke.mjs` : 5/5.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` : identique
  à avant (`--village` ne construit pas de Tesla et ne lance pas de vague, le
  scénario ne pouvait donc pas montrer la différence).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond. Un seul ajustement : la première version de
  l'instrumentation de vérification cherchait un signal générique
  (`enemies[].pos[1]`) pour détecter un volant en jeu, qui n'existe pas sous
  cette forme côté client (`enemy.pos` est figé au point d'apparition, voir
  le commentaire de `Hero.tsx` du 30/08) — remplacé par l'exposition directe
  des cibles calculées par `findTargets` (`y`/`groundY`), qui donne un
  signal exact plutôt que déduit.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- La conclusion du 31/08 (« les tours n'ont pas ce problème ») était
  partiellement fausse et personne ne l'avait vérifiée depuis trois
  séances (29/08 note similaire sur les tours au sol avec `hitsAir`
  toujours faux — correcte pour celles-là, mais le Tesla n'a pas été
  distingué du Cryo à l'époque). Leçon pour la suite : quand un journal
  affirme qu'une catégorie entière de code « n'a pas ce problème par
  construction », vérifier l'affirmation elle-même plutôt que de la prendre
  pour acquise — c'est ce qui a mené au bug trouvé aujourd'hui.
- Le commentaire mort pointant vers une fonction `canHit` inexistante
  (`gamedata.ts`, `enemies.ts` sur l'Écumeur) signalé le 31/08 est toujours
  là, non traité — hors sujet cette séance aussi.

## 2026-09-01 — Un push oublié récupéré, et l'enseigne néon du Bar illisible dès le niveau 2

**Ce qui a été trouvé en démarrant.** Même piège que le 27/08, le 29/08 et le
31/08, une fois de plus : `origin/claude/bold-brown-94auf5` n'existait pas
côté distant alors que la branche locale portait déjà, non poussés, les six
commits du 26/08 au 31/08 (jusqu'au correctif du rayon des Chasseurs
spatiaux). Poussé en tout premier (`git push -u origin
claude/bold-brown-94auf5`), puis vérifié avec `git fetch origin main` +
`git merge-base --is-ancestor <sha> origin/main` : les six commits sont bien
passés dans `main` avant de commencer le travail du jour. Ce piège revient
trop souvent pour être une coïncidence — voir « Reste ouvert ».

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
17 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm install` (`node_modules`
absent), rejeu complet — `wave.mjs --check` (2/2), `smoke.mjs` (5/5),
captures `--village`, `--arsenal`, `--wave 9`, `--empty`, `--village --wide`.

**Fait**

- Trouvé en zoomant sur `--village` et `--wide` (`python3`/Pillow, réinstallé
  — absent de l'environnement) : un amas rose en forme de « 8 », flottant sur
  un poteau au-dessus du Bar, ne ressemblant à rien d'identifiable. Isolé par
  lecture de code (`BuildingBar` dans `Buildings.tsx`) plutôt que deviné :
  l'« enseigne néon » du Bar empile un `torusGeometry` non tourné par niveau
  (`position={[0, 1.4 + i*0.3, 0.8]}`, aucune rotation), donc chaque anneau
  reste debout, face à l'avant du bâtiment — pas à plat comme le reste du
  décor redessiné le 15/08 (toits, socles). Au niveau 1 un seul anneau
  debout passe à peu près inaperçu ; dès le niveau 2 (le niveau par défaut
  du Bar dans `--village`) deux anneaux debout, espacés de seulement 0,3
  unité en hauteur, se chevauchent depuis la caméra en plongée à 45° du jeu
  et se lisent comme un huit ou un ruban plutôt que deux cercles distincts.
  `--arsenal` (Bar niveau 3) montre la même chose en pire, trois anneaux
  superposés.
- `Buildings.tsx`, fonction `BuildingBar` : les anneaux empilés debout
  remplacés par des anneaux plats (`ringGeometry`, `rotation={[-Math.PI/2, 0,
  0]}`, comme le halo de portée des tours) et concentriques à hauteur fixe
  (rayon croissant avec le niveau) plutôt qu'empilés en hauteur — même
  principe que les anneaux de vie du cristal (`CrystalCore.tsx`). Un niveau
  donne un anneau, deux niveaux deux anneaux concentriques, etc. : la
  progression reste lisible, sans jamais se chevaucher, quel que soit
  l'angle de caméra (rotation de la caméra disponible depuis le 21/08).
  `meshBasicMaterial` gardé, `side={THREE.DoubleSide}` ajouté par prudence
  pour les angles de caméra les plus inclinés.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (ce correctif ne touche à rien du combat).
- `node tools/game-check/smoke.mjs` : 5/5 — aucun parcours ne teste
  l'apparence du Bar.
- `node tools/game-check/shot.mjs --village --out /tmp/village_after.png` et
  `--arsenal --wide --out /tmp/arsenal_wide.png` : ouvertes et zoomées
  (crop + resize Pillow) sur l'enseigne. Avant : amas rose en huit flottant
  sur un poteau (niveau 2), pire encore au niveau 3 (`--arsenal`). Après :
  cercles concentriques nets, lisibles comme une cible, aux deux niveaux.
  `--empty` et `--wave 9` inchangées à l'œil (le Bar n'y apparaît pas ou pas
  au niveau 2+).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond. Seule hésitation : le rendu final utilise
  `ringGeometry` (anneau plat) plutôt que `torusGeometry` (accepterait aussi
  une rotation à plat) — choisi parce que `ringGeometry` est déjà le
  vocabulaire du reste du décor plat du jeu (toits, socles, halo de portée,
  anneaux de vie du cristal) ; pas de différence fonctionnelle mais garde le
  fichier cohérent avec lui-même.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le piège du push oublié s'est maintenant reproduit quatre séances sur
  cinq (27/08, 29/08, 31/08, 01/09). La consigne de vérifier au démarrage
  fonctionne à chaque fois qu'elle est suivie, donc ce n'est pas un bug de
  la procédure — mais sa récurrence suggère que la séance précédente pousse
  parfois trop tôt dans le déroulement (avant que le réseau ou l'auth git ne
  soit prêt) sans qu'une erreur visible ne s'affiche. Pas creusé plus loin
  cette séance : hors sujet par rapport à la tâche choisie, et chaque
  séance suivante rattrape le retard sans perte de travail tant que le
  contrôle `merge-base --is-ancestor` reste la première chose faite.

## 2026-08-31 — Un push oublié récupéré, et le même bug de rayon à plat que le 30/08 retrouvé dans `Hunters.tsx`

**Ce qui a été trouvé en démarrant.** `origin/claude/bold-brown-7b01ze`
n'existait pas côté distant, alors que la branche locale portait déjà, non
poussés, les cinq commits du 26/08 au 30/08 (`BACKLOG.md` et `JOURNAL.md` les
documentaient comme faits et vérifiés). Même piège que le 27/08 et le 29/08,
en pire — cinq séances d'affilée restées locales. Poussé en tout premier
(`git push -u origin claude/bold-brown-7b01ze`), puis vérifié avec le
contrôle qui ne ment pas (`git merge-base --is-ancestor <sha> origin/main`,
en boucle jusqu'à réponse vraie) : les cinq commits sont bien passés dans
`main` avant de commencer le travail du jour.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
16 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière depuis le
22/08). Suivant la consigne pour ce cas : `pnpm install` (`node_modules`
absent), rejeu complet — `smoke.mjs` (5/5), `wave.mjs --check` (2/2),
captures `--village`, `--arsenal`, `--wave 9`, `--wide`, `--empty` — rien de
cassé à l'écran au premier coup d'œil. En zoomant sur `--wave 9`, un rayon de
héros terminait bien sur un monstre volant sans artefact visible (la
correction du 30/08 tient). Faute de piste visuelle nouvelle, élargi la
recherche à une lecture de code autour de ce correctif de la veille : les
autres endroits du jeu qui dessinent un rayon vers une cible peuvent avoir le
même défaut si personne ne l'a vérifié.

**Fait**

- Trouvé en lisant `scene/Hunters.tsx` juste après avoir relu le correctif du
  30/08 dans `Hero.tsx` : les Chasseurs spatiaux du Bar ont exactement le
  même mécanisme de rayon (segment entre la main et la cible, via
  `worldToLocal`) et exactement le même défaut que celui corrigé hier — sauf
  que le correctif du 30/08 n'avait touché que `Hero.tsx`. `Hunters.tsx`
  calculait la position de la cible pour le rayon avec
  `surfaceY(tx, tz) + BEAM_Y` (hauteur du sol + hauteur de main), qui ignore
  l'altitude de vol exactement comme le faisait `Hero.tsx` avant hier. Or un
  chasseur peut bien viser un Écumeur : sa boucle de sélection de cible
  (lignes 93-121) ne filtre que les monstres morts et le Spectre intangible,
  rien sur l'altitude — contrairement aux tours au sol (`Buildings.tsx`, qui
  filtrent par `hitsAir`). Un chasseur qui combat un Écumeur tirait donc un
  rayon plat qui semblait traverser le décor au lieu de monter vers la
  cible qui plane au-dessus.
- `Hunters.tsx` : ajout de `ty` (capturé depuis `live.y`, la position réelle
  publiée par le monstre) à côté de `tx`/`tz` dans la boucle de sélection de
  cible, et remplacement de `surfaceY(tx, tz) + BEAM_Y` par `ty` dans le
  calcul du rayon — même principe que le correctif du 30/08, adapté au repère
  local du chasseur (`worldToLocal` puis soustraction de `BEAM_Y`, qui
  existait déjà et n'avait pas besoin de changer).

**Vérifié comment**

- Diagnostiqué et confirmé avec une instrumentation Playwright ad hoc
  (`window.__hunterDebug` exposé temporairement dans `Hunters.tsx`, retiré
  avant le commit) : sauvegarde avec un seul Bar posé près du cristal (pour
  que la laisse du chasseur couvre le chemin des monstres), vague 9 relancée
  en boucle (`waveNumber` remis puis `startWave()`, comme le fait déjà
  `shot.mjs --wave` — pas de bascule d'état en cours de combat, en
  application de la leçon du 30/08 sur les overlays qui restent coincés)
  jusqu'à ce qu'un chasseur vise un monstre dont la position `y` dépasse 1,3.
  Capture **avant** correctif (rayon temporairement remis à
  `surfaceY(tx,tz)+BEAM_Y` pour la comparaison, restauré ensuite) : le rayon
  est visiblement plat, passe presque à l'horizontale et semble traverser le
  dôme du Bar avant d'atteindre la cible. Capture **après** correctif : le
  même rayon part visiblement plus bas et monte en diagonale jusqu'à la
  cible. Les deux captures ne portent pas exactement le même monstre (la
  boucle de relance retombe sur des identifiants différents d'un essai à
  l'autre), mais la différence de forme du rayon — plat contre incliné — est
  sans ambiguïté sur les deux images. Scripts et captures jetables, non
  gardés dans le dépôt.
- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (aucun des deux scénarios ne construit de Bar).
- `node tools/game-check/smoke.mjs` : 5/5 — cette séance ne touche à aucun
  parcours existant.
- `node tools/game-check/shot.mjs --village --out /tmp/apres_village.png`,
  ouvert et comparé à la capture d'avant séance : identique (le scénario
  `--village` ne lance pas de vague, donc jamais de rayon visible).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond : le bug a été trouvé du premier coup en relisant
  le correctif de la veille avec en tête la question « où ailleurs ce même
  calcul existe-t-il ? ». Un seul ajustement en cours de route : la première
  tentative de comparaison avant/après visait à rejouer exactement le même
  monstre des deux côtés en espérant un rejeu déterministe identique — les
  deux essais sont tombés sur des identifiants de monstre différents (la
  boucle de relance de vague n'est pas synchronisée au tick près avec un
  script externe), donc comparaison qualitative (forme du rayon) plutôt que
  pixel à pixel. Suffisant ici, la différence étant flagrante.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le rayon des tourelles/mortier/cryo/tesla (`Buildings.tsx`) n'a pas ce
  problème par construction : elles ne ciblent jamais un monstre volant sans
  `hitsAir`, donc leur rayon reste toujours à une cible au sol. Seuls
  `Hero.tsx` (corrigé le 30/08) et `Hunters.tsx` (corrigé aujourd'hui)
  ciblent sans filtre d'altitude et dessinent un rayon complet en 3D — les
  deux sont maintenant à jour, aucun autre endroit du code ne reproduit ce
  calcul.
- Repéré en cours de route, non traité (hors sujet, pas un bug de jeu) :
  trois commentaires historiques désignent Tesla comme « la seule tour, avec
  le héros, à atteindre les monstres volants » (`gamedata.ts` en-tête de
  section, blurb de la Bobine Tesla, commentaire de `ecumeur` dans
  `enemies.ts` qui renvoie en plus vers une fonction `canHit` qui n'existe
  plus nulle part dans le code) — alors que le Cryo-diffuseur a bien
  `hitsAir: true` sur ses trois niveaux et son propre blurb le dit
  explicitement (« volants compris »). Les deux lectures se défendent : le
  Cryo touche les volants mais leur inflige très peu de dégâts (8 à 18 dps,
  contre 40 à 95 pour le Tesla) et son blurb le dit aussi (« tue peu, sauve
  beaucoup ») — Tesla resterait donc la seule tour qui les *abat*
  vraiment, pas la seule qui les *atteint*. Nuance de vocabulaire, pas un
  bug vérifiable par lecture de code ou par capture d'écran ; le commentaire
  qui pointe vers `canHit` est en revanche une référence morte, à corriger
  si une séance future retouche ce fichier.

## 2026-08-30 — Le rayon d'attaque du héros ignorait l'altitude des monstres volants

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
15 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière, notés comme
tels depuis le 22/08). Rebranché sur `origin/main` en début de séance :
`git fetch origin` puis `git merge-base --is-ancestor HEAD origin/main` a
répondu vrai (`HEAD` égal à `origin/main` et à
`origin/claude/bold-brown-tzb6gr`, les trois pointaient sur le même commit
065b164) — rien à récupérer cette fois, contrairement au 27/08 et au 29/08.
Suivant la consigne pour le cas des trois cases bloquées (jouer, trouver ce
qui cloche, l'ajouter au backlog, le traiter) : `pnpm install`
(`node_modules` absent), rejeu complet — `smoke.mjs` (5/5), `wave.mjs
--check` (2/2), captures `--village`, `--arsenal`, `--wave 9`, `--wide` —
rien de cassé à l'écran au premier coup d'œil. En zoomant sur la capture
`--wave 9` (`python3`/Pillow, absent de l'environnement, installé avec
`pip install pillow`), un rayon d'attaque du héros s'arrêtait en pleine
herbe, sans monstre visible à son extrémité — piste suivie plutôt
qu'écartée comme un artefact de capture, en application de la règle du
23/08 (« toujours interroger la validité exacte plutôt que deviner »).

**Fait**

- Diagnostiqué avec une instrumentation Playwright ad hoc (`window.__heroDebug`
  exposé temporairement dans `Hero.tsx`, retiré avant le commit) : le monstre
  visé par le rayon avait une position `y` jusqu'à 1,88, largement au-dessus
  du sol (`y ≈ 0,5` pour tous les monstres au sol relevés par ailleurs). Lu
  dans `enemies.ts` : l'Écumeur (monstre volant depuis la vague 5) porte
  `altitude: 2.2`, et son commentaire dit explicitement « seul le héros et le
  tesla l'atteignent » — c'est un mécanisme voulu, le héros doit pouvoir
  viser ce que les tours au sol ne peuvent pas.
- Le bug était dans le rendu, pas dans le ciblage ni les dégâts : `Hero.tsx`
  trouve bien l'Écumeur comme cible la plus proche et lui inflige des
  dégâts (`damageEnemy` ne filtre pas sur l'altitude), mais le cylindre du
  rayon mettait `_local.y = 0` avant de calculer longueur et position,
  clouant le rayon à hauteur de main (`BEAM_Y = 0.9`) quelle que soit
  l'élévation réelle de la cible. Contre un monstre au sol la différence
  est invisible (0,5 ≈ 0,9), contre un Écumeur elle saute aux yeux : le
  rayon reste à plat, semble tirer dans le vide sous le monstre qui plane
  au-dessus.
- `Hero.tsx` : remplacé le calcul à plat par un segment 3D complet entre la
  main du héros (`0, BEAM_Y, 0` en espace local) et la position réelle de la
  cible (`_local.x, _local.y, _local.z`, plus touché à zéro) — milieu,
  longueur et orientation du cylindre recalculés en conséquence. Un monstre
  au sol n'est quasiment pas affecté (différence de hauteur de quelques
  décimètres) ; un monstre volant reçoit désormais un rayon qui monte
  jusqu'à lui.

**Vérifié comment**

- Preuve algébrique avant tout : le rayon relie maintenant exactement
  `(0, BEAM_Y, 0)` à `(_local.x, _local.y, _local.z)` en espace local du
  héros — cette dernière valeur *est* la position monde de la cible passée
  par `worldToLocal` sans troncature, donc le segment se termine
  exactement là où est la cible, à toute altitude.
- Confirmation visuelle : script Playwright ad hoc qui relance la vague 9 à
  partir d'une sauvegarde neuve jusqu'à ce que la cible la plus proche du
  héros soit un monstre volant (`target[1] > 1.0`), capture prise à ce
  moment précis. Sur la capture retenue, le rayon part du héros et se
  termine exactement sur le modèle du monstre visé (silhouette bleu-gris,
  cohérente avec la teinte `#7dd3fc` de l'Écumeur), plutôt que dans l'herbe
  vide comme avant le correctif. Capture non gardée dans le dépôt (script
  jetable, comme les vérifications ad hoc des séances précédentes).
- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (aucun des deux scénarios ne construit ni ne fait
  apparaître d'Écumeur).
- `node tools/game-check/smoke.mjs` : 5/5 — cette séance ne touche à aucun
  parcours existant.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert et
  comparé à la capture d'avant séance : identique (le scénario `--village`
  ne lance pas de vague, donc jamais de rayon visible).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *Provoquer la scène avec un monstre volant en manipulant directement
  `window.__villageStore.setState({ enemies: [...] })` après un combat
  normal.* Chaque tentative faisait réapparaître un overlay bloquant
  (carte de montée de niveau ou bandeau « Vague repoussée ») qui ne se
  refermait pas malgré `clearLevelUp()`/`clearWaveOutcome()` appelés
  explicitement dans le même `evaluate` — l'overlay revenait identique à
  la capture suivante, sans qu'aucune des pistes essayées (clic sur le
  texte de fermeture, remise à `null` du champ du magasin, `playerLevel`
  fixé très haut avant le combat pour éviter toute montée de niveau) ne
  le fasse disparaître durablement. Cause non identifiée — plausiblement
  un état React/Framer Motion qui ne se resynchronise pas avec une
  manipulation directe du magasin en dehors du flux normal du jeu.
  Abandonné au profit d'un rejeu de la vraie vague 9 en boucle jusqu'à
  tomber naturellement sur un monstre volant à portée — plus lent mais
  fiable, et c'est ce qui a produit la capture retenue. Si une future
  séance a besoin d'un scénario de test reproductible avec un monstre
  volant isolé, chercher plutôt du côté d'une sauvegarde qui démarre
  directement en combat (comme `--wave` le fait pour `shot.mjs`) que d'une
  bascule d'état en cours de partie.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- L'overlay qui refuse de se fermer sous manipulation directe du magasin
  (voir « essayé sans succès ») n'a pas été creusé plus loin puisqu'il
  n'affecte qu'un script de vérification jetable, pas le jeu lui-même —
  mais si un futur outil de `tools/game-check/` a besoin d'injecter un
  état de combat arbitraire en cours de partie plutôt qu'au chargement,
  ça vaudrait la peine de comprendre pourquoi `clearLevelUp`/
  `clearWaveOutcome` ne suffisent pas.

## 2026-08-29 — Un push oublié récupéré, et le bonus de zone « Chasseurs en plus » qui ne faisait rien au niveau max

**Ce qui a été trouvé en démarrant.** La branche locale portait déjà, non
poussée, les trois commits du 26/08, 27/08 et 28/08 — `BACKLOG.md` et
`JOURNAL.md` les documentaient comme faits et vérifiés, mais
`origin/claude/bold-brown-wefyca` n'existait même pas côté distant : aucune
séance depuis le 26/08 n'était jamais arrivée jusqu'au push (même piège que
le 27/08, en pire — là c'est trois séances d'affilée qui étaient restées
locales). Poussé en tout premier, avant tout autre travail
(`git push -u origin claude/bold-brown-wefyca`) : le workflow `auto-merge.yml`
se déclenche sur le push de la branche, donc ce seul geste suffit à
rattraper les trois séances perdues sans rien recommencer.

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
14 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière, notés comme
tels depuis le 22/08). Suivant la consigne pour ce cas (jouer, trouver ce
qui cloche, l'ajouter au backlog, le traiter) : `pnpm install`
(`node_modules` absent), rejeu complet — `smoke.mjs` (5/5), `wave.mjs
--check` (2/2), captures `--village`, `--arsenal`, `--wave 9`, `--wide`,
`--empty` — rien de cassé à l'écran. Faute de piste visuelle, élargi la
recherche à une lecture de code dans une zone récemment ajoutée et peu
revisitée depuis : `scene/Hunters.tsx` (les Chasseurs spatiaux recrutés par
le Bar, restaurés le 21/08) et son lien avec les bonus de zone (`zones.ts`,
ajoutés le même jour).

**Fait**

- Trouvé en lisant `scene/Hunters.tsx` : `count = Math.min(barLevel +
  zoneEffects(unlockedZones).extraHunters, hunterDefs.length)` — le nombre de
  chasseurs affichés est plafonné à `hunterDefs.length`, le nombre de
  personnages *définis* dans `characters/defs.ts` (4 : `h1`..`h4`). Le Bar a
  un niveau max de 4 (`gamedata.ts`), et la Jungle de Spores promet
  explicitement « Deux Chasseurs spatiaux de plus » une fois annexée
  (`zones.ts`, `bonus: { kind: 'hunters', value: 2, ... }`). Avec seulement 4
  personnages disponibles : un Bar seul niveau 4 réclame déjà 4 chasseurs
  (`min(4+0, 4) = 4`), donc le bonus de zone (`min(4+2, 4) = 4`) n'ajoute
  strictement rien — le texte promis par l'annexion de zone est un mensonge
  pur pour quiconque a maximisé le Bar, ce qui est le chemin de progression
  naturel. Au niveau 3, le bonus était déjà tronqué (`min(3+2,4)=4` au lieu
  de 5 attendus) ; seuls les niveaux 1-2 du Bar en profitaient pleinement.
  Un bug purement numérique et vérifiable par lecture de code, dans le même
  esprit que les recalibrages du 24/08 et l'anneau de portée du 25/08 — pas
  un jugement de ressenti.
- `characters/defs.ts` : deux personnages ajoutés à `hunterDefs` (`h5`, `h6`),
  portant le tableau à 6 entrées — exactement `bar.maxLevel (4) +
  extraHunters de la Jungle de Spores (2)`. Générés avec `studio gen
  --archetype technique` puis ajustés à la main (accessoires/couleurs
  choisis dans les registres non encore utilisés par `h1`-`h4`, voir schéma
  `studio schema`) pour rester dans le même registre visuel qu'eux
  (« habitant armé »). `studio audit` a d'abord signalé un quasi-doublon
  (`h6` copiait exactement la silhouette de `v4` — même `bodyType`,
  `headwear`, `back`, `faceGear` — malgré des couleurs différentes) ;
  corrigé en changeant le gabarit et les accessoires de `h6`, ré-audité à
  0 quasi-doublon. Un commentaire posé au-dessus de `hunterDefs` documente
  l'invariant (`hunterDefs.length` doit rester ≥ `bar.maxLevel +
  extraHunters`) pour que la prochaine zone ou le prochain niveau de Bar n'y
  retombe pas en silence.

**Vérifié comment**

- `cd artifacts/character-studio && pnpm --silent run studio validate` puis
  `studio audit` sur le kit complet (`studio kit`) : 0 quasi-doublon, 0
  avertissement de palette (les 6 notes existantes sur d'autres personnages
  sont antérieures, non touchées), couverture des registres 100 %.
  `studio selftest` : 5/5 (22 personnages du jeu + 60 générés).
- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (aucun des deux scénarios ne construit le Bar).
- `node tools/game-check/smoke.mjs` : 5/5 — cette séance ne touche à aucun
  parcours existant.
- Script Playwright ad hoc (sauvegarde avec Bar niveau 4 + `unlockedZones:
  { spores: true }`, capture large autour du Bar) : au moins cinq
  silhouettes de chasseurs distinctes visibles autour du Bar (avant le
  correctif, 4 au maximum quelle que soit la zone annexée) — capture non
  gardée dans le dépôt. Confirmé aussi par lecture : `studio kit` liste
  désormais `h1` à `h6`, six exemplaires.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert et
  comparé à la capture d'avant séance : identique (le scénario `--village`
  pose le Bar au niveau 2, sous le nouveau plafond de 6, donc jamais affecté
  par le changement).

**Essayé sans succès, à ne pas refaire**

- Rien écarté sur le fond : le bug a été trouvé du premier coup en lisant
  `Hunters.tsx` avec le bonus de zone en tête. Un seul faux départ mineur :
  la première version de `h6` copiait involontairement la silhouette de
  `v4` (même combinaison `bodyType`/`headwear`/`back`/`faceGear`) —
  `studio audit` l'a signalé immédiatement, corrigé en changeant le gabarit
  plutôt que juste les couleurs (les couleurs seules ne suffisent pas à
  distinguer deux silhouettes identiques, voir le score `silhouette 0.00`
  du rapport).

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le même genre de plafond silencieux pourrait exister ailleurs si un
  système suppose implicitement qu'un registre de personnages ou de
  définitions est « assez grand » sans jamais le vérifier — pas d'autre cas
  trouvé cette séance, mais `hunterDefs` n'était pas le seul tableau de
  taille fixe croisé avec un niveau de bâtiment potentiellement croissant.

## 2026-08-28 — Le parcours « caméra tournée + pose » de `smoke.mjs` était flaky

**Choix de la tâche.** Toujours les trois mêmes cases bloquées en tête de
`BACKLOG.md` (équilibrage au ressenti — vrai appareil requis, 14 séances de
suite écartée depuis le 15/08 ; faire le tour de la planète et deuxième
planète — chantiers à part entière, notés comme tels depuis le 22/08).
Rebranché sur `origin/main` en début de séance : la branche locale de la
séance était déjà à jour (`git merge-base --is-ancestor HEAD origin/main` a
répondu vrai du premier coup, tout le travail du 26/08 et du 27/08 était bien
fusionné). Rejeu complet ensuite, comme d'habitude : `pnpm install`
(`node_modules` absent), puis `node tools/game-check/smoke.mjs`.

**Ce qui a été trouvé.** Le parcours n°4 (« caméra tournée + pose ») a échoué
dès ce premier rejeu : `aucune cible de pose valide trouvée près du héros`.
`wave.mjs --check` passait toujours (2/2) — rien de cassé dans le jeu lui-même.
Diagnostiqué avec un script Playwright ad hoc, en suivant la règle posée le
23/08 (« toujours interroger la validité exacte plutôt que deviner ») : rejoué
le même parcours isolément avec les cinq points fixes du script, puis un
balayage complet en grille de l'écran. Résultat : un des cinq points fixes
*était* valide en isolation (`[215, 650]`), mais pas dans le run complet de
`smoke.mjs`. Ce n'est donc pas une régression du jeu — c'est le test lui-même
qui est flaky : la rotation de caméra est un `mouse.down()` tenu 1800 ms puis
relâché, et l'angle final exact dépend du temps réel écoulé pendant ce geste,
qui varie d'une exécution à l'autre (charge machine, ordre des scénarios). Un
angle légèrement différent déplace toute la scène à l'écran, et les cinq
points fixes — choisis à l'œil le 23/08, resserrés autour du héros —
retombent ou non sur une cible constructible selon la chance. Le balayage en
grille complet (voir script ad hoc) a confirmé qu'il existe toujours de larges
zones valides à l'écran une fois la caméra tournée : le problème n'est jamais
qu'il n'y a nulle part où poser, seulement que les cinq points devinés
peuvent tous la manquer.

**Fait**

- `tools/game-check/smoke.mjs` : les deux listes de points fixes (parcours 4
  « caméra tournée + pose » et parcours 5 « déplacer la 2e tourelle », qui
  souffre du même risque en théorie même si son run précédent avait réussi)
  remplacées par une fonction commune `findPlacementTarget(page)` : elle
  balaie l'écran en grille (pas de 50 px, 60 à 370 en x, 400 à 750 en y) et
  s'arrête dès qu'un point retombe sur une cible valide (`pendingPlacement.valid`).
  Coût : jusqu'à 400 ms par point testé au lieu de 700 ms — le geste de pose
  est plus rapide que le geste de rotation de caméra, pas besoin de la même
  marge — et le balayage s'arrête tôt dans la quasi-totalité des cas (la
  grille couvre une zone où l'échantillonnage du 28/08 a montré que 30 à 40 %
  des points sont valides).

**Vérifié comment**

- `node tools/game-check/smoke.mjs` : relancé deux fois de suite après le
  correctif, 5/5 les deux fois (le point qui comptait : le parcours 4 ne
  dépend plus d'un point precis).
- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance ne touche à aucune mécanique de jeu, seulement
  à l'outillage de test.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  rien de changé à l'écran — seul `smoke.mjs` a été modifié, aucun fichier du
  jeu.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté : la cause a été confirmée du premier coup en isolant le
  parcours et en comparant point fixe vs balayage en grille, pas de fausse
  piste sur le code du jeu (le bug était dans le test, pas dans
  `PlacementController`).

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le balayage en grille a un coût pire cas plus élevé qu'une liste de cinq
  points (jusqu'à 84 points × 400 ms ≈ 34 s au lieu de 5 × 700 ms = 3,5 s) —
  invisible dans les deux runs de vérification (la cible valide est trouvée
  bien avant la fin de la grille), mais si `smoke.mjs` devient sensiblement
  plus lent à l'usage, resserrer la grille autour d'une zone plus proche du
  héros serait la première piste.


## 2026-08-27 — Un commit du 26/08 était resté impoussé, et un cinquième parcours pour `smoke.mjs`

**Ce qui a été trouvé en démarrant.** La branche locale portait déjà, non
poussé, le commit du 26/08 (« Le panneau Construire ne peut plus atteindre
que la première tour posée ») — `BACKLOG.md` et `JOURNAL.md` le documentaient
comme fait et vérifié, mais `origin/claude/bold-brown-q2g6c4` n'existait même
pas encore côté distant : la séance précédente s'est arrêtée avant le push,
ou pendant. Pas le piège du 22/08 (poussé sur la mauvaise branche) — ici rien
n'avait été poussé du tout. Poussé en premier (`git push -u origin
claude/bold-brown-q2g6c4`), puis vérifié avec le contrôle qui ne ment pas
(`git merge-base --is-ancestor <sha> origin/main`) : passé après quelques
dizaines de secondes, le commit du 26/08 est bien dans `main`. Rebranché
ensuite sur `origin/main` avant de commencer le travail du jour, comme prévu
par la consigne pour une branche déjà fusionnée.

**Choix de la tâche.** Toujours les trois mêmes cases bloquées en tête de
`BACKLOG.md` (équilibrage au ressenti, tour de la planète, deuxième
planète). Rejeu complet d'abord : `pnpm install` (`node_modules` absent),
`smoke.mjs` (4/4), `wave.mjs --check` (2/2), captures `--village`,
`--arsenal`, `--wave 9`, `--wide` — rien de cassé à l'écran. Repris ensuite le
point noté trois séances de suite (23/08, 25/08, 26/08) comme « prochaine
amélioration d'outillage possible » : `smoke.mjs` ne construit jamais un
second exemplaire d'un même bâtiment, donc ni la sélection par puce (fixée le
26/08) ni le bouton « déplacer » appliqué à une instance précise n'étaient
rejoués automatiquement — seule une vérification manuelle ad hoc, à refaire à
la main à chaque changement dans cette zone.

**Fait**

- `tools/game-check/smoke.mjs` : cinquième parcours, « deux tourelles +
  déplacer la seconde ». Sauvegarde avec `tourelle` (niveau 2) et
  `tourelle#2` (niveau 1) déjà posées à des positions bien séparées ;
  ouverture du panneau Construire, clic sur la puce n°2, vérification que
  `selectedBuilding` vaut bien `tourelle#2` (pas `tourelle`) ; clic sur
  « Déplacer ce bâtiment », vérification que `placingBuilding` vaut
  `tourelle#2` ; glissé-déposé sur un point valide, « Poser ici » ; puis
  vérification que la position de `tourelle#2` a changé, que celle de
  `tourelle` n'a pas bougé, et qu'aucun des deux niveaux n'a été altéré par le
  déplacement.
- Écarté un premier jeu de cibles de dépose copié tel quel du parcours n°4
  (`caméra tournée + pose`) : ce parcours pose un bâtiment neuf sur un village
  vide, le mien en a déjà deux — les mêmes coordonnées d'écran ne tombent pas
  forcément sur un point constructible. Voir « essayé sans succès ».

**Vérifié comment**

- `pnpm install` puis `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/smoke.mjs` : 5/5, le nouveau parcours inclus.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance ne touche à aucune mécanique de jeu.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert et
  comparé à la capture d'avant séance : identique — seul l'outil de test a
  changé, aucun fichier du jeu.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *Réutiliser telles quelles les cibles de dépose du parcours n°4*
  (`[160,600], [270,600], [215,650], [130,550], [300,550]`) pour déplacer une
  tourelle dans un village qui en a déjà deux. Échec systématique — aucune
  cible valide trouvée. Diagnostiqué avec un script ad hoc qui balaie une
  grille de points d'écran (pas de 40 px, 60 à 370 en x, 400 à 750 en y) et
  logue lesquels donnent `pendingPlacement.valid === true` : la sélection de
  la puce et le passage en mode « déplacer » fonctionnaient très bien dès le
  premier essai (`selectedBuilding`/`placingBuilding` corrects) — c'est
  uniquement la zone de dépose qui différait, le village n'étant pas vide
  comme dans le parcours n°4. Retenir : **les cibles de dépose d'un parcours
  ne se copient pas d'un parcours à l'autre dès que la scène de départ
  change** (bâtiments déjà posés, décor différent) — rebalayer une grille avec
  un script jetable plutôt que deviner à l'œil.

**Reste ouvert**

- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).
- Le parcours ajouté ne construit que deux exemplaires d'un seul bâtiment
  (tourelle). Les autres bâtiments à plusieurs exemplaires (mortier, cryo,
  tesla, hutte) partagent le même code de sélection dans `BuildSheet.tsx` et
  n'ont pas de raison de se comporter différemment, mais ce n'est pas prouvé
  par un test.

## 2026-08-26 — La 2e et la 3e tour d'un même type étaient injoignables depuis le panneau

**Choix de la tâche.** Toujours les trois mêmes cases non cochées en tête de
`BACKLOG.md` : « équilibrage du combat au ressenti » (vrai appareil requis,
12 séances de suite écartée depuis le 15/08), « faire le tour de la
planète » et « deuxième planète » (chantiers à part entière, notés comme
tels à chaque séance depuis le 22/08). Suivant la même consigne que le
25/08 : `pnpm install` (`node_modules` absent), rejeu — `smoke.mjs` (4/4),
`wave.mjs --check` (2/2), captures `--village`, `--arsenal`, `--wide`,
`--wave 9`, `--empty` — rien de visiblement cassé à l'écran. La branche
`claude/bold-brown-96vdd2` avait déjà été fusionnée dans `main` (la séance
du 25/08) ; redémarrée depuis `origin/main` avant de commencer, comme prévu
par la consigne pour ce cas.

**Fait**

- Trouvé en lisant `ui/BuildSheet.tsx`, à la suite de la même piste que le
  25/08 (les bâtiments à plusieurs exemplaires, ajoutés le 21/08 pour lever
  le cap d'une tourelle/hutte unique) : chaque ligne du panneau Construire
  calculait `firstPlacedId`, le **premier** exemplaire posé du type, et le
  bouton « Améliorer »/« Construire » de la ligne appelait toujours
  `selectBuilding(firstPlacedId)`. Avec deux ou trois tourelles construites,
  ce bouton ramenait systématiquement à la première : impossible d'ouvrir la
  fiche de la deuxième ou de la troisième depuis le panneau. Le seul chemin
  qui marchait était de taper directement le bâtiment dans la scène 3D
  (`scene/Buildings.tsx` sélectionne bien l'id exact de l'exemplaire tapé) —
  rien dans le panneau ne le suggérait.
- Confirmé avant de corriger avec un script Playwright ad hoc : sauvegarde à
  deux tourelles (`tourelle` niveau 2, `tourelle#2` niveau 1), ouverture du
  panneau, onglet Défense, clic sur « Améliorer » → `selectedBuilding` valait
  `tourelle`, jamais `tourelle#2`.
- `ui/BuildSheet.tsx` : remplacé `firstPlacedId` (un seul id) par `placedIds`
  (tous les exemplaires posés). Un seul exemplaire posé → bouton inchangé
  (« Améliorer »/« Construire », même libellé, même position). Plusieurs
  exemplaires posés → une puce numérotée par exemplaire (`①②③`, via
  `instanceNumber` déjà exporté par `gamedata.ts`), chacune sélectionnant son
  propre id et fermant le panneau ; le `title` de chaque puce précise le nom
  du bâtiment, son numéro et « améliorer » ou « construire » selon son
  niveau. La branche `!free && placedIds.length === 0` (le texte « Complet »)
  était déjà du code mort avant ce changement — impossible d'avoir zéro
  exemplaire posé et plus aucun de disponible en même temps — laissée telle
  quelle, migrée sans changer son comportement.

**Vérifié comment**

- `pnpm install` (nécessaire, `node_modules` absent) puis
  `pnpm run typecheck` (les 6 projets) : passe.
- Script Playwright ad hoc, après correctif, sauvegarde à **trois**
  tourelles (niveaux 2, 1, 0 — la troisième posée mais pas construite) :
  panneau ouvert, trois puces `1`/`2`/`3` sur la ligne Tourelle laser,
  `title` de la puce 3 confirmé (« Tourelle laser n°3 — construire »), clic
  sur la puce 2 → `selectedBuilding = 'tourelle#2'`, clic sur la puce 3 →
  `selectedBuilding = 'tourelle#3'`. Capture d'écran du panneau ouvert :
  trois puces lisibles sur la ligne Tourelle (3/3), les autres lignes à un
  seul exemplaire inchangées. Script jetable, non ajouté au dépôt.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (aucun des deux scénarios ne pose de second exemplaire).
- `node tools/game-check/smoke.mjs` : 4/4 — le scénario « tous les panneaux »
  ouvre déjà ce panneau (avec un seul exemplaire par type), rien de cassé
  sur le chemin à un seul bouton.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert et
  comparé à la capture d'avant séance : identique — le scénario `--village`
  ne pose que des exemplaires uniques, donc jamais les nouvelles puces.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté : la piste (bâtiments à plusieurs exemplaires, zone encore peu
  couverte par l'outillage) venait directement du « reste ouvert » du 25/08
  et du 23/08, pas de fausse piste explorée sur le code lui-même.

**Reste ouvert**

- Le scénario « tous les panneaux » de `smoke.mjs` ne construit qu'un seul
  exemplaire par type de bâtiment (`tourelle: 3`, jamais `tourelle#2`) : il
  n'aurait pas attrapé ce bug. Comme le parcours « déplacer un bâtiment »
  déjà signalé le 25/08, ajouter un second exemplaire construit dans ce
  scénario (ou un cinquième parcours dédié) attraperait ce genre de
  régression automatiquement — prochaine amélioration d'outillage possible.
- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).

## 2026-08-25 — L'anneau de portée pendant un déplacement mentait sur les tours améliorées

**Choix de la tâche.** Les trois cases non cochées de `BACKLOG.md` sont
toutes bloquées pour une séance normale : « équilibrage du combat au
ressenti » exige un vrai appareil (11 séances de suite écartée pour cette
raison depuis le 15/08), « faire le tour de la planète » et « deuxième
planète » sont explicitement notées comme des chantiers à part entière, pas
des tâches de séance. Suivant la consigne pour ce cas (jouer, trouver ce qui
cloche, l'ajouter au backlog, le traiter) : `pnpm install` (nécessaire,
`node_modules` absent), puis rejeu complet — `smoke.mjs` (4/4), `wave.mjs
--check` (2/2), captures `--village`, `--arsenal`, `--wave 9`, `--wide` —
rien de cassé à l'écran. Élargi la recherche à une lecture du code des zones
récemment stables (placement, déplacement de bâtiment) plutôt que de relire
une nouvelle fois le rendu, faute de piste visuelle.

**Fait**

- Trouvé en lisant `scene/Buildings.tsx` (`PlacementController`) : l'anneau
  vert/rouge qui prévisualise la portée d'une tour pendant sa pose lisait
  toujours `data.levels[0].turret.range` — la portée du **niveau 1**, quel
  que soit le niveau réel du bâtiment. Ça ne se voyait pas en construction
  neuve (le bâtiment est justement au niveau 1 à ce moment), mais le bouton
  « déplacer » (`BuildingPopup.tsx`) rappelle `startPlacing` sur un bâtiment
  **déjà construit et amélioré** : déplacer une tourelle laser de niveau 5
  affichait l'anneau du niveau 1 (portée 9,1) au lieu de sa vraie portée
  (12,0, +32 %). Le joueur choisit où reposer une tour améliorée en
  regardant un anneau qui ment sur ce qu'elle couvrira une fois reposée.
  `scene/Buildings.tsx` : `previewRange` lit maintenant le niveau courant du
  bâtiment (`buildingLevels[placingBuilding]`) via `turretStats(...)` si le
  bâtiment existe déjà (niveau > 0), et retombe sur `levels[0]` seulement
  pour une pose neuve (niveau 0, pas encore de stats).
- Vérifié que le filtre de collision entre bâtiments (`others`, même
  fichier) excluait déjà correctement le bâtiment en cours de déplacement de
  lui-même — ce n'était pas le bug, juste vérifié en passant en lisant le
  même bloc.

**Vérifié comment**

- Script Playwright ad hoc (`window.__villageStore`) : tourelle laser posée
  au niveau 5, `startPlacing('tourelle')`, capture d'écran avant/après
  correctif — l'anneau passe visiblement de la taille du niveau 1 à celle du
  niveau 5 (voir la capture, non gardée dans le dépôt). Confirmé aussi par
  lecture directe de `gamedata.ts` : tourelle niveau 1 → portée 9,1, niveau 5
  → 12,0.
- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (la portée affichée pendant la *pose* n'affecte pas la
  portée réelle utilisée en combat, qui passait déjà par `turretStats` au
  niveau courant ailleurs dans le fichier).
- `node tools/game-check/smoke.mjs` : 4/4, y compris le parcours « caméra
  tournée + pose » qui exerce `PlacementController`.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert et
  comparé à la capture d'avant séance : aucune différence, le correctif ne
  touche que l'anneau affiché pendant la pose, jamais rendu sur cette
  capture (aucun bâtiment en cours de déplacement).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté : le bug a été trouvé du premier coup en lisant le code du
  bouton « déplacer » (jamais couvert par `smoke.mjs`, déjà noté comme angle
  mort le 23/08), pas de fausse piste explorée.

**Reste ouvert**

- Le parcours « déplacer un bâtiment » n'est toujours pas dans
  `smoke.mjs` — il aurait attrapé ce bug automatiquement. Noté le 23/08 déjà,
  toujours pas fait : ajouter un cinquième scénario qui construit une tour à
  haut niveau, la déplace, et vérifie par exemple que `pendingPlacement`
  reste cohérent, serait la prochaine amélioration d'outillage si une séance
  s'y prête.
- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).

## 2026-08-24 — Portées des tours recalibrées après l'agrandissement du plateau

**Choix de la tâche.** Toujours une seule case non cochée en tête de
`BACKLOG.md`, « équilibrage du combat au ressenti » — écartée pour la même
raison que les 9 séances précédentes depuis le 15/08 : elle exige un jugement
de ressenti/FPS sur un vrai appareil, explicitement hors de portée de cet
agent (le rendu logiciel de cette machine tourne à quelques images par
seconde). Les deux autres cases non cochées (« faire le tour de la
planète », « deuxième planète ») restent, comme noté à chaque séance depuis
le 22/08, une refonte moteur et une fonctionnalité neuve — pas une tâche de
séance normale.

Descendu au « reste ouvert » le plus récent (JOURNAL.md du 23/08) : « Portée
des tours et vitesse du héros pas recalibrées » depuis que `WORLD_RADIUS` est
passé de 14 à 16. C'est un point isolé, purement numérique, et directement
mesurable (contrairement au ressenti) — dans le même esprit que les
recalibrages du 20/08 et du 22/08.

**Fait**

- `gamedata.ts` : les portées des quatre tours (laser, mortier, cryo, tesla,
  tous niveaux) sont multipliées par 16/14 (≈ ×1,143), le ratio exact de
  l'agrandissement du plateau du 23/08. Objectif : leur rendre la même part
  du plateau qu'elles couvraient avant l'agrandissement, pas les buffer — un
  correctif d'un effet de bord non voulu, pas une décision d'équilibrage.
  Pour le cryo, `splash` (le rayon réel de la bulle de ralentissement,
  vérifié dans `Buildings.tsx` — c'est lui qui trace l'anneau au sol et fait
  le test de distance, `range` n'est pas utilisé pour ce mode) valait déjà
  exactement `range` avant ce changement ; les deux ont été montés ensemble
  pour rester égaux. Le texte d'effet du cryo (« Ralentit de X % dans un
  rayon de N ») mis à jour avec les nouveaux chiffres.
- **`HERO_RANGE` et `HERO_DPS` (`Hero.tsx`) volontairement pas touchés**,
  bien qu'ils souffrent du même effet de bord géométrique : ce sont
  exactement les deux constantes nommées dans la case « équilibrage du
  combat au ressenti » du backlog, réservées à un jugement sur un vrai
  appareil. Les toucher ici aurait anticipé cette case sans l'observation
  qu'elle demande. La vitesse de déplacement du héros (`SPEED` dans
  `Hero.tsx`) non plus, pour la même raison de prudence — la note du 23/08
  la groupait avec la portée des tours mais elle relève du ressenti de
  déplacement, pas d'une simple correction de couverture.

**Vérifié comment**

- `pnpm install` (nécessaire, `node_modules` absent au démarrage de la
  séance) puis `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (les deux scénarios utilisent des positions et niveaux qui
  restent valides quelle que soit la portée).
- `node tools/game-check/smoke.mjs` : 4/4 parcours OK.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png` et
  `--arsenal`, ouverts : rien qui clippe ni ne se chevauche sur le plateau
  agrandi, les anneaux de portée des tours restent lisibles.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` :
  5/5 — cette séance n'a pas touché `src/game/characters/`.
- Recherché (`grep`) les anciennes valeurs de portée en dur ailleurs dans le
  dépôt (tools, docs, autres artefacts) : aucune, seul `gamedata.ts` les
  portait.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance côté implémentation — la tâche était déjà bornée
  par le « reste ouvert » du 23/08, pas de fausse piste explorée.

**Reste ouvert**

- **`HERO_RANGE`, `HERO_DPS` et `SPEED` du héros** toujours pas recalibrés
  pour le plateau agrandi — délibérément, voir ci-dessus. Si Allonzo confirme
  sur un vrai appareil que le combat/déplacement se sent clairsemé, ce sont
  les trois constantes à revoir dans `Hero.tsx`, avec le même ratio (×16/14)
  comme point de départ si aucune autre mesure n'est disponible.
- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).

## 2026-08-23 — Le plateau central s'agrandit

**Choix de la tâche.** Une seule case non cochée en tête de `BACKLOG.md`,
« équilibrage du combat au ressenti » — écartée pour la même raison que
toutes les séances depuis le 15/08 (9 fois de suite maintenant) : elle exige
un jugement de FPS/ressenti sur un vrai appareil, hors de portée de cet
agent, et ni `shot.mjs` ni `wave.mjs` ne mesurent ça. Avant de descendre à
« agrandir la zone jouable » (2e entrée ouverte, notée deux fois comme
« demande de reprendre ensemble caméra, vitesse du héros et portée des
tours, toute une séance »), j'ai rejoué le jeu en entier — `smoke.mjs`,
`wave.mjs --check`, captures village/wide/empty/arsenal/vague 9, audit du
kit de personnages, lecture des `useFrame` à la recherche d'allocations, et
un test de bout en bout du bouton « déplacer un bâtiment » (jamais couvert
par `smoke.mjs`) — sans rien trouver de cassé à corriger à la place. Les
deux autres entrées ouvertes (« faire le tour de la planète », « deuxième
planète ») sont explicitement hors périmètre : refonte de moteur ou
fonctionnalité neuve, pas une tâche de séance.

**Ce qui a changé la donne.** Plutôt que de prendre pour argent comptant la
note « il faut reprendre caméra + vitesse + portée ensemble », j'ai relu le
code : `scene/Camera.tsx` suit le héros à un décalage fixe (13 unités
derrière, damping independant de la cadence) — **elle ne dépend pas de
`WORLD_RADIUS`**, contrairement à ce que la note laissait supposer. Le
décor (`world.ts`, `buildScatter`) se répartit déjà entre `WORLD_RADIUS -
0.5` et le bord, donc il regénère sa disposition automatiquement à toute
taille. `PLATEAU_THETA` (la courbure visible au bord) se recalcule aussi
tout seul. Le seul vrai plafond dur est `PLANET_RADIUS` (26) et les
positions figées des cœurs/gisements de zone dans `zones.ts` (18 et 17,5) :
`WORLD_RADIUS` doit rester nettement en dessous pour ne pas les chevaucher.

**Fait**

- `world.ts` : `WORLD_RADIUS` porté de 14 à **16** (+31 % de surface au sol,
  (16/14)² ). Choisi pour garder une marge confortable (2 unités) sous les
  positions de cœur/gisement de zone les plus proches (18, 17,5), plutôt que
  pousser jusqu'à leur limite. Commentaires mis à jour (chute au bord :
  ≈ 5,5 unités, pente 38° au lieu de 33°).
- `zones.ts` : commentaire de tête mis à jour (14 → 16). Aucune constante
  de zone touchée — `ZONE_OUTER_RADIUS` (22) et les positions de secteur
  restent valides sans modification, elles étaient déjà calibrées avec une
  marge suffisante au-delà de 16.
- **Rien touché à la caméra, à la vitesse du héros ni à la portée des
  tours** — voir « reste ouvert ».
- `tools/game-check/smoke.mjs` : le scénario « caméra tournée + pose »
  utilisait un point d'écran fixe pour poser une tourelle. Le décor étant
  généré avec une graine fixe mais une plage de rayon dépendante de
  `WORLD_RADIUS`, agrandir le plateau redistribue toutes les positions de
  décor — ce point précis est tombé sur un rocher qui n'y était pas avant
  (confirmé via `checkPlacement` : `reason: 'decor'`, pas une régression de
  logique). Corrigé en essayant une poignée de cibles proches jusqu'à en
  trouver une valide, au lieu de dépendre d'un seul pixel qui marchait par
  chance — le scénario reste aussi strict (échoue si aucune des cibles ne
  fonctionne), juste plus robuste à un décor qui bouge.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (les scénarios utilisent les positions historiques de
  bâtiment, proches du centre, non affectées par le rayon du plateau).
- `node tools/game-check/smoke.mjs` : 4/4 parcours OK (le 4e a d'abord
  échoué avec le point d'écran fixe, corrigé — voir ci-dessus, puis revérifié
  au vert).
- `node tools/game-check/shot.mjs --village` et `--wide`, ouverts : le
  plateau est visiblement plus spacieux, plus de décor visible avant
  d'atteindre l'anneau du bord, courbure un peu plus marquée mais rien qui
  clippe ni qui se chevauche. Comparé aux captures d'avant changement.
- Un script Playwright ad hoc a confirmé que le bouton « déplacer un
  bâtiment » fonctionne toujours de bout en bout (position mise à jour,
  niveau conservé, aucune erreur console) — ce chemin n'est couvert par
  aucun des outils standard et n'avait pas été retesté depuis son ajout le
  17/08, malgré les changements de placement, de zones et de caméra depuis.
  Script jetable, non ajouté au dépôt.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *Reproduire l'échec du 4e scénario de `smoke.mjs` en supposant une
  régression de logique de placement* — écarté après avoir demandé la
  raison exacte à `window.__villagePlacement.check(...)` :
  `{ valid: false, reason: 'decor' }`. Ce n'était pas un bug, juste un point
  d'écran fixe devenu malchanceux parce que la plage du décor dépend de
  `WORLD_RADIUS`. **Pour ce genre d'échec, toujours interroger
  `window.__villagePlacement.check` avec les coordonnées en cause avant de
  chercher plus loin — ça donne la raison exacte en un appel, au lieu de
  deviner.**
- Pas tenté d'agrandir jusqu'à la limite dure (`WORLD_RADIUS` proche de 18,
  où les positions de cœur de zone commencent) : gardé une marge de 2
  unités par prudence, sans mesure formelle de ce que cette marge doit
  valoir. Si Allonzo veut pousser plus loin, les cœurs de zone (`zones.ts`,
  `corePos`) et leurs gisements devront être redéplacés en même temps.

**Reste ouvert**

- **Portée des tours et vitesse du héros pas recalibrées.** Le plateau est
  16 % plus large en rayon (14 → 16) ; les tours et le héros gardent leur
  portée d'avant. Sur un plateau vide, ça laisse un peu plus de terrain hors
  de portée qu'avant. C'est délibérément laissé de côté — la note d'origine
  avait raison de vouloir prudence ici, seule la partie caméra était un faux
  problème. Si Allonzo trouve le jeu trop clairsemé sur le plateau agrandi,
  revoir `HERO_RANGE`/`gamedata.ts` (portées de tour) directement.
- Toujours ouvert (voir `BACKLOG.md`) : équilibrage du combat au ressenti
  (vrai appareil requis), faire le tour de la planète (refonte moteur),
  deuxième planète (fonctionnalité neuve).


## 2026-08-22 — Placement au doigt, textes du tutoriel désynchronisés

Nouveau retour de playtest d'Allonzo. Même cadre : pas de moteur, pas de
réorganisation des `.md`, pas de scripts d'agent, et **travail poussé par
lots** pour que rien ne soit perdu et que la routine de 2 h trouve un dépôt
propre.

### Le piège qui a mangé cinq poussées de suite

**`git push origin <branche>` pousse la branche locale, pas `HEAD`.** Évident
écrit comme ça, invisible en pratique — et il n'y a eu aucun message d'erreur,
nulle part.

Ce qui s'est passé : en resynchronisant en début de séance j'ai fait
`git checkout main` puis `git reset --hard origin/main`. Les cinq lots ont donc
été commités **sur `main` en local**, pendant que la branche
`claude/tower-defense-sprint-96lzf6` restait sur le commit de la veille. Chaque
`git push -u origin claude/…` poussait cette branche-là, inchangée. Le workflow
d'auto-fusion se déclenchait, refusionnait un commit déjà dans `main`,
concluait **« success »**, et supprimait la branche. Cinq fois. Le jeu déployé
n'a pas bougé d'un octet pendant deux heures de travail.

Trois choses trompent, et il faut les connaître :

1. `git log --oneline -1` juste après un commit montre bien le nouveau commit —
   mais c'est celui de la branche courante, qui n'est pas celle qu'on pousse.
2. `git push` répond `* [new branch]` avec un air de succès complet : la
   branche *est* créée, elle porte simplement le mauvais commit.
3. Le workflow rapporte `conclusion: success`. Il n'a rien fait de faux : on
   lui a demandé de fusionner un commit déjà fusionné.

**Le seul contrôle qui ne ment pas**, après chaque poussée :

```
git merge-base --is-ancestor "$(git rev-parse HEAD)" origin/main
```

Il faut qu'il finisse par répondre vrai. C'est lui qui a fini par lever le
lièvre — après avoir tourné dix minutes dans le vide, ce qui est précisément le
signal. Ne jamais conclure d'une poussée réussie ; conclure de ce test.

**Et la règle en amont :** rester sur la branche désignée. Pour se
resynchroniser sans la quitter :

```
git fetch origin main && git reset --hard origin/main   # depuis claude/…
```

plutôt que `git checkout main`. On travaille alors toujours sur la branche
qu'on poussera.

### Lot 1 — deux bugs de fond

**Le placement des bâtiments au doigt.** « Sur mon iPhone 13, quand ce n'est
pas des bâtiments de défense, la sensibilité de placement est un peu galère. »

Rien dans le code ne traitait les défenses différemment — la différence était
ailleurs. La pose se faisait au `pointerdown` : le bâtiment atterrissait au
premier contact, sans qu'on ait jamais vu le fantôme. Sur téléphone il n'y a
pas de survol avant le tap, et le pouce couvre à peu près un centimètre carré
d'écran, soit exactement l'anneau au sol. **Les tours semblaient plus faciles
parce que leur cercle de portée dépassait de la main** ; c'était le seul retour
visuel qui survivait au doigt.

Deux corrections : le geste passe en deux temps — on glisse pour viser, on
relâche, un bouton « Poser ici » confirme (et « Annuler » revient) — et le
fantôme gagne un mât vertical de trois unités surmonté d'un cristal, visible
au-dessus de la main quelle que soit la taille du bâtiment. Le point visé n'est
écrit dans le magasin qu'au relâchement : le suivi du doigt reste impératif,
une seule écriture par geste.

Joué dans un navigateur : glisser puis relâcher ne pose rien et publie le point
(−1,8 ; 4,0) marqué valide ; « Poser ici » fait passer le compte de bâtiments
de 0 à 1.

**Le tutoriel désignait une couleur qui n'existe plus.** Une carte disait
« touchez l'icône orange, tout en bas ». La rangée de pastilles avait été
remplacée par un bouton « Construire » lors de la refonte du panneau, et ce
bouton clignote en magenta depuis le sprint précédent : le joueur cherchait une
couleur absente, au milieu d'une carte elle-même magenta.

Le texte corrigé, mais surtout **une règle posée** : le tutoriel ne nomme plus
jamais une couleur, il désigne par le libellé exact et le coin de l'écran. Une
couleur se change en une ligne dans un thème, un libellé et une position non —
c'est ce qui rend le tutoriel insensible aux prochaines refontes. L'étape 2
passe de trois à cinq cartes, et suit maintenant le vrai parcours : Construire
→ onglet Production → Placer → viser → payer. La ligne de la hutte clignote
dans la feuille pendant cette étape, et la feuille s'ouvre directement sur
l'onglet où elle se trouve.

## 2026-08-22 — Coûts en boulons du début de partie rabotés

**Choix de la tâche.** Le backlog n'a qu'une seule entrée non cochée dans la
liste principale, « Régler l'équilibrage du combat au ressenti » — écartée
pour la même raison que toutes les séances depuis le 15/08 (15/08, 18/08,
19/08, 20/08, 21/08 × 2) : elle exige un jugement « au ressenti » sur un vrai
appareil, hors de portée de cet agent, et ni `shot.mjs` ni `wave.mjs` ne
mesurent le ressenti ni les performances. Descendu à la section « Reste
ouvert » du sprint du 21/08 : deux entrées, « agrandir la zone jouable » et
« revoir les coûts en boulons du début de partie ». La première est
explicitement documentée dans le journal du 21/08 comme demandant de
reprendre ensemble caméra, vitesse du héros et portée des tours — trop large
et trop risqué pour une séance normale. La seconde est un point isolé,
purement numérique (des coûts dans `gamedata.ts`) et directement mesurable en
conditions réelles, dans le même esprit que le buff de production du 20/08 :
choisie.

**Fait**

- `gamedata.ts` : le coût en boulons du **niveau 1** (le déblocage) de chaque
  bâtiment est rabaissé d'environ 40 %, arrondi. Rien d'autre ne bouge —
  niveaux 2 et plus, production passive, coûts en matière floue/énergie de
  rire — pour garder la pente qui ralentit ensuite (la demande d'Allonzo,
  « ultra-rapide au début puis progressif », modèle Clash of Clans). La hutte
  (50) n'a pas été touchée : c'est déjà le premier geste de la partie, payable
  avec les 50 boulons de départ.

  | bâtiment | avant | après |
  |---|---|---|
  | ferme | 150 | 90 |
  | bar | 250 | 150 |
  | antenne | 600 | 350 |
  | marché | 1000 | 600 |
  | tourelle laser | 300 | 180 |
  | mortier | 700 | 420 |
  | cryo | 900 | 540 |
  | tesla | 1200 | 720 |

- Vérifié qu'aucun autre fichier ne référence ces valeurs en dur (recherche
  `boulons: <ancienne valeur>` sur tout le dépôt, hors `node_modules`) : les
  seuls autres résultats sont des niveaux 2+ non concernés et une formule sans
  rapport dans `hero.ts`.

**Vérifié comment**

- `pnpm install` (nécessaire, `node_modules` absent au démarrage de la
  séance) puis `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé (le scénario `--tourelle` part avec des ressources déjà
  hautes, insensible au coût de niveau 1).
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression sur les six bâtiments (changement de données pures, pas
  de rendu touché).
- **Le gain réel, mesuré en conditions réelles** (aucune des deux commandes
  standard ne mesure un temps d'attente) : script Playwright ad hoc
  réutilisant `openGame`/`makeSave`/`serveStatic` de `lib.mjs`, partie neuve
  (50 boulons, aucun bâtiment), hutte bâtie via `window.__villageStore`
  (exposé depuis le sprint du 21/08), puis lecture de `localStorage` toutes
  les 3 s. Le nouveau coût de la tourelle (180) est devenu payable à
  **t = 45,1 s**, contre ~75 s attendus pour l'ancien coût (300) à la même
  cadence de production (4 boulons/s) — l'écart mesuré colle exactement au
  calcul (300−180)/4 = 30 s de moins. Script jetable, non ajouté au dépôt.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance côté implémentation : la cause était déjà
  identifiée dans le backlog lui-même (« ce sont les coûts qui n'ont pas été
  retouchés »), pas de fausse piste sur le code.
- Envisagé de baisser aussi les coûts en matière floue/énergie de rire des
  tours de niveau 1, pour aller plus loin dans l'esprit de la demande. Écarté
  : la tâche du backlog dit explicitement « les coûts **en boulons** », et la
  matière floue/l'énergie de rire ont leur propre boucle (déblayage de décor,
  Ferme, Marché) déjà réglée lors du sprint du 21/08 — les retoucher ici
  aurait débordé du périmètre d'une seule tâche.

**Reste ouvert**

- Voir `BACKLOG.md` : équilibrage du combat (nécessite un vrai appareil), et
  agrandir la zone jouable (`WORLD_RADIUS` reste à 14 — demande de reprendre
  ensemble caméra, vitesse du héros et portée des tours, une séance à elle
  seule).
- Les coûts abaissés sont un premier chiffre raisonnable (~40 %, uniforme),
  pas calibré finement bâtiment par bâtiment : si Allonzo le trouve encore
  trop lent (ou trop rapide) une fois testé, resserrer `gamedata.ts`
  directement, c'est la seule source de vérité.

### Lot 2 — annexer un secteur change enfin quelque chose

« On les achète et y a rien à faire après. » C'était exact : un secteur annexé
n'apportait que du terrain constructible, ce qui ne se ressent pas.

Chaque zone porte maintenant **un effet permanent chiffré** et **son propre
gisement** :

| secteur | effet permanent | gisement |
|---|---|---|
| Plaines de Cendre | toutes les tours +20 % de dégâts | boulons, +30 / 6 s |
| Toundra de Givre | tous les monstres 12 % plus lents | matière floue, +3 / 16 s |
| Jungle de Spores | deux Chasseurs spatiaux de plus | matière floue, +5 / 13 s |
| Dunes Dorées | butin de vague +30 % | énergie de rire, +3 / 20 s |

Un seul effet par zone, dicible en une ligne sur la fiche — et la fiche
l'annonce **avant** l'achat, avec le gisement. Les deux ressources rares
reviennent par là : les gisements du plateau ont été volontairement ralentis au
sprint précédent, les secteurs sont la nouvelle voie d'approvisionnement. Ça
donne aussi une raison d'aller marcher là-bas, ce qui manquait complètement.

Tout passe par une seule fonction, `zoneEffects(unlocked)`, lue par les tours,
les monstres, le calcul de butin et les chasseurs. Sans secteur annexé, tous
les multiplicateurs valent 1 : une partie neuve et les outils de vérification
se comportent exactement comme avant.

**La deuxième planète.** Le panneau disait « à venir — annexez les quatre
secteurs et l'empire s'étendra plus loin », ce qui se lisait comme une
fonctionnalité verrouillée qu'on cherche ensuite à débloquer. Reformulé sans
ambiguïté : « pas encore là — elle n'existe pas encore dans le jeu, c'est la
prochaine étape prévue ». Mieux vaut une promesse datée qu'une fausse serrure.

Vérifié dans un navigateur : la fiche des Cendres annonce bien « +20 % de
dégâts » et son gisement de boulons ; les quatre secteurs s'annexent ; le héros
trouve un gisement sur place.


### Lot 3 — l'entrée en combat s'annonce, et l'écran se dévoile par paliers

**L'annonce de vague** (`ui/WaveIntro.tsx`). Le passage en combat ne se voyait
qu'à un changement de panneau en bas à droite : on lançait une vague sans le
remarquer, et les monstres tombaient sur un joueur encore en train de bâtir.
Deux lames rouges balaient l'écran en sens inverse, « ATTAQUE — VAGUE 7 » et la
composition annoncée, une seconde et demie. Ça ne bloque rien
(`pointer-events-none`) : on peut déjà courir se placer pendant que ça défile,
ce qui est précisément le bon réflexe. Le déclencheur est le passage de
`waveActive` à vrai, pas le clic du bouton — une vague lancée autrement
s'annonce pareil.

**L'interface se dévoile au fil des niveaux** (`hudTiers.ts`). « Pendant les
vagues c'est un peu le bordel, on ne comprend pas ce qui se passe ; il faudrait
une solution progressive. » Tout arrivait dès la première vague : chiffres de
dégâts, enchaînements, flèches de menace, bandeaux de niveau, gains de
ressources. Chacun aide isolément ; les cinq ensemble sur un écran de téléphone
se neutralisent.

Ils s'allument maintenant l'un après l'autre — chiffres de dégâts au niveau 3,
flèches de menace au 4, compteur d'enchaînement au 6. Les deux premières vagues
ne montrent que l'objectif, l'état du noyau et le nombre de monstres restants.
Le déblocage est annoncé **dans la carte de montée de niveau**, au moment même
où il tombe : pas une notification de plus à absorber.

Et une redondance supprimée : l'enchaînement s'affichait à la fois en gros
au-dessus du cadavre et dans le HUD. Deux fois la même information, au moment
où l'écran en a le moins besoin. Seul le compteur du HUD reste.


### Lot 4 — les personnages ont enfin un portrait

« Sur certains aperçus de bâtiment on pourrait avoir des aperçus des
personnages plus détaillés, un peu à la Clash of Clans. » Les fiches ne
montraient qu'une icône SVG plate, alors que tout le jeu est bâti autour de ses
personnages et qu'on ne les voyait jamais de près.

`ui/CharacterPortrait.tsx` rend un `ToonHumanoid` dans un petit canevas, en
rotation lente — une figurine. La fiche d'un bâtiment montre son occupant (le
Bar montre un Chasseur spatial : c'est lui qu'il recrute), et la fiche du
commandant montre le héros.

**Un second contexte WebGL, avec une règle.** Les navigateurs mobiles n'en
tolèrent qu'une poignée. Il n'y en a donc jamais qu'un à la fois, monté avec la
fiche et démonté avec elle — vérifié dans un navigateur : 2 canevas fiche
ouverte, 1 après fermeture. Une galerie de portraits côte à côte ferait sauter
la limite ; ne pas généraliser sans y penser.

**Deux corrections de cadrage, trouvées à l'écran.** Le rig est construit les
pieds à l'origine : un cadrage centré sur zéro met le personnage dans la moitié
basse et lui coupe la tête. Et les `CharacterDef` portent des échelles de 0,56
(Fileur) à 1,05 (Colosse), pensées pour la scène — telles quelles, un portrait
sur deux sortait minuscule. Le portrait normalise donc l'échelle : leur taille
relative se lit dans le jeu, pas dans une vignette de 84 pixels.

Au passage, la table « quel villageois habite quel bâtiment » a quitté
`scene/Villagers.tsx` pour `gamedata.ts` : l'interface en a besoin autant que
la scène, et il n'y a pas de raison qu'elle importe un module de scène pour
lire une correspondance.


### Lot 5 — le bord du monde est expliqué, la face cachée existe

« On voit encore les limites de la sphère : quand on a tous les territoires, on
ne peut pas en faire le tour quand même. »

**Ce qui n'a pas été fait, et pourquoi.** Faire réellement le tour demande de
déplacer le héros en coordonnées sphériques. Tout le jeu raisonne en (x, z)
plat — mouvement, portées, ciblage des tours, validation de placement,
`enemyPositions` — et au-delà de l'équateur la projection cesse d'être
bijective : deux points de la sphère tombent sur le même (x, z). Ce n'est pas
de l'habillage, c'est le moteur, et c'est explicitement hors du cadre posé par
Allonzo. Noté dans `BACKLOG.md` pour ce que ça vaut.

**Ce qui était traitable.** La limite était un mur invisible au milieu d'un
terrain qui continuait : on s'arrêtait sans savoir pourquoi. Elle est
maintenant expliquée par le décor — une faille circulaire sombre, une crête de
soixante-quatre éclats de roche déchiquetés, et un voile de tempête en rotation
lente. On s'arrête parce qu'on voit pourquoi.

Et la face opposée n'est plus une coque de roche uniforme : calotte polaire,
mers gelées, cratères et massifs, répartis de façon déterministe sur toute la
calotte sud. De loin, la planète a l'air entière, et la zone jouable ressemble
à une région d'un monde plutôt qu'à un disque découpé. Tout est décoratif —
aucune collision, la limite reste celle de `maxRadiusAt`.

Deux refs mortes retirées au passage dans `PlacementController` (`validRef`,
`hasPointRef`) : elles étaient écrites et plus jamais lues depuis que la
validité passe par `pendingPlacement`.


### Lot 6 — la revue de bugs demandée, et un outil pour la rejouer

« Le jeu mérite une review de bugs et de petits réglages d'optimisation. »

**Un vrai bug trouvé, dans mon propre code du jour.** `zoneEffects(unlocked)`
rendait un objet neuf à chaque appel, et elle est appelée **par monstre et par
tour, à chaque image** : c'est elle qui décide de la vitesse des uns et des
dégâts des autres. Une vingtaine de monstres et une poignée de tours, ça fait
près de deux mille allocations par seconde en pleine vague — exactement ce que
proscrit `.agents/memory/r3f-game-perf.md`, introduit par le lot 2 quelques
heures plus tôt. `unlockedZones` étant une référence stable dans le magasin,
une comparaison d'identité suffit à mettre le résultat en cache ; il l'est
désormais, ainsi que `unlockedZoneNodes`, appelée à chaque mouvement du doigt
pendant une pose.

Balayage systématique des fichiers touchés dans la journée à la recherche de
`new THREE.*`, `.map()` et `.filter()` à l'intérieur d'un `useFrame` : plus
rien après ce correctif.

**Et un outil pour que la revue soit rejouable** : `tools/game-check/smoke.mjs`.
`wave.mjs --check` protège le cœur du jeu, `shot.mjs` montre une image — mais
ni l'un ni l'autre n'ouvre un panneau, ne tourne la caméra, ne pose un bâtiment
ni ne déclenche un pouvoir. La moitié du jeu n'était jamais exécutée entre deux
séances. Le script joue quatre parcours dans un vrai navigateur et sort en 1 à
la première erreur console :

```
node tools/game-check/smoke.mjs
OK    partie neuve + tutoriel
OK    tous les panneaux
OK    vague 12 + zones + pouvoirs
OK    caméra tournée + pose
```

Les parcours désignent les boutons par leur libellé. C'est fragile par
construction, et c'est l'intérêt : renommer « Poser ici » sans y penser fait
échouer le test plutôt que casser le jeu en silence.

Note : `tools/game-check/README.md` ne mentionne pas ce nouvel outil, ni les
options `--arsenal` et `--wave` ajoutées la veille. La consigne d'Allonzo est
de ne pas toucher aux fichiers `.md` hors journal et backlog, donc la
documentation vit dans l'en-tête de chaque script. À reprendre le jour où la
consigne se lève.


---

## 2026-08-21 (sprint 2) — Freeze de vague, son, cristal lisible, tuto en magenta

Second sprint ouvert par Allonzo sur son forfait, à partir d'un retour de
playtest. Mêmes garde-fous : pas de moteur, pas de réorganisation des `.md`,
pas de scripts d'agent. **Travail poussé par lots** — chaque lot vérifié et
fusionné dès qu'il tient debout, pour que rien ne soit perdu si la séance
s'arrête en route.

### Lot 1 — technique et lisibilité

**Le gel de début de vague, mesuré et corrigé.** Cause principale trouvée :
chaque monstre portait une `pointLight`. Three.js **recompile tous les
matériaux de la scène dès que le nombre de lumières change** — vingt monstres
qui apparaissent, c'est vingt recompilations complètes du village, du sol et de
la planète dans la même image. Remplacées par un disque additif au sol : même
lueur, zéro lumière. Deux autres coûts retirés au passage : les barres de vie
passaient par un `<Html>` de drei (un nœud DOM et un portail React par monstre
blessé, montés et démontés en plein combat) — ce sont maintenant deux quads
posés au sol ; et le montage des monstres est étalé (six d'un coup, puis quatre
toutes les 120 ms), ce qui répartit la création des rigs sur plusieurs images.
Le seuil de six laisse les vagues 1 et 2 passer en une fois, donc le scénario
de `wave.mjs --check` est inchangé.

Mesuré avec une sonde `requestAnimationFrame`, même machine, même sauvegarde,
vague 11 (23 monstres), rendu logiciel :

| | pire image au repos | pire image au lancement |
|---|---|---|
| avant | 673 ms | **2184 ms** |
| après | 737 ms | **719 ms** |

Le pic a disparu : le lancement coûte désormais exactement une image normale.

**Le son.** Il n'était pas cassé — sonde en place, contexte `running`,
oscillateurs bien créés. Il était **trop faible et trop rare** : volume général
à 0.32, et rien entre deux tirs. Volume porté à 0.62 avec tous les effets
relevés en proportion, et surtout une nappe musicale continue synthétisée qui
bascule entre calme et combat. Le déverrouillage était branché `{ once: true }`
sur un seul geste : si celui-là tombait au mauvais moment, le jeu restait muet
toute la session sans rien pour le dire. Il réessaie maintenant à chaque geste,
en capture. Réactiver le son joue deux notes de confirmation.

**Le didacticiel passe au magenta** (`ui/tutorialTheme.ts`). Il était ambre,
comme le bouton de vague, la barre d'XP, la carte de montée de niveau et le
fanion de niveau maximum : un clignotement de plus dans cette teinte ne disait
plus « regardez ici ». Le magenta n'est utilisé par aucune ressource, aucun
bâtiment, aucun monstre — tout ce qui clignote en magenta appartient au
tutoriel.

**Le cristal s'explique.** « On ne comprend pas pourquoi l'anneau diminue,
pourquoi il devient rouge ou bleu, ni s'il se régénère. » Trois causes, trois
corrections : l'anneau porte son nom et ses chiffres au-dessus de lui ; il suit
le code vert → ambre → rouge au lieu du cyan-puis-rouge (le cyan est l'identité
du cristal, pas sa santé, et « plein » paraissait « allumé ») ; et hors combat
l'étiquette rappelle « réparé avant chaque vague », avec une pulsation verte au
moment où il repasse à 100 %.

**Nerf de la hutte** sur ses deux derniers niveaux seulement (14 → 11 et
24 → 16 boulons/seconde, niveau 5 renchéri de 2000 à 2600). Trois huttes de
niveau 5 rapportaient 72 boulons/seconde, de quoi payer une tourelle toutes les
quatre secondes. Les niveaux 1 à 3 ne bougent pas : c'est le début de partie,
et le buff du 20/08 répondait à un vrai problème.

### Lot 5 — la grille de placement s'assouplit, mesures à l'appui

Dernier point bien défini du backlog, demandé deux fois : « le placement des
bâtiments est trop rigide, revoir la taille des colliders ».

Le placement imposait un écart fixe de **3,4 unités entre deux centres**, quel
que soit le gabarit : une antenne — un mât de 0,5 de rayon — réservait autant
de terrain qu'un marché de 2,2 de large. Chaque bâtiment porte maintenant son
`footprint` dans `gamedata.ts`, mesuré sur sa géométrie (1,1 pour l'antenne,
1,6 pour la hutte et le marché), et deux bâtiments se gênent si la distance de
leurs centres est sous **la somme de leurs deux rayons**.

Le socle octogonal coloré est dessiné à ce rayon exactement, et il est sorti du
groupe mis à l'échelle : **l'anneau qu'on voit au sol est l'encombrement réel**.
Avant, il avait un rayon fixe qui grandissait avec le niveau et ne
correspondait à rien de vérifiable.

**Mesuré, pas supposé.** `window.__villagePlacement` expose les règles pour
que les outils puissent les compter. Plateau échantillonné au quart d'unité
avec les six bâtiments du scénario `--village` posés, emplacements valides :

| bâtiment | rayon | valides | vs ancienne règle |
|---|---|---|---|
| antenne | 1,10 | 1787 | **+192 %** |
| tourelle / cryo | 1,15 | 1677 | +174 % |
| tesla | 1,20 | 1571 | +157 % |
| mortier | 1,25 | 1452 | +137 % |
| ferme | 1,35 | 1231 | +101 % |
| bar | 1,45 | 1025 | +67 % |
| hutte / marché | 1,60 | 779 | +27 % |
| *(ancienne règle, écart fixe 3,4)* | — | *612* | — |

**Le premier essai était un échange, pas un assouplissement.** En appliquant le
gabarit entier au décor (`o.r + footprint`), l'antenne gagnait +92 % mais la
hutte **perdait 45 %** : l'ancienne marge fixe de 1,2 unité autour du décor
était calibrée pour le plus large des bâtiments. D'où `DECOR_CLEARANCE = 0.75`,
choisi pour que `1.6 × 0.75 = 1.2` — la hutte et le marché gardent exactement
le dégagement qu'ils avaient, et tout ce qui est plus étroit en gagne. La
condition était que personne ne perde de place.

**Attention en relisant une mesure** : l'émulation de l'« ancienne règle » doit
être recalibrée quand la formule change. Après l'ajout de `DECOR_CLEARANCE`, ma
ligne de référence est passée de 596 à 1150 emplacements sans que la règle
d'avant ait bougé d'un pouce — la comparaison ne voulait plus rien dire. Les
bons paramètres de l'émulation sont `footprint = 1.6` et voisins à `1.8`.

### Un piège de la boucle d'auto-fusion, découvert en poussant

**Ne pas repousser sur la même branche tant que la fusion précédente n'a pas
fini.** Deux poussées rapprochées se font la course : `auto-merge.yml`
sérialise les exécutions (`concurrency: auto-merge`), mais la première termine
en supprimant la branche — or, entre-temps, la branche a avancé. Elle fusionne
donc le commit qu'elle avait lu au départ, puis efface une référence qui
pointait déjà plus loin ; la seconde exécution ne trouve plus rien à fetcher, et
le commit intermédiaire disparaît du dépôt distant sans qu'aucune étape
n'échoue visiblement.

Vu en vrai ce soir : un commit de journal poussé quinze secondes après un
commit de code n'est jamais arrivé dans `main`, alors que la poussée avait
réussi et que la branche avait bien été créée.

**Le réflexe :** après un `git push`, vérifier que le commit est bien dans
`origin/main` (`git merge-base --is-ancestor <sha> origin/main`) avant d'en
pousser un autre. Une séance de routine ne pousse qu'une fois, elle n'est donc
pas concernée — mais un sprint à plusieurs lots l'est.

### Un bug visuel trouvé sur la dernière capture

Les arcs de la Bobine Tesla et le rayon des Chasseurs spatiaux étaient tracés
dans le mauvais repère. L'arc est un enfant du groupe du bâtiment, lui-même
incliné par la courbure de la planète **et** agrandi par `BUILDING_SCALE` : un
écart calculé en coordonnées du monde et posé tel quel dans ce repère pointe à
côté et s'étire du facteur d'échelle. Au centre de la carte, où l'inclinaison
est presque nulle, ça passait inaperçu ; à huit unités du noyau, l'arc devenait
un trait blanc vertical en travers de l'écran.

`worldToLocal` sur le parent règle les deux cas. Le rayon du héros, lui, le
faisait déjà — c'est sa méthode qu'il fallait recopier.

**À retenir :** dès qu'on tend une géométrie entre deux points dans cette
scène, la cible doit passer par `worldToLocal` du parent. Rien n'est en repère
monde ici, tout est incliné par la planète.

### Lot 4 — le héros s'améliore, et frappe fort

« Ajouter la possibilité d'améliorer notre bonhomme et potentiellement lui
donner des super-pouvoirs. » Tout l'investissement allait jusqu'ici dans des
bâtiments ; le personnage qu'on pilote était le même à la vague 1 et à la
vague 20.

**Trois pistes chiffrées** (`hero.ts`) : Puissance (+18 dégâts/sec par cran,
5 crans), Portée (+0,9 unité, 4 crans), Vitesse (+0,55 unité/sec, 4 crans).
Coûts exponentiels, matière floue et énergie de rire à partir du deuxième cran
— c'est un puits de ressources rares de plus, en plus des tours et du noyau.

**Deux pouvoirs actifs** qui s'ouvrent au niveau de commandant, pas à l'argent :
l'Onde de choc (niveau 4, 220 dégâts et une poussée de 2,6 unités dans un rayon
de 6,5, recharge 22 s) et la Surcharge (niveau 9, dégâts doublés pendant huit
secondes, recharge 40 s). Les boutons n'apparaissent qu'une fois le pouvoir
ouvert — pas de bouton grisé sans explication ; le niveau requis est écrit dans
la fiche du commandant.

La fiche s'ouvre en touchant **l'écusson de niveau** en haut à gauche. C'est
déjà là qu'on regarde pour savoir où on en est, et ça évite un cinquième onglet
dans une feuille de construction qui n'a plus de place sur 390 pixels.

Recharges et durées vivent dans `heroPowers.ts`, hors React et hors Zustand :
ce sont des dates comparées à chaque image. Le HUD les échantillonne dix fois
par seconde — la jauge paraît continue sans re-rendre l'interface à chaque
image. L'horloge est `performance.now()` et non celle de three, sinon la jauge
du bouton et l'effet dans la scène se décaleraient.

Joué dans un navigateur : une amélioration achetée (`{}` → `puissance: 1`), et
l'Onde de choc déclenchée en pleine vague fait tomber le total des points de
vie ennemis de 2801 à 2281.

### Lot 3 — les zones deviennent des secteurs à annexer

« Au lieu d'avoir un effet pas fini, transforme les zones grisées en zones
déblocables. » C'est fait, et c'est le plus gros morceau du sprint.

`zones.ts` découpe la couronne `WORLD_RADIUS → 22` en **quatre secteurs d'un
quart de tour**, chacun avec son biome : Plaines de Cendre (obsidienne sur
coulée refroidie), Toundra de Givre (pics de glace), Jungle de Spores
(champignons bioluminescents), Dunes Dorées (sable de verre et quartz).
Verrouillé, un secteur est gris mat et porte un cadenas — « pas encore à vous »
plutôt que « pas fini ». Annexé, il prend sa palette, son décor propre, et
devient jouable **et constructible**.

Une seule fonction arbitre tout : `maxRadiusAt(x, z, unlocked)`. Le héros s'y
heurte, `checkPlacement` s'en sert, et elle rend `WORLD_RADIUS` partout tant
que rien n'est annexé — donc une partie sans zone se comporte exactement comme
avant, y compris pour les outils de vérification. Vérifié dans un navigateur :
les quatre secteurs s'annexent, et le héros marche jusqu'à r = 22 dans un
secteur annexé contre 14 ailleurs.

Chaque zone porte déjà un `corePos`, l'emplacement de son futur cœur à
défendre — la donnée est là, le combat n'a encore qu'un cœur. Et un onglet
**Empire** dans la feuille de construction montre les secteurs possédés, ceux
qui restent, et annonce la deuxième planète : « annexez les quatre secteurs de
la Racine, et l'empire s'étendra plus loin ». C'est le point d'entrée tout
trouvé pour la suite.

**La conversion d'angle, à ne pas refaire de tête.** `zones.ts` décrit les
secteurs en `atan2(z, x)` ; la `SphereGeometry` de three paramètre par `phi`,
avec `x = −r·sinθ·cos φ`, d'où `phi = π − angle`, `phiStart = π − to` et
`phiLength = to − from`. Un seul endroit du projet fait cette conversion, dans
`ZoneSector` — la refaire ailleurs à l'envers donne des secteurs en miroir,
qui compilent et se placent silencieusement du mauvais côté.

### Lot 2 — déblayage du décor et rotation de la vue

**Le décor devient déblayable.** « Plein de petits éléments de décor gênants
qui rendent le placement des bâtiments flou. » Plutôt que de retirer le décor —
il fait la vie de la planète — le joueur fait sa place : une touche sur un
arbre, un rocher, un buisson, une géode ou un champignon ouvre un panneau, et
un bouton le déblaie contre une petite récompense (6 à 18 boulons, plus de la
matière floue pour les géodes). Une touche ne suffit pas à détruire : le geste
est irréversible et le joystick renvoie les touches brèves au canevas, donc un
doigt qui glisse près d'un rocher raserait la moitié de la planète.

Chaque élément de `SCATTER` porte désormais un `id` stable, `checkPlacement`
reçoit `clearedDecor` et ignore ce qui a été déblayé, et la liste est
persistée. Vérifié dans un vrai navigateur : `rock-0` déblayé, 500 → 518
boulons, l'élément disparaît du rendu et de la validation de placement.

**La vue tourne autour du héros** (`cameraControl.ts`, `ui/CameraControls.tsx`).
Deux flèches et une boussole à gauche de l'écran, plus les flèches du clavier ;
tenir une flèche fait tourner en continu, et la boussole indique de combien on
s'est écarté de l'axe. Pas un geste à deux doigts : le joystick dynamique
capture le pointeur dès le premier contact et les deux se déclencheraient
ensemble.

Deux points qui comptent : l'angle vit hors de React et de Zustand (il change à
chaque image tant qu'un bouton est tenu), et **la direction du joystick est
tournée du même angle** dans `Hero.tsx` — sans ça, pousser vers le haut de
l'écran enverrait le héros de travers dès qu'on a tourné. À `yaw = 0` la
rotation est l'identité : le cadrage et les commandes d'origine sont
exactement conservés, et les outils de vérification voient la même scène.

## 2026-08-21 (soir) — Sprint : planète 3D, bestiaire, arsenal, progression, UI

**Séance exceptionnelle.** Allonzo a ouvert un sprint sur un surplus de crédits
et fourni un compte-rendu d'évaluation complet (onboarding, rétention, gameplay,
économie, environnement) avec pour consigne d'en traiter le maximum d'un coup —
au lieu de la règle habituelle « une tâche par séance ». Deux garde-fous posés
par lui : ne pas toucher aux mécaniques fondamentales du moteur ni à la boucle
de base, et ne rien réorganiser du système de journaux ni de la routine de 2 h.
Cette entrée et les cases cochées dans `BACKLOG.md` sont donc le seul contact
avec le système de journaux — écrire ici fait partie de la routine, pas de sa
réorganisation. `AGENTS.md`, `.agents/ROUTINE.md`, `.agents/memory/` et les
workflows GitHub n'ont pas été touchés.

### Ce qui a été fait

**La carte est devenue une planète.** `world.ts` gagne `surfaceY`,
`surfacePos`, `surfaceRotation` et `applySurfaceRotation` : le disque plat est
rendu comme la calotte d'une sphère de rayon 26 (`PLANET_RADIUS`), qui plonge
de quatre unités au bord du plateau. **Le jeu continue de raisonner en (x, z)
plat** — déplacements, portées, placement, ciblage gardent exactement les mêmes
maths qu'avant ; la sphère n'intervient qu'au rendu. C'est ce qui permet de
tenir la consigne « ne pas toucher au cœur » tout en changeant l'envergure de
la carte. `Ground.tsx` est refait : une seule sphère, verte au sommet et
rocheuse ailleurs (même rayon, donc aucune couture visible), halo
atmosphérique additif, géante gazeuse annelée et trois lunes au loin, géodes et
champignons géants ajoutés au décor déterministe.

**Bestiaire** (`src/game/enemies.ts`, nouveau). Sept profils : Grognard (le
monstre d'origine, référence d'équilibrage), Fileur (rapide et fragile),
Colosse (tank lent), Écumeur (vole — les tours au sol ne le touchent pas),
Bombeur (dégâts au noyau presque doublés), Spectre (intouchable une seconde sur
trois), Chaman (soigne ses voisins). Chacun ne change **qu'une** chose au
comportement de base : c'est ce qui les rend reconnaissables et contrables.
Composition de vague déterministe, annoncée avant le lancement par un radar
dans le HUD. **Les vagues 1 et 2 restent 100 % Grognards** — c'est le scénario
de `wave.mjs --check` et le moment où le joueur apprend les commandes.

**Arsenal** (`gamedata.ts`). Trois tours de plus : Mortier à plasma (obus qui
voyagent vraiment et explosent en zone), Cryo-diffuseur (ralentit sa bulle,
volants compris, ne tue presque rien), Bobine Tesla (plusieurs cibles à la
fois, seule tour qui abat les volants). Et le cap d'un exemplaire par bâtiment
est levé : les exemplaires supplémentaires prennent un identifiant dérivé
(`tourelle#2`), **le premier gardant l'identifiant nu, donc aucune sauvegarde
existante n'a besoin de migration** et `makeSave` des outils continue de
marcher tel quel. Une seule règle : passer par `buildingData(id)` au lieu de
`BUILDINGS[id]`.

**Évolution visuelle par niveau.** Chaque bâtiment grandit de 5 % par niveau,
porte une couronne de jetons lumineux (un par niveau) et gagne des anneaux de
socle aux rangs 3 et 5 ; par-dessus, chacun a ses propres pièces (cheminée puis
annexe puis fanion pour la hutte, canons supplémentaires pour la tourelle,
paraboles pour l'antenne, bobines pour le tesla…).

**Progression et game feel.** Niveau de commandant avec courbe d'XP, titres et
récompenses (`progress.ts`), enchaînements de mises à mort, chiffres de dégâts
flottants, gerbes d'éclats, secousse de caméra, et des sons **entièrement
synthétisés par WebAudio** — aucun fichier audio ajouté au dépôt, dans le même
esprit que la 3D sans texture. Tous les effets vivent dans des pools de module
(`effects.ts`), hors React et hors Zustand, comme l'impose
`.agents/memory/r3f-game-perf.md`.

**Économie.** Les gisements rares sont nettement ralentis (matière floue 4 → 2
toutes les 14 s, énergie de rire 3 → 1 toutes les 24 s ; les boulons ne bougent
pas, la boucle de base doit rester généreuse). Nouveaux puits : les trois tours
coûtent lourd en matière floue et en énergie de rire, et le noyau se renforce
en trois rangs — chaque rang accorde un monstre de tolérance de plus. Monter
les **points de vie** du noyau n'aurait rien changé : `coreBreachDamage` est
proportionnelle, donc doubler les pv double aussi les dégâts par monstre.

**À quoi servent les bâtiments.** Chacun porte un rôle et une phrase qui le dit,
affichée partout où il apparaît. Le Bar recrute à nouveau des Chasseurs
spatiaux (`scene/Hunters.tsx`) — un par niveau, ils patrouillent autour de lui
et vont au-devant des monstres, avec une laisse pour ne pas suivre une cible à
l'autre bout de la planète. L'Antenne allonge la portée et les dégâts du héros.
Le Marché majore le butin de chaque vague.

**Interface.** Tutoriel redécoupé en **treize cartes d'une phrase** au lieu de
cinq pavés, avec un fil d'avancement. La rangée de pastilles de construction
(qui ne tenait plus à neuf bâtiments) est remplacée par une feuille groupée par
rôle, où chaque entrée dit ce qu'elle fait, ce qu'elle coûte et combien on peut
en poser. Un objectif courant est toujours affiché (`objectives.ts`). Barre
d'XP, radar de vague, compteur d'enchaînement, bouton de coupure du son.

**Flèches de menace** (`ui/ThreatMarkers.tsx`, ajouté après la première
fusion). La caméra suit le héros et l'écran d'un téléphone cadre à peine la
moitié du plateau : la moitié d'une vague approchait hors champ, et on
découvrait l'attaque au bruit du noyau qui encaisse. Chaque monstre hors cadre
pousse maintenant une flèche sur le bord de l'écran, à la couleur de son
profil, avec sa distance au cristal — six au plus, les plus proches du cristal,
au-delà le bord devient une frise illisible. Les monstres poussent aussi une
gerbe à leur couleur au moment où ils apparaissent : c'est le seul instant où
le joueur peut encore choisir de quel côté aller.

### Six bugs trouvés en chemin

1. **Le panneau de vague ne s'affichait jamais pendant un combat.**
   `AnimatePresence mode="wait"` attendait la fin de sortie du bouton « Lancer
   la vague », qui ne se signalait pas : le bouton restait figé à sa place, avec
   son libellé d'avant la vague, et le panneau (monstres restants, pv du noyau)
   n'apparaissait pas. Corrigé en retirant `mode="wait"`. Le même code existait
   avant cette séance ; je n'ai **pas** pu prouver qu'il était déjà cassé (voir
   les impasses plus bas), donc ne pas noter ça comme une régression du sprint.
2. **Pendant une pose, toucher un bâtiment existant ouvrait sa fiche au lieu de
   poser.** Le capteur de pose est la surface de la planète, donc *sous* les
   bâtiments. Ça cassait aussi le déplacement, qui passe par le même mode :
   impossible de déplacer un bâtiment vers un emplacement voisin d'un autre.
   Corrigé en retirant le gestionnaire de touche des bâtiments pendant une pose
   — R3F ne lance de rayon que sur les objets qui en portent un.
3. **Le suivi de caméra était compté par image, pas par seconde** (`lerp(cible,
   0.05)`). À 60 images/s la caméra rattrape le héros en une seconde ; à 5
   images/s il lui faut douze secondes et le héros sort du cadre. Sur la cible
   du jeu — des téléphones — c'est exactement là que ça casse. `damp()` dans
   `scene/utils.ts` rend le même comportement à toute cadence ; appliqué aussi
   au lissage du héros, des villageois et des chasseurs.
4. **Le ralentissement du cryo ne redescendait jamais.** La tour posait
   `st.slow = Math.max(st.slow, …)` sans jamais remettre à zéro à
   l'expiration : un monstre sorti d'un cryo de rang 3 pour entrer dans un
   rang 1 restait gelé à 55 % au lieu de 35 %, pour toute la vague.
5. **« Complet » s'affichait alors qu'il restait à bâtir.** Poser les trois
   tourelles sans en construire aucune fermait la seule porte d'accès à leur
   fiche depuis la feuille de construction : un exemplaire posé mais pas
   encore bâti n'était compté nulle part.
6. **La carte de montée de niveau prenait tout l'écran en plein combat.** Les
   niveaux se gagnent surtout en tuant : la fanfare tombait pendant une vague,
   avalait les touches quatre secondes et faisait perdre. Elle se réduit à un
   bandeau tant qu'une vague est en cours.

### Vérifié

```
pnpm run typecheck                                   6 projets, aucune erreur
node tools/game-check/wave.mjs --check               les deux scénarios OK
cd artifacts/character-studio && studio selftest      5/5, 20 personnages
studio audit (kit)          0 quasi-doublon, registres 100 %, 0 avertissement
```

Captures ouvertes et regardées à chaque étape (village, arsenal, vague 9 et 11
en plein combat, tutoriel, feuille de construction, pose d'un deuxième
exemplaire, marche jusqu'au bord du plateau). Le placement d'un `tourelle#2` a
été joué de bout en bout dans un vrai navigateur : bouton « Placer » → mode de
pose → touche au sol → l'exemplaire apparaît dans `buildingPositions`.

`tools/game-check/shot.mjs` gagne deux scénarios pour ça : `--arsenal` (les
quatre tours, des exemplaires multiples, tout à haut niveau) et `--wave <n>`
(lance la vague n et capture en plein combat — le Spectre n'apparaît qu'à la
huitième, l'atteindre en jouant prendrait un quart d'heure de rendu logiciel).
`--village` n'est pas touché : c'est la référence des comparaisons.

Le magasin est désormais exposé sous `window.__villageStore`, sans quoi
`--wave` serait impossible : la sauvegarde ne porte que quatre champs.

### Essayé sans succès — ne pas refaire

- **Un anneau planétaire autour de la planète jouable.** Posé à plat dans le
  plan équatorial, il passe entièrement *sous* l'horizon et ne se voit pas.
  Redressé pour barrer le ciel, sa moitié proche passe entre la caméra et le
  village et repeint toute la carte en violet. Un anneau de ce diamètre a
  forcément un côté proche : **aucune inclinaison ne sauve les deux**. Remplacé
  par une géante gazeuse annelée très loin derrière, qui donne la même lecture
  sans jamais croiser la zone de jeu.
- **Des lunes sur orbites calculées.** Elles passent sous l'horizon la moitié
  du temps : le décor le plus visible du jeu était absent une capture sur deux.
  Posées à des points fixes du ciel lointain.
- **Placer les corps célestes en hauteur** (y positif). Ils sortent du champ.
  Depuis 14 unités au-dessus d'une sphère de rayon 26, l'horizon tombe à 49°
  sous l'horizontale et la caméra ne cadre qu'une bande de 30° juste au-dessus
  de lui : tout ce qui est plus haut que la caméra est hors cadre. Les corps du
  ciel doivent être **très loin et très bas** (y ≈ −20 à −35, z ≈ −50 à −90).
- **`useGameStore(nextObjective)` comme sélecteur.** `nextObjective` fabrique
  un objet neuf à chaque appel : le magasin croit que l'état change à chaque
  rendu et la boucle ne s'arrête jamais (React #185, écran d'erreur du jeu).
  S'abonner aux champs qui comptent et recalculer dans un `useMemo`.
- **Écrire « Repoussez la vague » dans l'objectif courant.** `wave.mjs` lit le
  texte de la page et conclut à une victoire dès qu'il y trouve « repouss » :
  le test annonçait une victoire à la seconde où la vague commençait. Le mot
  est réservé à la carte de victoire. **Vérifier ça avant d'ajouter du texte
  d'interface**, la même chose vaut pour « défaite ».
- **Reconstruire le dépôt à `HEAD` dans un worktree** pour savoir si le bug
  `mode="wait"` existait déjà. Le build du worktree rend une page blanche (le
  JS se charge, rien ne s'affiche, aucune erreur console au-delà de deux 404
  sur `/favicon.svg`). Pas creusé — hors sujet ce soir. Retenir que
  `pnpm --filter @workspace/3d-game run build` lancé à la main ne donne pas le
  même résultat que `tools/game-check/build.mjs`, qui pose `BASE_PATH` :
  **toujours passer par les outils pour construire ce qu'on va vérifier.**

### Ce que le compte-rendu d'Allonzo demandait et qui reste ouvert

- **Agrandir la zone jouable.** `WORLD_RADIUS` reste à 14. La planète change
  l'envergure *visuelle*, pas la surface de jeu. Agrandir vraiment veut dire
  reprendre la caméra, la vitesse du héros et la portée des tours ensemble —
  une séance entière.
- **Assouplir la grille de placement.** `BUILDING_MIN_GAP` (3.4) et les rayons
  de blocage du décor n'ont pas bougé.
- **Courbe de progression « quinze premières minutes ultra-rapides ».** Le jeu
  n'a aucun timer de construction, donc la moitié de la demande est déjà
  satisfaite ; les premiers niveaux de commandant tombent en moins d'une vague.
  Mais les coûts en boulons n'ont pas été revus.

### Où sont les nouveautés

| Fichier | Quoi |
|---|---|
| `src/game/enemies.ts` | Le bestiaire : profils, composition de vague, radar |
| `src/game/progress.ts` | Courbe d'XP, titres, récompenses de niveau |
| `src/game/objectives.ts` | L'objectif courant, une échelle de conditions |
| `src/game/effects.ts` | Pools d'éclats, chiffres flottants, secousse, combo |
| `src/game/sfx.ts` | Les sons, synthétisés — aucun fichier audio |
| `src/game/scene/Hunters.tsx` | Les Chasseurs spatiaux du Bar |
| `src/game/scene/CombatEffects.tsx` | Rend les éclats, publie la projection 3D→écran |
| `src/game/ui/BuildSheet.tsx` | La feuille de construction par rôle |
| `src/game/ui/{XpBar,WaveRadar,ComboMeter,LevelUp,Popups}.tsx` | Le HUD |

Les apparences des monstres et des chasseurs sont dans
`src/game/characters/defs.ts` (`enemyDefs`, `hunterDefs`), pas dans
`enemies.ts` : c'est ce qui permet au studio de personnages de les afficher et
de les retoucher. Le lien entre les deux moitiés est l'`id`. Le studio a été
mis à jour pour les inclure dans son kit.

---

## 2026-08-21 — Spike de la vague 3 lissé

**Choix de la tâche.** Le backlog n'a toujours qu'une seule entrée à case non
cochée, « équilibrage du combat » — écartée pour la même raison que les
séances précédentes (15/08, 18/08, 19/08, 20/08) : jugement « au ressenti »
sur un vrai appareil, hors de portée de cet agent. Le reste vient du bloc
FEEDBACK d'Allonzo du 15/08. Choisi le point §4 « Nerf de la difficulté
(Spike à la vague 3) » : c'est le plus précis et vérifiable des points
encore ouverts (contrairement à la grille de placement, la levée du cap
d'instance ou la courbe de pacing, qui demandent une conception plus large).
Lecture de `startWave` (`store.ts`) : `enemyCount = nextWave === 1 ? 3 :
nextWave === 2 ? 5 : 5 + nextWave * 2` — deux cas spéciaux pour les vagues 1
et 2, puis bascule sur une autre formule à partir de la vague 3, produisant
un bond de 5 à 11 monstres (+120 %) contre +2 pour toutes les autres
transitions. C'est exactement le « mur infranchissable » décrit dans le
FEEDBACK, et une formule pure sans dépendance de rendu — bien cadré pour une
séance.

**Fait**

- `store.ts` (`startWave`) : remplacé la formule à deux cas spéciaux par une
  seule formule linéaire, `enemyCount = 1 + nextWave * 2`. Elle retombe
  exactement sur les mêmes valeurs pour les vagues 1 et 2 (3 et 5, aucun
  changement de comportement en début de partie) et continue la même
  progression sans à-coup ensuite : 3, 5, 7, 9, 11… au lieu de 3, 5, 11, 13,
  15…
- `gamedata.ts` : mis à jour l'exemple de la vague 3 dans le commentaire de
  `coreBreachDamage` (11 → 7 monstres, 17 → 25 dgt par monstre) pour qu'il
  reste exact.
- Pas touché aux PV par monstre (`100 + nextWave * 20`, dans `startWave`) :
  cette formule est déjà linéaire, sans le même défaut.

**Vérifié comment**

- `pnpm install` (nécessaire, `node_modules` absent au démarrage de la
  séance) puis `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé.
- **Le nombre d'ennemis réel par vague, hors de portée des deux commandes
  standard** (aucune des deux ne rejoue plusieurs vagues d'affilée) : script
  Playwright ad hoc réutilisant `openGame`/`makeSave`/`serveStatic` de
  `lib.mjs`, avec une tourelle niveau 5. Ajout temporaire d'un
  `console.log('[wave-check] nextWave=… enemyCount=…')` dans `startWave`,
  capturé via `page.on('console')`, puis retiré avant ce commit. Vagues 1 et
  2 lancées et gagnées, vague 3 lancée : comptes observés **3, 5, 7** (au
  lieu de 3, 5, 11 avant ce changement) — confirme la formule en conditions
  réelles, pas seulement sur le papier. La vague 3 elle-même a ensuite été
  perdue avec cette tourelle (dégâts fixes à 50/s, cible unique, aucun
  scaling par niveau dans `gamedata.ts`) : attendu, hors du périmètre de
  cette tâche — c'est justement ce que couvre « équilibrage du combat »,
  laissée de côté plus haut.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression sur les six bâtiments (changement de formule pure, pas de
  rendu touché).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *Détecter victoire/défaite dans le script de test en cherchant `/repouss/i`
  ou `/défaite/i` n'importe où sur la page, tout de suite après avoir cliqué
  « Lancer la vague »* — première version du script : le toast d'issue de la
  vague précédente reste affiché jusqu'à 7 s (auto-fermeture dans
  `WaveOutcome.tsx`) ou jusqu'à un clic dessus. En cliquant sur « Lancer la
  vague » dès la fin d'une vague puis en vérifiant immédiatement, le texte du
  **toast précédent** (encore visible) déclenchait une fausse détection de
  victoire, masquant que la vague suivante avait en fait été perdue. Corrigé
  en (1) attendant que le texte de vague/défaite disparaisse de la page avant
  de recliquer, et (2) en ciblant la victoire par numéro de vague précis
  (`Vague ${n} repoussée`, lu depuis le `console.log` de debug) plutôt qu'un
  motif générique. **Pour un test qui enchaîne plusieurs vagues, ne jamais
  vérifier l'issue tout de suite après avoir relancé : le toast précédent
  ment.**

**Reste ouvert**

- Voir `BACKLOG.md` : équilibrage du combat (nécessite un vrai appareil), et
  le reste du bloc FEEDBACK d'Allonzo du 15/08 — agrandissement de la carte,
  souplesse du placement, feedback visuel constructible/bloqué, levée du cap
  d'instance sur Hutte/Tourelle, spawn "Chasseurs spatiaux" du Bar
  (conception complète, pas une régression), courbe de pacing exponentielle.
- Le lissage de la vague 3 ne suffit pas à la rendre gagnable avec une seule
  tourelle (dégâts fixes 50/s, cible unique) — observé pendant la
  vérification ci-dessus. C'est un symptôme d'équilibrage combat au sens
  large (portée/dégâts du héros et de la tourelle), déjà identifié dans le
  backlog comme nécessitant un jugement sur un vrai appareil, pas une
  régression introduite par ce changement.

---

## 2026-08-20 — Production de Boulons de la Hutte doublée

**Choix de la tâche.** Le backlog n'a toujours qu'une seule entrée à case
non cochée, « équilibrage du combat » — écartée pour la même raison que les
séances du 15/08, 18/08 et 19/08 : elle exige un jugement « au ressenti » sur
un vrai appareil, hors de portée de cet agent. Le reste vient du bloc
FEEDBACK d'Allonzo du 15/08. Avant de choisir, exploré en détail le point
§2 « Correction de régression (Missing Scripts) : restaurer la logique du
bâtiment Bar (Spawner), Chasseurs spatiaux » qui se présentait comme le plus
proche d'un bug ponctuel (comme le Wave Manager du 19/08). Vérifié par
lecture du code (`gamedata.ts`, `Buildings.tsx`, `Villagers.tsx`,
`BuildingPopup.tsx`) et par l'historique git (`git log --all -S"Hunter"`,
`-S"Chasseur"`, `-S"Spawner"` sur `artifacts/3d-game/src`, tout confondu,
zéro résultat) : **ce n'est pas une régression**. Aucune trace, dans le code
actuel ni dans un seul commit passé, d'un système de spawn de "Chasseurs
spatiaux" par le Bar. Le Bar ne fait aujourd'hui que ce que les cinq autres
bâtiments font (faire apparaître un villageois décoratif à la construction,
`Villagers.tsx`). "Restaurer" est trompeur : il n'y a rien à restaurer, ce
serait concevoir de zéro un nouveau type d'entité combattante avec IA et
intégration au wave manager — hors de portée d'une seule séance. Écarté au
profit du point le plus précis et vérifiable du bloc §3 : « Buff du Tick Rate
de la ressource de base (Boulons) », qui pointe vers des constantes
numériques isolées et directement mesurables.

**Fait**

- `GameCanvas.tsx` (`PassiveTicker`) confirmé comme le seul point d'entrée de
  la production passive : toutes les 1000 ms, il additionne
  `BUILDINGS[id].levels[level-1].passive` pour chaque bâtiment construit et
  appelle `tickPassive`. Une seule source de vérité pour les valeurs
  (`gamedata.ts`), pas de duplication ailleurs dans le code (vérifié par
  recherche des littéraux `boulons: 2/3/4/7/12`).
- Doublé la production passive de Boulons de la Hutte à chaque niveau dans
  `gamedata.ts` : 2→4, 3→6, 4→8, 7→14, 12→24 par seconde. Coûts de
  construction/amélioration inchangés — seule la récolte passive est
  concernée, comme demandé (« La récolte est beaucoup trop lente, même avec
  une Hutte améliorée »). Les autres bâtiments (Ferme, Marché) et la récolte
  manuelle sur les nœuds de ressources (`ResourceNodes.tsx`) n'ont pas été
  touchés — la demande porte spécifiquement sur les Boulons.

**Vérifié comment**

- `pnpm install` (nécessaire, `node_modules` absent au démarrage de la
  séance) puis `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance n'a pas touché au combat.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression sur les six bâtiments (changement de données pures, pas
  de rendu).
- **Le taux réel de production, hors de portée des deux commandes standard**
  (aucune des deux ne mesure l'écoulement des ressources dans le temps) :
  script Playwright ad hoc réutilisant `openGame`/`makeSave`/`serveStatic` de
  `lib.mjs`, sauvegarde avec Hutte niveau 1 et ressources à 0, lu le
  `localStorage` à 6 s puis 11 s après ouverture. Delta observé : 20 Boulons
  sur 5 s, soit 4/s — la nouvelle valeur exacte du niveau 1, contre 2/s
  attendu avant ce changement. Confirme que le doublement est bien
  fonctionnel, pas seulement une donnée modifiée sans effet.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *Traiter la restauration du Bar comme une régression à corriger* — écarté
  avant toute modification de code, sur preuve négative (recherche git
  complète, aucune trace du terme "Hunter"/"Chasseur"/"Spawner" dans tout
  l'historique). **Avant de traiter un point du FEEDBACK comme une
  régression ("a perdu", "restaurer"), vérifier d'abord dans l'historique
  git que la fonctionnalité a réellement existé — le mot du FEEDBACK ne
  suffit pas comme preuve.**

**Reste ouvert**

- Voir `BACKLOG.md` : équilibrage du combat (nécessite un vrai appareil), et
  le reste du bloc FEEDBACK d'Allonzo du 15/08 — agrandissement de la carte,
  souplesse du placement, feedback visuel constructible/bloqué, levée du cap
  d'instance sur Hutte/Tourelle (pas un simple flag : `buildingLevels`/
  `buildingPositions` sont des `Record<string, ...>` indexés par id de
  bâtiment dans `store.ts` — lever le cap demande de refactoriser ce modèle
  en collections indexées par instance à travers `store.ts`, `Buildings.tsx`,
  `Villagers.tsx`, `BuildingPopup.tsx` et `world.ts`), spawn "Chasseurs
  spatiaux" du Bar (conception complète, pas une régression — voir
  ci-dessus), courbe de pacing exponentielle, et le nerf de la vague 3.
- Le doublement du taux de Boulons est un premier chiffre raisonnable, pas
  calibré finement : si Allonzo le trouve encore trop lent (ou trop rapide)
  une fois testé sur appareil, resserrer `gamedata.ts` directement, c'est la
  seule source de vérité.

---

## 2026-08-19 — Une défaite ne devait plus faire avancer l'index de vague

**Choix de la tâche.** Le backlog n'a qu'une entrée non cochée avec une case
à cocher, « équilibrage du combat » — écartée pour la même raison que le
15/08 et le 18/08 : elle exige un jugement « au ressenti » sur un vrai
appareil, hors de portée de cet agent, et aucun des deux outils
(`shot.mjs`/`wave.mjs`) ne mesure le ressenti ni les performances. Le reste
du backlog est le bloc FEEDBACK d'Allonzo du 15/08, non structuré en cases
mais explicitement « à faire ». Choisi le point le plus précis et le plus
vérifiable qu'il contient (§4, Wave Manager) : « le joueur ne doit pas
pouvoir passer à la vague suivante s'il perd ». C'est un vrai bug, pas un
réglage de ressenti, et directement testable avec le magasin et une capture
console — contrairement aux autres points du bloc (grid, instanciation
multiple, pacing économique) qui demandent un jugement de conception plus
large qu'une seule séance ne devrait pas trancher d'un coup.

**Fait**

- Confirmé en lisant `store.ts` : `startWave` calculait toujours
  `nextWave = state.waveNumber + 1`, y compris juste après une défaite (où
  `waveNumber` reste à la vague perdue, `damageCore` ne le touchant pas).
  Résultat : relancer une vague après une défaite faisait sauter directement
  à la vague suivante, plus difficile, au lieu de recommencer celle qui
  venait d'être perdue — exactement le bug décrit dans le FEEDBACK.
- Ajout d'un champ `waveFailed: boolean` au magasin (`GameState`,
  `initialGameState`). Mis à `true` dans la branche défaite de `damageCore`
  (à côté de `lastWaveOutcome: { type: 'defeat', ... }`), remis à `false` au
  début de chaque `startWave` réussi. `startWave` calcule maintenant
  `nextWave = state.waveFailed ? state.waveNumber : state.waveNumber + 1` :
  une défaite fait recommencer la même vague, une victoire fait avancer
  d'une.
- Pas touché à l'UI : le bouton « Lancer la vague » sert aussi bien au
  premier lancement qu'à la relance après défaite, pas besoin d'un libellé
  « Retry » séparé pour que le comportement soit correct (juste signalé dans
  le backlog comme piste facultative, pas fait cette séance).

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets, après `pnpm install` — le
  `node_modules` racine n'existait pas au démarrage de la séance, comme à
  chaque séance jusqu'ici) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, ces deux scénarios ne couvrent qu'une seule vague chacun
  et ne testent pas la relance après défaite.
- **La relance après défaite elle-même**, hors de ce que couvrent les deux
  commandes standard : script Playwright ad hoc réutilisant
  `openGame`/`makeSave`/`serveStatic` de `lib.mjs`. Partie sans tourelle,
  vague 1 lancée, défaite observée dans le texte de la page, toast fermé
  d'un clic, vague relancée. Texte HUD lu après la relance :
  **« WAVE 1 »** (majuscules dues au `text-transform` CSS du composant) —
  pas « WAVE 2 ». Confirme que l'index reste bloqué sur la vague perdue tant
  qu'elle n'est pas remportée.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression sur les six bâtiments (cette séance n'a touché ni au
  rendu ni au placement).
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance : la cause était visible dès la lecture de
  `startWave`/`damageCore` (l'index n'était jamais retenu après une
  défaite), pas de fausse piste.

**Reste ouvert**

- Voir `BACKLOG.md` : équilibrage du combat (nécessite un vrai appareil), et
  le reste du bloc FEEDBACK d'Allonzo du 15/08 — agrandissement de la carte,
  souplesse du placement, feedback visuel constructible/bloqué, levée du cap
  d'instance sur Hutte/Tourelle, restauration du spawner du Bar
  (« Chasseurs spatiaux »), buff du tick de récolte, courbe de pacing
  exponentielle, et le nerf de la vague 3. Chacun mériterait sa propre
  séance : ce sont des changements de conception, pas des corrections de bug
  isolées comme celle d'aujourd'hui.
- Le bouton de lancement de vague ne distingue toujours pas visuellement un
  premier lancement d'une relance après défaite (même libellé « Lancer la
  vague »). Pas gênant pour la mécanique — corrigée cette séance — mais une
  séance future pourrait ajouter un libellé « Réessayer » si Allonzo le
  trouve plus clair.

---

## 2026-08-18 — Animation de mort des monstres

**Choix de la tâche.** La première entrée non cochée du backlog
(« équilibrage du combat ») exige explicitement un jugement « au ressenti »
sur un vrai appareil — hors de portée de cet agent, et `shot.mjs`/`wave.mjs`
ne mesurent ni le ressenti ni les performances (voir leur README). La
retoucher sans pouvoir la juger aurait reproduit exactement l'écueil que le
backlog signale déjà pour elle. Prise de la tâche suivante à la place :
l'animation de mort des monstres.

**Fait**

- Cause confirmée en lisant `Enemies.tsx` : `EnemyNode` a bien un mécanisme
  d'écrasement à la mort (`isDead`/`deathScale`/`deathSquash`, deux
  `useFrame` dédiés) — mais `damageEnemy` (`store.ts`) filtrait l'ennemi hors
  de `state.enemies` dès que ses pv touchaient 0, dans le même `set()`. Le
  composant se démontait donc avant que son propre `useFrame` d'animation
  n'ait eu une chance de tourner : le mécanisme existait, il n'était jamais
  atteint.
- `damageEnemy` (`store.ts`) ne filtre plus les ennemis à 0 pv hors du
  tableau : ils y restent, `EnemyNode` détecte `hp <= 0`, joue l'animation,
  puis se retire lui-même via `removeEnemy` (mécanisme déjà en place, jamais
  déclenché). Le calcul de `waveKills`/`waveActive` a été adapté pour ne plus
  dépendre du filtrage (`justKilled` détecté par transition individuelle,
  `waveActive = enemies.some(e => e.hp > 0)`) — sinon un cadavre qui traîne
  plusieurs frames aurait fait recompter un kill à chaque nouveau coup porté
  à un *autre* ennemi.
- `Hero.tsx` : la boucle de ciblage du héros ne sautait pas les ennemis à 0
  pv (`Buildings.tsx`/tourelle le faisait déjà, `if (enemy.hp <= 0) continue`
  — signe que ce cas était anticipé côté tourelle mais oublié côté héros).
  Sans ce saut, le héros aurait pu rester braqué sur un cadavre en train de
  s'écraser pendant qu'un monstre vivant approchait sans être inquiété.
  Ajouté le même garde-fou.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets, après `pnpm install` — le
  `node_modules` racine n'existait pas au démarrage de la séance) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé.
- `node tools/game-check/shot.mjs --village --out /tmp/apres-final.png`,
  ouvert : aucune régression sur les six bâtiments.
- **L'animation elle-même, observée indirectement** (le rendu logiciel est
  trop lent pour distinguer un écrasement de quelques frames à l'œil sur une
  simple capture) : deux `console.log` temporaires ajoutés dans
  `Enemies.tsx` — un au moment où `isDead` passe à vrai, un quand
  `deathScale` atteint 0 et que `removeEnemy` est enfin appelé — puis retirés
  avant ce commit. Script Playwright ad hoc (tourelle niveau 2, vague 1)
  capturant ces deux lignes via `page.on('console')` : les deux événements
  sont apparus séparés dans le temps pour chaque monstre tué (jusqu'à 5,3 s
  d'écart pour le premier, sous le rendu logiciel ralenti), preuve que le
  cadavre reste désormais dans le magasin le temps que l'animation tourne,
  au lieu de disparaître au même tick que le coup fatal.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance : le bug était bien identifié dès la lecture du
  code (mécanisme d'animation déjà écrit mais jamais atteint), pas de fausse
  piste.

**Reste ouvert**

- Voir `BACKLOG.md` : équilibrage du combat (nécessite un vrai appareil,
  hors de portée d'un agent), et le bloc FEEDBACK d'Allonzo du 15/08 (grid,
  instanciation multiple, pacing, vagues).
- La barre de vie flottante (`Html` dans `Enemies.tsx`) reste affichée à 0 %
  pendant l'écrasement (elle ne se cache que quand `hpPercent === 1`). Pas
  gênant à l'usage — une barre vide au-dessus d'un cadavre qui rétrécit reste
  lisible — mais une séance future pourrait la masquer explicitement dès
  `hp <= 0` si Allonzo la trouve distrayante.

---

## 2026-08-17 (bis) — Panneau de construction en français

**Constat de départ.** La branche `claude/bold-brown-hdelot` de la séance
précédente était déjà fusionnée dans `main` (identique à `origin/main`,
`ca56496`) : PR mergée par `auto-merge.yml`, comme prévu. Redémarrée depuis
`origin/main` avant de commencer, même nom de branche.

**Fait**

- Traduit tout le texte anglais de `BuildingPopup.tsx` (le seul fichier UI qui
  en contenait — vérifié par recherche sur tout `ui/`) : « Level » →
  « Niveau », « Current Production » → « Production actuelle », « Next Level
  Cost » → « Coût du niveau suivant », « New Yield: » → « Nouveau
  rendement : », « Build »/« Upgrade »/« Not enough resources » →
  « Construire »/« Améliorer »/« Ressources insuffisantes », « Maximum Level
  Reached » → « Niveau maximum atteint », la ligne de la tourelle et la
  mention de cadence de tir.
- Le niveau 0 affichait « — » dans la case production : `currentLevelData`
  est `null` avant construction, il n'y a rien à afficher. Corrigé en
  affichant le rendement de `nextLevelData` (celui du niveau 1) à la place,
  avec un intitulé qui change en conséquence : « Production actuelle » une
  fois construit, « Production une fois construit » avant.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets, après `pnpm install` — le
  `node_modules` racine n'existait pas au démarrage de la séance) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance n'a pas touché au combat.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression sur les six bâtiments (le panneau ne s'ouvre pas depuis
  cette vue, donc pas de texte à y lire).
- **Popup ouvert et regardé**, hors des deux commandes standard (aucune des
  deux n'ouvre de panneau) : script Playwright ad hoc réutilisant
  `openGame`/`makeSave` de `lib.mjs`, sauvegarde avec la hutte au niveau 0 et
  la tourelle au niveau 2, clic sur les puces correspondantes. Capture de la
  hutte (niveau 0) : « Niveau 0 / 5 », « PRODUCTION UNE FOIS CONSTRUIT »,
  « +2 /sec », « COÛT DU NIVEAU SUIVANT », « NOUVEAU RENDEMENT : », bouton
  « CONSTRUIRE » — plus de « — ». Capture de la tourelle (niveau 2) :
  « PRODUCTION ACTUELLE », « Tire un rayon infligeant 50 dgt/sec », bouton
  « AMÉLIORER ». Aucun texte anglais restant sur les deux captures.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance : la tâche était un remplacement de texte direct,
  pas de fausse piste.

**Reste ouvert**

- Voir `BACKLOG.md` : équilibrage du combat, animation de mort des monstres,
  et le bloc FEEDBACK d'Allonzo du 15/08 (grid, instanciation multiple,
  pacing, vagues).
- **Observation, hors périmètre de cette tâche** : sur les deux captures du
  popup, une étiquette orange « Construire » (label 3D flottant au-dessus des
  bâtiments non construits, `Buildings.tsx` ligne ~196) déborde par-dessus le
  texte du panneau — problème de superposition/z-index entre le DOM 3D et le
  popup HTML, préexistant, sans lien avec la traduction. À regarder si
  Allonzo le juge gênant.

---

## 2026-08-17 — Déplacer un bâtiment déjà posé

**Constat de départ.** Comme la séance précédente, la copie locale de
`claude/bold-brown-e1q9lx` contenait déjà 10 commits **jamais poussés** — pas
de branche distante (`git ls-remote origin` ne la listait pas), et aucune PR
ouverte à son nom. `main` distant était toujours figé sur « Système de
reprise » (5b87e05) : ni le socle octogonal de la veille, ni `auto-merge.yml`
lui-même n'étaient jamais arrivés jusque-là. Ce push les livre enfin, avec le
travail de cette séance par-dessus.

**Fait**

- Bouton « déplacer » (icône flèches à 4 branches, nouvelle `MoveIcon` dans
  `ui/icons.tsx`) ajouté dans l'en-tête de `BuildingPopup.tsx`, à côté du
  bouton de fermeture. Appelle `startPlacing(selectedBuilding)`.
- Aucune autre modification nécessaire : le mode de placement
  (`PlacementController` dans `scene/Buildings.tsx`) excluait déjà le
  bâtiment en cours de placement de la liste des collisions
  (`.filter(([id]) => id !== placingBuilding)`), et `placeBuilding` ne touche
  pas `buildingLevels` — la mécanique de « déplacement » existait déjà
  dans le magasin, il manquait seulement l'affordance UI pour la déclencher
  sur un bâtiment déjà construit. Tap sur le sol → nouvelle position, niveau
  et production inchangés, panneau réouvert automatiquement sur le nouvel
  emplacement.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance n'a pas touché au combat.
- `node tools/game-check/shot.mjs --village --out /tmp/apres.png`, ouvert :
  aucune régression visuelle sur les six bâtiments à leurs positions fixes.
- **Test bout-en-bout du déplacement**, hors des deux commandes standard
  (celles-ci ne couvrent ni les popups ni les interactions de pointeur) :
  script Playwright ad hoc ouvrant le jeu avec la sauvegarde `--village`,
  cliquant la puce Hutte, puis le bouton déplacer, puis un point du sol —
  calculé à l'avance en rejouant en Node la même géométrie que
  `checkPlacement`/`buildScatter` (seed identique) et projeté à l'écran avec
  la caméra de `Camera.tsx` (`three.js` côté Node), pour taper un point
  garanti valide sans deviner à l'aveugle. Résultat lu directement dans le
  `localStorage` après coup : position de la hutte passée de `[-4,0,-3]` à
  `[-2.45,0,-8.74]` (le point calculé), niveau et popup rouverte inchangés.
  Capture d'écran du popup avant/après : même « Hutte, Level 2/5 ».
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5
  — cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *Cliquer un point du sol au hasard (ou à vue sur une capture d'écran) pour
  tester le déplacement* — deux premiers essais ont visé des points en
  réalité invalides (trop près d'un autre bâtiment ou de la lisière), donc le
  clic était silencieusement ignoré par `checkPlacement` : `placingBuilding`
  restait actif, la position ne changeait pas, et rien dans la console ne le
  signalait (comportement voulu du jeu, pas un bug). Le sol est une bande
  étroite entre `CORE_CLEAR_RADIUS` (4) et `WORLD_RADIUS - EDGE_MARGIN` (13),
  truffée d'arbres/rochers/buissons dispersés par seed — deviner un point
  valide à l'œil sur une capture n'est pas fiable. **Pour un test qui doit
  taper un point précis, calculer la validité en rejouant la géométrie du
  monde plutôt que de deviner.**

**Reste ouvert**

- Voir `BACKLOG.md` : panneau de construction en anglais, équilibrage du
  combat, animation de mort des monstres, et le bloc FEEDBACK d'Allonzo du
  15/08 (grid, instanciation multiple, pacing, vagues).
- Le bouton déplacer n'a pas de confirmation ni d'annonce distincte du
  placement initial (même bannière « Touchez le sol pour placer »). Pas gênant
  à l'usage, mais une séance future pourrait distinguer le libellé
  (« déplacer » vs « placer ») si Allonzo le juge utile.

---

## 2026-08-16 — Socle octogonal sous chaque bâtiment, et neuf commits orphelins récupérés

**Constat de départ.** La séance a démarré sur une copie locale de la branche
`claude/bold-brown-sxjf6j` qui contenait déjà 9 commits (toute la séance du
15/08 : lisibilité des bâtiments, mise en place de `auto-merge.yml`, et l'ajout
par Allonzo du bloc FEEDBACK dans `BACKLOG.md`) **jamais poussés** — la branche
distante n'existait pas (`git fetch` : `couldn't find remote ref`). `main`
était donc resté figé sur « Système de reprise » (5b87e05) : ni les corrections
de bâtiments, ni le workflow d'auto-fusion lui-même n'y étaient jamais arrivés.
Ce push (avec le travail de cette séance ajouté par-dessus) les livre enfin —
c'est justement `auto-merge.yml`, présent dans cette branche, qui va se
déclencher sur son propre push et fusionner tout ça dans `main`.

**Fait**

- Socle octogonal coloré ajouté sous les six bâtiments, dans `BuildingWrapper`
  (`artifacts/3d-game/src/game/scene/Buildings.tsx`) plutôt que bâtiment par
  bâtiment : un `ringGeometry` à 8 segments (rayon 1.05–1.3, dépasse du toit le
  plus large — celui de la hutte à 1.15), `meshBasicMaterial` non éclairé donc
  insensible au bloom et aux `pointLight` voisines. Il rejoint le groupe animé
  par le ressort d'apparition, donc apparaît avec le bâtiment.
- La tourelle avait déjà son propre socle (cylindre teinté, plus petit,
  plaqué sous le pod) : les deux coexistent sans conflit, l'anneau générique
  vient juste ajouter le même repère visuel que les cinq autres.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets) : passe.
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance n'a pas touché au combat.
- `node tools/game-check/shot.mjs --village`, ouvert avant/après : les six
  bâtiments (hutte, ferme, bar, antenne, marché, tourelle) portent chacun un
  anneau coloré identifiable à leur base, visible depuis la caméra du jeu.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5 —
  cette séance n'a pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- Rien écarté cette séance : la tâche était bien cadrée par le backlog (motif,
  fichier, rayon de référence), pas de fausse piste à signaler.

**Reste ouvert**

- Voir `BACKLOG.md` : panneau de construction en anglais, déplacement de
  bâtiment, équilibrage du combat, animation de mort des monstres, et le bloc
  FEEDBACK d'Allonzo du 15/08 (grid, instanciation multiple, pacing, vagues).

---

## 2026-08-15 (bis) — Réparation de la boucle de routine

**Le problème constaté.** Cinq séances de routine avaient tourné, toutes sur le
même item n°1 du backlog (bâtiments), chacune sur sa branche `claude/...`. Une
seule (celle de ce matin) avait été fusionnée dans `main` ; les quatre autres
étaient restées ouvertes. Cause : `ROUTINE.md` disait « commite sur `main` et
pousse », **ce qui est impossible** — l'environnement impose une branche à
part. L'agent poussait donc sa branche sans que rien ne la fusionne ; `main` ne
bougeait pas, et chaque séance repartait du même point et refaisait le même
travail.

**Corrigé.** Un workflow `auto-merge.yml` fusionne désormais toute PR
`claude/* → main` dès que typecheck et build passent, puis supprime la branche.
`ROUTINE.md` dit maintenant d'**ouvrir une PR**, pas de pousser sur `main`, et
insiste : le backlog coché et l'entrée de journal doivent être dans la PR,
sinon `main` ne les voit pas.

**Comparaison des cinq branches avant nettoyage** (via `shot.mjs --village`,
regardées) : `main` était la meilleure base (bug du blanc corrigé, toit hutte,
socle tourelle). La seule idée à sauver venait de `b1x6ih` — un socle octogonal
coloré sous *chaque* bâtiment, lisible même quand le toit crame. Portée dans le
backlog plutôt que fusionnée (conflits garantis, toutes touchent `Buildings.tsx`
depuis le même point). Les 5 branches supprimées, la PR #1 fermée.

**À ne pas refaire.** Ne jamais écrire dans une consigne de routine « pousse sur
`main` » : l'environnement l'interdit. Le seul chemin vers `main` est une PR
auto-fusionnée.

---

## 2026-08-15 — Bâtiments lisibles vus de dessus

**Fait**

- **Bug trouvé, pas seulement esthétique** : trois bâtiments sur six (ferme,
  marché, et le panneau « Construire » de la hutte) affichaient une plaque
  d'un blanc uni là où leur couleur aurait dû être — visible d'un coup d'œil
  sur `shot.mjs --village` une fois zoomé. Cause : `<RoundedBox>` de drei est
  lui-même un mesh complet ; imbriqué dans un `<mesh>` parent (comme
  `<mesh><RoundedBox .../><meshToonMaterial .../></mesh>`), le
  `meshToonMaterial` voisin s'accroche au *parent* (qui n'a pas de géométrie
  et ne s'affiche donc pas) et `RoundedBox` garde son matériau par défaut —
  blanc, plein cadre sous le bloom. Six occurrences dans `Buildings.tsx`,
  toutes corrigées : position/ombres portées directement par `<RoundedBox>`,
  matériau en enfant direct.
- **Toit de la hutte refait.** L'ancien profil `latheGeometry` (pointe →
  évasement → repli sous l'auvent) donnait un anneau creux vu de dessus : le
  repli a des normales tournées vers le bas, invisibles d'en haut, laissant
  voir les décorations et la base *à travers* le trou apparent. Remplacé par
  un `coneGeometry` plein (normales vers le haut sur toute la pente) + un
  anneau plat à la base en guise de faîtage. Silhouette de toit net, lisible,
  depuis la caméra du jeu.
- **Tourelle** : le pod ivoire et le canon (qui vit entièrement caché à
  l'intérieur du pod — sa propre sphère de 0.3 est plus petite que le pod de
  0.6, donc jamais visible) ne portaient aucune couleur identifiable vue de
  dessus, juste une bille pâle. Ajout d'un socle cylindrique plus large que le
  pod, coloré `props.color` : la tourelle a maintenant une identité visuelle
  stable quelle que soit la rotation du canon.
- Bar, ferme (dôme), antenne (roquette) n'ont pas été retouchés au-delà du bug
  RoundedBox : leur silhouette se lisait déjà correctement de dessus une fois
  colorée pour de vrai.

**Vérifié comment**

- `pnpm run typecheck` (les 6 projets).
- `node tools/game-check/wave.mjs --check` : défaite sans tourelle, victoire
  avec — inchangé, cette séance n'a touché ni au combat ni aux vagues.
- `node tools/game-check/shot.mjs --village`, ouvert et zoomé (crop + resize
  via un script Python ponctuel) : comparé avant/après pixel par pixel sur les
  zones blanches (`(255,255,255)` exact avant, couleurs correctes après) et à
  l'œil sur la silhouette de chaque bâtiment.
- `cd artifacts/character-studio && pnpm --silent run studio selftest` : 5/5,
  bien que cette séance n'ait pas touché `src/game/characters/`.

**Essayé sans succès, à ne pas refaire**

- *« Le blanc vient des `pointLight` d'accent trop proches des surfaces »* —
  plausible au premier regard (les lampes de ferme et marché sont à ~0.2-0.3
  unité des socles) et cohérent avec le fait qu'une séance précédente avait dû
  diviser par 3 l'intensité de la lampe du monticule de construction pour la
  même raison. J'ai divisé les intensités par ~3 (ferme 0.25→0.09, marché
  0.28→0.1), rebuild, recapture : **aucun changement de pixel, au poil près**.
  Ce n'était pas la lumière. La vraie cause était le bug `RoundedBox`/`mesh`
  ci-dessus — les intensités réduites sont restées dans le code, elles ne
  nuisent pas, mais ne sont pas ce qui a résolu le problème. **Avant de
  soupçonner l'éclairage sur une surface qui paraît blanche, vérifier d'abord
  que le matériau attendu est bien celui qui s'affiche** (composant qui
  s'auto-attache un enfant, prop mal nommée, etc.) — un delta de pixels avant/
  après est le test rapide qui tranche.

**Reste ouvert**

- La ferme est correcte mais son socle brun reste en grande partie caché sous
  la coupole vue de dessus — pas un bug, juste peu de choses à distinguer une
  fois qu'on la regarde d'en haut. Pas retouché : le socle **affiche** sa
  bonne couleur maintenant, c'était le seul problème réel.
- Le marché a toujours ses cageots à fruits sous forme de petites sphères
  posées dessus (pas d'éclat particulier vu de dessus) ; lisible mais pourrait
  être plus détaillé si une séance future veut pousser plus loin.
- Le bar et l'antenne n'ont pas été retouchés : leur lecture depuis la caméra
  du jeu était déjà correcte une fois zoomé sur la capture — pas de raison d'y
  toucher sans un problème concret observé.

---

## 2026-08-09 — Reprise du dépôt, jouabilité, lisibilité

**Fait**

- Le jeu et le studio de personnages réunis dans ce dépôt, historiques
  préservés. Le studio lit les personnages du jeu à la source, sans copie.
- Jeu publié sur GitHub Pages à chaque push, studio à côté sous `/studio/`.
  Installable depuis le navigateur du téléphone (manifeste web).
- **Les vagues étaient ingagnables par l'adversaire** : un monstre atteignant
  le noyau déclenchait la victoire, et 10 dégâts sur 100 rendaient les deux
  premières vagues mathématiquement sûres. Dégâts désormais proportionnels à la
  taille de la vague ; le héros peut attaquer, ce qu'il ne pouvait pas du tout.
- **Les bâtiments disparaissaient définitivement** sous 3,3 images/s :
  intégrateur de ressort divergent, échelle à `NaN`, mesh plus jamais dessiné.
  Pas de temps borné.
- Bâtiments agrandis d'un tiers, lampes ponctuelles divisées par trois — elles
  saturaient sous le bloom et effaçaient la forme qu'elles éclairaient.
- Population liée à la construction : un villageois au départ, un de plus par
  bâtiment bâti. Ils étaient huit avant la moindre hutte.
- Tutoriel réécrit pour dire *pourquoi*, pas seulement quoi.

**Vérifié comment**

- `node tools/game-check/wave.mjs --check` : passif sans tourelle → défaite,
  avec tourelle → victoire. C'est ce test qui a révélé le bug de victoire.
- `node tools/game-check/shot.mjs --village` : c'est en regardant l'image que
  les bâtiments invisibles, puis les lampes saturées, ont été trouvés.
- `pnpm run typecheck`, build du jeu et du studio, `studio selftest`.

**Essayé sans succès, à ne pas refaire**

- *« Le ressort des bâtiments diverge à cause d'un à-coup isolé »* — faux. Un
  pic unique, même de 5 s, se rattrape. C'est un ralentissement **soutenu**
  sous 3,3 images/s qui casse. Vérifié par simulation.
- *« Le héros ne tire pas »* — conclusion tirée de zéro barre de vie observée.
  C'était un artefact d'échantillonnage : à 1-2 images/s tout le combat tient
  en quatre images. Une sonde temporaire a montré 5 tirs et un monstre tué.
  **Ne jamais conclure d'une absence d'observation dans ce rendu lent.**
- *« La source de GitHub Pages était le problème »* — faux, et ça a coûté un
  aller-retour à Allonzo. Le message exact était lisible sur la page publique
  du run : `Branch "main" is not allowed to deploy to github-pages due to
  environment protection rules`. **Aller chercher le message avant de
  supposer.**

**Reste ouvert**

Voir `BACKLOG.md`. Le plus gros : les bâtiments sont dessinés de profil pour
une caméra qui les regarde de dessus.
