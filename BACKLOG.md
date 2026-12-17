# Ce qu'il y a à faire

**C'est ici qu'Allonzo écrit.** Ce fichier est la seule entrée du projet : ce
qui n'y est pas ne sera pas fait.

Écrivez comme vous parlez, en français, sans vous soucier de la forme. « les
bâtiments sont moches » est une entrée parfaitement valable — l'agent ira
regarder et trouvera quoi faire. Pas besoin de savoir quel fichier est en
cause : c'est son travail.

Pour ajouter quelque chose depuis GitHub : ouvrir ce fichier, le crayon en haut
à droite, écrire, « Commit changes ». Rien d'autre à faire.

---

## À faire

Par ordre d'importance — l'agent prend celle du haut.

### Retour d'Allonzo du 07/10 — à prendre en premier

Ce qu'Allonzo en dit, mot pour mot (recueilli par Jarvis) : « Placer les
bâtiments est relou, t'es obligé de tourner de rotation net genre et c'est
chiant. »

Lecture de Jarvis, à vérifier en jouant une pose sur un écran de téléphone en
portrait avant de coder : pendant une pose, on ne vise que ce que la vue
montre autour du héros, et le seul moyen de voir ailleurs est de tenir les
deux flèches de `ui/CameraControls.tsx` (vitesse fixe, `ROTATE_SPEED`), loin
du doigt qui vise. Poser devient donc : viser, lâcher, aller tourner la vue,
revenir viser. Si en jouant tu trouves une autre cause, c'est elle qu'il faut
traiter, et tu l'écris dans le journal.

- [x] **Poser un bâtiment sans avoir à tourner la vue.** *(2026-10-08 : fait — cadrage large centré sur le village pendant la pose. Voir JOURNAL.md.)* Critère : depuis
      « Construire », on pose un bâtiment à n'importe quel endroit valide de
      la zone constructible sans toucher une seule fois aux flèches de vue, et
      avec un seul doigt. À toi de choisir comment (par exemple la vue qui
      suit le point visé quand le doigt approche d'un bord de l'écran, ou un
      cadrage plus large et plus vertical le temps de la pose), en restant
      dans les règles de `.agents/memory/r3f-game-perf.md`. Écris dans le
      journal ce que tu as retenu et ce que tu as écarté. Hors pose, la vue
      et les flèches ne changent pas. `wave.mjs --check` et `smoke.mjs`
      doivent passer, avec une pose loin du héros ajoutée à `smoke.mjs`.
- [x] **Les boutons de vue masquaient un bâtiment.** *(trouvé en jouant le 2026-10-10 : le bloc boussole + flèches, à mi-hauteur à gauche, couvrait le bâtiment du bord gauche du village. Descendu au-dessus de « Construire ». Voir JOURNAL.md.)*
- [x] **L'étiquette « NOYAU » recouvrait le cristal.** *(trouvé en jouant le 2026-10-11 : étiquette remontée de 3,5 à 4,8. Voir JOURNAL.md.)*
- [x] **Rendre la rotation de la vue moins pénible, pour les fois où on s'en
      sert quand même.** Aujourd'hui : deux petits boutons à tenir, vitesse
      constante. Regarde ce qui gêne sur un téléphone (trop lent, trop
      brusque, boutons trop petits ou mal placés) et corrige-le. Une capture
      avant/après dans le journal. *(2026-10-09 : fait — boutons 48 px, accélération en tenant, clic = cran de 45°. Voir JOURNAL.md.)*

### Décisions d'Allonzo du 28/09 — dans l'ordre

Allonzo a tranché les trois cases sautées depuis le 15/08 (réponses
recueillies par Jarvis). Une case par séance, de haut en bas. Si une case ne
tient pas en une séance, découpe-la ici en cases plus petites plutôt que de
la sauter.

**1. Le rythme de progression.** Ce qu'Allonzo en dit : le début est assez
rapide, sauf la récolte des ressources ; mais ensuite tout va à la même
vitesse du début à la fin, on ne ressent aucune friction, la progression
n'est pas grisante. Ça reprend la « Refonte de la Time Curve » du 15/08
(plus bas), qui n'était pas une case et n'a donc jamais été prise.

- [x] **Accélérer la récolte des ressources en début de partie.** *(2026-09-28 :
      fait — un multiplicateur ×2 actif pendant les 3 premières minutes
      d'une partie neuve, sur la production passive et la récolte manuelle
      confondues. Passé ce délai, ou pour une partie déjà en cours,
      inchangé. Voir JOURNAL.md.)*
- [x] **Faire monter les coûts avec la progression.** *(2026-09-29 : fait — niveaux 1-2 inchangés, ×1,15/×1,4/×1,8 aux niveaux 3/4/5, noyau 3200 puis 9000. Tableau dans JOURNAL.md.)* Aujourd'hui l'effort
      reste le même du début à la fin. Coûts d'amélioration bon marché aux
      premiers niveaux, puis de plus en plus chers (courbe qui accélère),
      pour qu'un niveau élevé se mérite. Tableau des coûts avant/après,
      niveau par niveau, dans le journal. `wave.mjs --check` doit passer.
- [x] **Ajouter une attente qui grandit : les temps d'amélioration.** *(2026-09-30 : fait — 0/0/10 s/30 s/90 s vers les niveaux 1 à 5, compte à rebours sur le bâtiment et dans sa fiche. Voir JOURNAL.md.)* Façon
      Clash of Clans, demandé dès le 15/08 : instantané aux premiers
      niveaux, quelques secondes ensuite, plus long aux niveaux élevés, avec
      un compte à rebours visible sur le bâtiment. Si le jeu a déjà des
      temps, allonge seulement la fin de la courbe.

**2. La deuxième planète.** Allonzo choisit la deuxième planète et abandonne
l'idée de faire le tour de la première (barrée plus bas). Le jeu doit rester
jouable à chaque étape : rien de visible à moitié fait sur `main`.

- [x] **2e planète, étape 1 — la donnée.** *(2026-10-01 : fait — `planets.ts`, `currentPlanet` dans le store. Thème choisi : planète de cristal violet sous une aurore permanente, « Cristalline » ; à changer si Allonzo veut autre chose. Voir JOURNAL.md.)* Notion de planète courante
      (planète 1 = celle d'aujourd'hui) et fiche de la planète 2 : nom,
      ambiance, couleurs du sol et du ciel, décor, secteurs (sur le modèle
      de `zones.ts`). Rien de visible pour le joueur ; les sauvegardes
      existantes se chargent sans migration. Thème : si Allonzo ne l'a pas
      écrit ici avant ta séance, choisis-en un et écris-le en une phrase à
      la fin de cette case, pour qu'il puisse le changer.
- [x] **2e planète, étape 2 — l'afficher.** *(2026-10-02 : fait — sol, roche, ciel, décor de cristal et secteurs suivent `currentPlanet` ; test via `shot.mjs --planet cristalline`. Voir JOURNAL.md.)* Quand la planète courante est la
      2, la scène montre son sol, son ciel, son décor et ses couleurs.
      Accessible seulement en test (`shot.mjs` ou un drapeau de dev), pas
      encore depuis le jeu. Regarde la capture.
- [x] **2e planète, étape 3 — y aller et revenir.** *(2026-10-03 : fait — boutons Partir/Rentrer dans le panneau Empire, déblocage = les 4 secteurs de la Terre annexés, `planetSaves` dans la sauvegarde, parcours ajouté à `smoke.mjs`. Voir JOURNAL.md.)* Depuis le panneau
      Empire : partir sur la planète 2 et revenir, avec une condition de
      déblocage écrite dans le panneau. Chaque planète garde sa propre
      progression dans la sauvegarde. Ajoute l'aller-retour à `smoke.mjs`.
- [x] **2e planète, étape 4 — y construire.** *(2026-10-04 : fait — cœur rose propre à la planète, base de départ hutte + tourelle niveau 1 à l'arrivée (`startBase` dans `planets.ts`), construction vérifiée dans `smoke.mjs`. Voir JOURNAL.md.)* Son cœur de cristal et une
      base de départ ; les bâtiments s'y posent.
- [x] **2e planète, étape 5 — ses vagues.** *(2026-10-05 : fait — Géode (−40 % de dégâts reçus) et peloton propre à Cristalline. Voir JOURNAL.md.)* Des vagues propres à la planète
      2, avec au moins un monstre qu'on ne voit pas sur la première.
- [x] **2e planète, étape 6 — ce qu'elle rapporte.** *(2026-10-06 : fait — butin de vague en plus de matière floue et d'énergie de rire sur Cristalline ; 5 vagues tenues là-bas = tours de la Terre +15 %. Voir JOURNAL.md.)* Ce qui donne envie d'y
      aller : ses ressources, et un effet sur la planète 1 (sur le modèle
      des bonus de secteur). Puis coche aussi « Deuxième planète » plus bas.

**3. L'équilibrage du combat au ressenti** est déplacé tout en bas (« En
attente d'Allonzo ») : il le fera lui-même sur son iPhone. Ne le prends
plus.

### Suite de la liste (historique)

- [x] **Redessiner les bâtiments pour la vue de dessus.** Ils ont été dessinés
      de profil : portes, tabourets, cageots sont sur les façades, invisibles
      depuis la caméra qui les regarde d'en haut. Il leur faut des toits, des
      arêtes, une silhouette lisible à la verticale. C'est le plus gros
      chantier restant, et le plus visible. *(2026-08-15 : toit de la hutte
      refait, socle coloré ajouté à la tourelle, et surtout un bug qui rendait
      trois bâtiments sur six blancs et illisibles vu de dessus. Voir
      JOURNAL.md — il reste des tours d'amélioration possibles, notée en fin
      d'entrée.)*

- [x] **Un socle octogonal coloré sous chaque bâtiment.** *(2026-08-16 :
      anneau `ringGeometry` à 8 segments ajouté dans `BuildingWrapper`,
      généralisé aux six bâtiments. Voir JOURNAL.md.)*

- [x] **Pouvoir déplacer un bâtiment déjà posé.** *(2026-08-17 : bouton
      « déplacer » ajouté dans le panneau du bâtiment. Voir JOURNAL.md.)*

- [x] **Le panneau de construction est en anglais.** *(2026-08-17 : traduit,
      et le niveau 0 affiche désormais le rendement prévu au lieu de « — ».
      Voir JOURNAL.md.)*

- *(28/09 : « Régler l'équilibrage du combat au ressenti » déplacée tout en
  bas, section « En attente d'Allonzo ».)*

- [x] **Les monstres n'ont pas d'animation de mort.** *(2026-08-18 : corrigé —
      `damageEnemy` ne retire plus l'ennemi du magasin dès 0 pv, il y reste le
      temps de l'animation. Voir JOURNAL.md.)*

Là c'est moi (Allonzo) qui écrit à la main j'ai fait une petit session de documentation pour répertorier les défauts du jeux. Mais en gros ça fait partie des tâches à faire.
### [FEEDBACK & REWORK] Équilibrage, Système de Construction et Game Loop, écrit le 15/08


🛠️ 1. Système de Construction & Level Design (Grid / Placement)
Agrandissement de la Map : Les dimensions actuelles de la carte (bounds) sont trop restrictives.
Action : Augmenter la taille globale de la zone jouable (playable_area).
Flexibilité du Grid Placement : Le placement des bâtiments est trop rigide.
Action : Revoir la taille des colliders des bâtiments ou subdiviser la taille des cellules de la grille pour permettre un placement plus fin et modulable.
Clarté de l'UX/UI sur la map : La lisibilité entre les éléments interactifs et le décor statique (props) est confuse. Il est difficile de savoir où l'on peut construire.
Action : Ajouter un feedback visuel clair (ex: shader de surbrillance/outline sur les objets interactifs). Implémenter un calque (layer/overlay) vert/rouge lors du drag & drop d'un bâtiment pour indiquer clairement les zones constructibles vs bloquées.

🏗️ 2. Gestion des Bâtiments (Instanciation & Régressions)
~~Levée de la limite d'instanciation : Actuellement, le joueur est bloqué à une seule instance par type de bâtiment (Hutte, Tourelle).
Action : Supprimer le cap global (max_instances = 1) sur ces bâtiments de base. Permettre la construction de multiples Tourelles et Huttes, en gérant le coût incrémental si nécessaire.~~
*(2026-08-21 soir : fait — chaque type porte un `maxInstances` dans
`gamedata.ts` (3 huttes, 3 tourelles laser, 2 mortiers, 2 cryo, 2 tesla, 2
fermes). Les exemplaires supplémentaires prennent un identifiant dérivé
(`tourelle#2`), le premier gardant l'identifiant nu : aucune sauvegarde
existante n'a besoin de migration. Voir JOURNAL.md.)*
~~Correction de régression (Missing Scripts) : Certains bâtiments ont perdu leurs comportements/mécaniques spécifiques lors des dernières itérations.
Action : Restaurer la logique du bâtiment "Bar" (Spawner). Il doit à nouveau pouvoir générer/gérer les entités "Chasseurs spatiaux" (Space Hunters).~~
*(2026-08-21 soir : fait — `scene/Hunters.tsx`. Le Bar recrute un Chasseur
spatial par niveau ; ils patrouillent autour de lui et vont au-devant des
monstres pendant les vagues, avec une laisse de 9 unités. Voir JOURNAL.md.)*

⚖️ 3. Game Economy & Pacing (Ressources & Progression)
~~Buff du Tick Rate de la ressource de base (Boulons) : La récolte est beaucoup trop lente, même avec une Hutte améliorée.
Action : Réduire le time_between_ticks ou augmenter le yield_amount de base pour la génération de boulons. La boucle économique de base doit être plus généreuse.~~
*(2026-08-20 : fait — production passive de Boulons de la Hutte doublée à
chaque niveau (2/3/4/7/12 → 4/6/8/14/24 par seconde), coûts de construction
inchangés. Voir JOURNAL.md.)*
Refonte de la Time Curve (Pacing) : Le jeu manque de satisfaction immédiate. Le joueur attend trop longtemps au début.
Action : Implémenter une courbe de progression exponentielle pour les timers de construction/amélioration. Les 15 premières minutes de jeu doivent être ultra-rapides (timers très courts ou instantanés, beaucoup d'actions possibles) pour accrocher le joueur, avant de ralentir progressivement (comme le modèle de Clash of Clans).

⚔️ 4. Gestion et Équilibrage des Vagues (Wave Manager)
~~Logique de progression des vagues (Condition de victoire) : Le joueur ne doit pas pouvoir passer à la vague suivante s'il perd.
Action : Ajouter une logique de validation stricte dans le WaveManager. Bloquer l'incrémentation de l'index de la vague (wave_index) en cas de défaite. Si le joueur perd contre une vague spécifique, il doit rester sur cette même vague et la recommencer (bouton Retry) jusqu'à ce qu'il réussisse à la battre.~~
*(2026-08-19 : fait — `waveNumber` ne s'incrémentait déjà pas pendant une
défaite, mais rien n'empêchait la vague suivante de démarrer avec un index
supérieur au prochain lancement. Ajout d'un drapeau `waveFailed` dans
`store.ts` : `startWave` ne fait avancer l'index que si la dernière tentative
de la vague en cours a été gagnée, sinon il relance la même. Voir JOURNAL.md.
Le bouton reste « Lancer la vague » — pas de libellé « Retry » distinct,
comme pour le bouton déplacer/placer déjà signalé le 17/08.)*
~~Nerf de la difficulté (Spike à la vague 3) : La troisième vague agit comme un mur infranchissable (softlock de progression).
Action : Revoir le fichier de configuration du WaveSpawner pour la Vague 3. Réduire les HP, les dégâts ou le nombre d'ennemis spawnés pour lisser la courbe de difficulté entre la Vague 2 et la Vague 4.~~
*(2026-08-21 : fait — le nombre d'ennemis passait de 5 (vague 2) à 11 (vague
3), un bond de +120 % contre +2 pour les autres transitions : la formule
codait les vagues 1 et 2 en cas spéciaux (3, 5) puis basculait sur une autre
formule à partir de la vague 3. Remplacée par une seule formule linéaire
(3, 5, 7, 9…) dans `store.ts`. Les PV par monstre (`100 + vague*20`) n'avaient
pas ce problème, non touchés. Voir JOURNAL.md.)*
Instructions pour l'Agent IA : Merci d'analyser ces points, de proposer les modifications de code correspondantes (notamment sur les scripts de BuilderController, EconomyManager, WaveManager et les Prefabs associés) et d'ouvrir les Pull Requests nécessaires par feature.

### [SPRINT 21/08 au soir] Compte-rendu d'évaluation — état

Allonzo a fourni un second compte-rendu (onboarding, rétention, gameplay,
économie, environnement) lors d'une séance de sprint. Traité :

- [x] **Refonte du tutoriel** — treize cartes d'une phrase au lieu de cinq pavés.
- [x] **Clarté générale** — objectif courant toujours affiché, rôle et utilité
      de chaque bâtiment écrits partout où il apparaît, radar de vague.
- [x] **Rétention et gratification** — niveaux de commandant, récompenses,
      enchaînements, chiffres de dégâts, éclats, secousse, sons synthétisés.
- [x] **Diversité de l'arsenal** — mortier de zone, cryo ralentisseur, tesla
      multi-cible, et plusieurs exemplaires par type.
- [x] **Variété du bestiaire** — sept profils (rapide, tank, volant, kamikaze,
      spectre, soigneur), composition de vague annoncée à l'avance.
- [x] **Feedback d'amélioration** — chaque niveau change l'apparence.
- [x] **Surabondance des ressources** — gisements rares fortement ralentis,
      nouveaux puits (trois tours, renforcement du noyau).
- [x] **Utilité des bâtiments** — Bar, Antenne et Marché ont un effet réel.
- [x] **Map 3D sphérique** — la carte est la calotte d'une planète.

Reste ouvert (voir JOURNAL.md du 21/08 au soir pour le détail) :

- [x] **Agrandir la zone jouable.** *(2026-08-23 : `WORLD_RADIUS` porté de 14 à
      16 (+31 % de surface). La caméra n'a pas eu besoin d'être reprise — elle
      suit le héros à distance fixe, indépendante de la taille du plateau, ce
      que la note d'origine ne savait pas encore. Portée des tours et vitesse
      du héros **pas** retouchées à l'époque : elles couvraient une part
      légèrement plus petite du plateau. *(2026-08-24 : portées des quatre
      tours (`gamedata.ts`) recalibrées au même ratio que l'agrandissement
      (×16/14), pour retrouver la part de plateau couverte avant le 23/08.
      Vitesse et portée du héros (`Hero.tsx`) volontairement pas touchées —
      elles font partie de « l'équilibrage du combat au ressenti », réservé à
      un vrai appareil. Voir JOURNAL.md.)*
- [x] **Assouplir la grille de placement.** *(21/08 : fait — chaque bâtiment
      porte son `footprint` dans `gamedata.ts` et deux bâtiments se gênent si
      la distance de leurs centres est sous la somme de leurs rayons, au lieu
      d'un écart fixe de 3,4 pour tout le monde. Le socle coloré est dessiné à
      ce rayon exactement : l'anneau au sol est l'encombrement réel. Mesuré :
      +27 % d'emplacements valides pour les plus larges, +192 % pour l'antenne,
      personne n'en perd. Voir JOURNAL.md.)*
- [x] **Revoir les coûts en boulons du début de partie.** *(2026-08-22 :
      fait — coût en boulons du niveau 1 de chaque bâtiment rabote d'environ
      40 %. Voir JOURNAL.md.)*

### [SPRINT 2 — 21/08 au soir] Retour de playtest — état

Second compte-rendu de playtest, traité en quatre lots poussés au fil de l'eau.
**Tous les points sont traités.**

- [x] **Zones grisées → secteurs à annexer.** Quatre biomes (Cendre, Givre,
      Spores, Dunes), verrouillés derrière un cadenas puis jouables et
      constructibles. Voir `zones.ts`.
- [x] **Nettoyage de la map.** Arbres, rochers, buissons, géodes et champignons
      se déblaient contre une petite récompense, et cessent de bloquer le
      placement.
- [x] **Vision empire spatial.** Onglet Empire dans la feuille de construction,
      qui montre les secteurs et annonce la deuxième planète.
- [x] **Futures zones : d'autres cœurs.** Chaque zone porte déjà son `corePos`.
      La donnée est là ; le combat n'a encore qu'un cœur, celui du centre.
- [x] **Couleur du didacticiel.** Passée de l'ambre — déjà pris par le bouton de
      vague, la barre d'XP et la carte de niveau — au magenta, qui n'est utilisé
      nulle part ailleurs.
- [x] **Interface du cristal.** L'anneau porte son nom et ses chiffres, suit le
      code vert → ambre → rouge, et dit « réparé avant chaque vague ».
- [x] **Problème de son.** Il n'était pas cassé mais inaudible : volume doublé,
      nappe musicale continue ajoutée, déverrouillage réessayé à chaque geste.
- [x] **Rotation de la caméra.** Deux flèches et une boussole, plus les flèches
      du clavier. La direction du joystick tourne avec la vue.
- [x] **Nerf de la hutte.** Niveaux 4 et 5 seulement (14 → 11 et 24 → 16).
- [x] **Amélioration du héros.** Trois pistes chiffrées et deux pouvoirs actifs
      (Onde de choc, Surcharge).
- [x] **Freeze de début de vague.** Pire image au lancement d'une vague de 23
      monstres : 2184 ms → 719 ms, soit le coût d'une image au repos.

Ce qui reste ouvert vient du sprint précédent : agrandir la zone jouable du
plateau central (les secteurs annexés l'agrandissent déjà vers l'extérieur).
La grille de placement et les coûts en boulons du début ont depuis été
traités, voir plus haut.

### [PLAYTEST 22/08] Retour du lendemain — état

- [x] **Les zones ne servaient à rien une fois achetées.** Chacune donne
      maintenant un effet permanent chiffré et son propre gisement.
- [x] **« Deuxième planète » se lisait comme une serrure à ouvrir.** Reformulé
      en étape de développement annoncée, pas en contenu verrouillé.
- [x] **Le tutoriel disait « l'icône orange »** alors que la rangée de
      pastilles avait disparu et que le bouton clignote en magenta. Corrigé, et
      règle posée : le tutoriel ne nomme plus jamais une couleur.
- [x] **Placement des bâtiments au doigt.** Pose en deux temps (viser, puis
      « Poser ici ») et mât de visée qui dépasse du pouce.
- [x] **« Pendant les vagues c'est le bordel. »** L'interface se dévoile par
      paliers de niveau, et l'enchaînement ne s'affiche plus en double.
- [x] **Transition d'entrée en vague.** Bandeau « ATTAQUE — VAGUE N » avec la
      composition annoncée.
- [x] **Aperçus de personnages dans les fiches**, façon Clash of Clans.
- [x] **Limites de la sphère.** Le bord est expliqué par le décor et la face
      cachée a un relief. *Faire réellement le tour n'est pas fait* — voir
      ci-dessous.

- ~~**Faire le tour de la planète.** Demande de déplacer le héros en
      coordonnées sphériques : tout le jeu raisonne en (x, z) plat, et au-delà
      de l'équateur deux points de la sphère tombent sur le même (x, z). C'est
      une refonte du déplacement, du ciblage et du placement — pas un réglage.
      À traiter comme un chantier à part entière, ou à laisser de côté au
      profit d'une deuxième planète.~~ *(28/09 : écarté par Allonzo, au profit
      de la deuxième planète.)*
- [x] **Deuxième planète.** *(2026-10-07 : cochée, les six étapes sont faites. Voir JOURNAL.md.)* L'empire spatial promis. Le panneau Empire est le
      point d'entrée tout trouvé ; `zones.ts` montre comment découper un monde.
      *(28/09 : décidée par Allonzo, découpée en six étapes en haut de la
      liste. À cocher avec la dernière.)*

- [x] **Anneau de portée trompeur en déplaçant une tour améliorée.** *(trouvé
      et corrigé le 2026-08-25, aucune entrée du backlog n'étant traitable
      cette séance : les trois cases ci-dessus sont bloquées — vrai appareil
      requis, ou chantiers à part entière. Voir JOURNAL.md.)*

- [x] **Impossible de gérer la 2e ou 3e tour depuis le panneau Construire.**
      *(trouvé et corrigé le 2026-08-26, même situation que le 25/08 : les
      trois cases ci-dessus sont bloquées. Le bouton « Améliorer » d'un
      bâtiment à plusieurs exemplaires (tourelle, mortier, cryo, tesla…)
      visait toujours le premier posé, jamais le second ou le troisième —
      seul un tap direct dans la scène 3D y menait, sans rien pour le
      signaler dans le panneau. Voir JOURNAL.md.)*

- [x] **Le bonus de zone « Deux Chasseurs spatiaux de plus » (Jungle de
      Spores) ne faisait rien une fois le Bar au niveau max.** *(trouvé et
      corrigé le 2026-08-29, même situation que le 25/08 et le 26/08 : les
      trois cases ci-dessus sont bloquées. `Hunters.tsx` plafonnait le
      nombre de chasseurs à `hunterDefs.length` (4 personnages définis), et
      le Bar seul au niveau max en réclamait déjà 4 — le bonus de zone
      n'ajoutait donc jamais rien, au lieu des deux promis. Deux personnages
      ajoutés (`h5`, `h6`). Voir JOURNAL.md.)*

- [x] **`smoke.mjs` ne couvrait pas les bâtiments à plusieurs exemplaires ni
      le déplacement d'un bâtiment.** *(2026-08-27 : cinquième parcours
      ajouté — sélectionne la 2e tourelle par sa puce, la déplace, vérifie
      que la 1re ne bouge pas. Aurait attrapé le bug du 26/08 tout seul.
      Voir JOURNAL.md.)*

- [x] **Le parcours « caméra tournée + pose » de `smoke.mjs` est flaky.**
      *(2026-08-28 : les cinq points d'écran fixes ne retombaient plus
      fiablement sur une cible constructible une fois la caméra tournée —
      le test a échoué au tout début de cette séance. Remplacés par un
      balayage en grille qui s'arrête à la première cible valide. Voir
      JOURNAL.md.)*

- [x] **Le rayon d'attaque du héros restait à plat au sol contre un monstre
      volant (Écumeur).** *(trouvé et corrigé le 2026-08-30, même situation
      que le 25/08, le 26/08 et le 29/08 : les trois cases ci-dessus sont
      bloquées. Le héros vise et endommage bien les monstres volants
      (contrairement aux tours au sol), mais le rayon visuel ignorait leur
      altitude et s'arrêtait toujours à hauteur de main — il semblait tirer
      dans le vide sous la cible plutôt que de monter jusqu'à elle. Voir
      JOURNAL.md.)*

- [x] **Le même bug (rayon à plat contre un monstre volant) existait aussi
      pour les Chasseurs spatiaux du Bar.** *(trouvé et corrigé le
      2026-08-31, même situation que le 25/08, le 26/08, le 29/08 et le
      30/08 : les trois cases ci-dessus sont bloquées. La correction du
      30/08 n'avait touché que `Hero.tsx` ; `Hunters.tsx` a le même
      mécanisme de rayon et la même absence de filtre d'altitude sur le
      ciblage, donc le même défaut. Voir JOURNAL.md.)*

- [x] **L'enseigne néon du Bar devient un amas rose illisible dès le niveau
      2.** *(trouvé et corrigé le 2026-09-01, même situation que le 25/08 au
      31/08 : les trois cases ci-dessus sont bloquées. Les anneaux de
      l'enseigne étaient empilés debout, face à l'avant du bâtiment, pas à
      plat — vu de la caméra en plongée du jeu ils se chevauchent en un
      « 8 » rose flottant sur un poteau dès que le Bar dépasse le niveau 1.
      Visible sur `shot.mjs --village` (bar niveau 2) et `--arsenal` (niveau
      3). Voir JOURNAL.md.)*

- [x] **L'arc du Tesla restait à plat contre un monstre volant (Écumeur),
      même bug que le héros et les Chasseurs spatiaux.** *(trouvé et corrigé
      le 2026-09-02, même situation que le 25/08 au 01/09 : les trois cases
      ci-dessus sont bloquées. Le Tesla vise bien les volants (`hitsAir:
      true`, comme le Cryo-diffuseur), mais le journal du 31/08 avait conclu
      à tort que seuls `Hero.tsx` et `Hunters.tsx` dessinaient un rayon vers
      un point précis — l'arc du Tesla (`BuildingTesla` dans
      `Buildings.tsx`) fait exactement ça et avait le même défaut
      (`surfaceY(cible) + 0.7`, sans l'altitude de vol), jamais corrigé.
      Voir JOURNAL.md.)*

- [x] **Le conseil affiché à l'arrivée de l'Écumeur (vague 5) est faux : « les
      tourelles au sol ne le touchent pas ».** *(trouvé et corrigé le
      2026-09-03, même situation que le 25/08 au 02/09 : les trois cases
      ci-dessus sont bloquées. Deux tours au sol sur quatre (Cryo-diffuseur,
      Bobine Tesla, `hitsAir: true` dans gamedata.ts) touchent bel et bien
      l'Écumeur — seuls la tourelle laser et le mortier ne l'atteignent pas.
      Le texte, montré par `WaveRadar.tsx` au premier Écumeur de chaque
      partie, disait le contraire sans nuance et pouvait pousser le joueur à
      négliger Cryo et Tesla contre les volants. Voir JOURNAL.md.)*

- [x] **La fiche de la Ferme ment : « la seule source régulière de matière
      floue ».** *(trouvé et corrigé le 2026-09-04, même situation que le
      25/08 au 03/09 : les trois cases ci-dessus sont bloquées. Au moins cinq
      autres sources régulières existent : le gisement de base du plateau
      (`ResourceNodes.tsx`), les gisements des secteurs Toundra de Givre et
      Jungle de Spores une fois annexés (`zones.ts`), la récompense de chaque
      vague gagnée à partir de la vague 2 (`gamedata.ts`), la récompense de
      chaque montée de niveau du commandant paire (`progress.ts`), et le
      déblaiement d'une géode (`DECOR_REWARD.crystal` dans `store.ts`). Voir
      JOURNAL.md.)*

- [x] **La fiche de la Hutte ment : « même jeu fermé ».** *(trouvé et corrigé
      le 2026-09-05, même situation que le 25/08 au 04/09 : les trois cases
      ci-dessus sont bloquées. La production passive tourne sur un
      `setInterval` monté avec le composant React du jeu (`GameCanvas.tsx`,
      `PassiveTicker`) : rien ne s'accumule hors ligne, aucun mécanisme de
      rattrapage au chargement n'existe. Voir JOURNAL.md.)*

- [x] **La carte du Noyau de cristal exagère le gain des paliers 2 et 3.**
      *(trouvé et corrigé le 2026-09-06, même situation que le 25/08 au
      05/09 : les trois cases ci-dessus sont bloquées. Le texte affichait
      « Encaisse {rang+1} monstres de plus par vague », donc 1 puis 2 puis 3
      à mesure des achats — alors que `coreBreachDamage` (`gamedata.ts`)
      n'accorde jamais qu'un seul monstre de tolérance par palier, quel que
      soit le rang déjà atteint. Voir JOURNAL.md.)*

- [x] **Le chiffre flottant du déblayage d'une géode ne montrait que les
      boulons, jamais la matière floue.** *(trouvé et corrigé le 2026-09-07,
      même situation que le 25/08 au 06/09 : les trois cases ci-dessus sont
      bloquées. Voir JOURNAL.md.)*

- [x] **Le conseil d'arrivée du Bombeur exagère ses dégâts au noyau : « dégâts
      doublés ».** *(trouvé et corrigé le 2026-09-08, même situation que le
      25/08 au 07/09 : les trois cases ci-dessus sont bloquées. Voir
      JOURNAL.md.)*

- [x] **Le commentaire de code sur les tours (`gamedata.ts`) affirmait que le
      Tesla était la seule tour, avec le héros, à atteindre les monstres
      volants.** *(corrigé le 2026-09-09, même situation que le 25/08 au
      08/09 : les trois cases ci-dessus sont bloquées. Signalé imprécis
      depuis le 31/08 (le Cryo-diffuseur a aussi `hitsAir: true`) mais jamais
      corrigé, faute de mieux à traiter à chaque séance suivante. Cette fois,
      une recherche large de bug visuel ou de contenu erroné (panneaux
      Empire et secteur, fiche du commandant, montée de niveau, butin de
      vague, tutoriel, radar de vague, bâtiment posé dans une zone annexée)
      n'a rien trouvé de neuf : le commentaire signalé de longue date, dans
      le fichier même relu pendant cette recherche, a été corrigé à la
      place. Invisible au joueur, mais faux depuis huit séances. Voir
      JOURNAL.md.)*

- [x] **Le panneau Construire affichait un bloc de code mort (« Complet »)
      qui ne pouvait jamais s'afficher.** *(corrigé le 2026-09-10, même
      situation que le 25/08 au 09/09 : les trois cases ci-dessus sont
      bloquées. Signalé depuis le 09/09 comme code mort à nettoyer « si une
      séance future retouche ce fichier » — cette séance l'a retouché pour
      cette raison précise. Voir JOURNAL.md.)*

- [x] **Le conseil affiché à l'arrivée de l'Écumeur (vague 5) restait
      imprécis après sa première correction : « la plupart des tours au sol
      ne l'atteignent pas ».** *(corrigé le 2026-09-11, même situation que le
      25/08 au 10/09 : les trois cases ci-dessus sont bloquées. « La plupart »
      (majorité) pour 2 tours sur 4 (exactement la moitié : laser et mortier
      ne touchent pas les volants, cryo et tesla si) est un abus de langage —
      remplacé par « la moitié ». Voir JOURNAL.md.)*

- [x] **Un gros gain d'XP qui saute plusieurs niveaux d'un coup ne pouvait
      annoncer qu'un seul déblocage d'interface, jamais deux.** *(trouvé et
      corrigé le 2026-09-12, même situation que le 25/08 au 11/09 : les trois
      cases ci-dessus sont bloquées. Voir JOURNAL.md.)*

- [x] **La fiche d'une tour mentait sur ses dégâts une fois « Plaines de
      Cendre » annexée.** *(trouvé et corrigé le 2026-09-13, même situation
      que le 25/08 au 12/09 : les trois cases ci-dessus sont bloquées. Le
      panneau affichait le dps de base de `gamedata.ts`, jamais multiplié
      par le bonus de secteur (`zoneEffects().towerDamage`, +20 % une fois
      Cendres annexée) que lit pourtant la boucle de combat — contredisant
      le commentaire du fichier qui promettait « impossible qu'elles
      mentent ». Voir JOURNAL.md.)*

- [x] **La constante `GAME_VIEW_HEIGHT` du character-studio (bouton « taille
      jeu » de l'éditeur) était calculée à partir d'un mauvais décalage
      caméra.** *(trouvé le 2026-09-13, corrigé le 2026-09-14, même situation
      que le 25/08 au 13/09 : les trois cases ci-dessus sont bloquées.
      Correctif tout prêt laissé en fin d'entrée du 13/09 : le commentaire
      donnait `héros + (0, 14, 10)` comme décalage caméra du jeu, alors que
      `scene/Camera.tsx` utilise `(0, 13,5, 13)` depuis toujours. N'affecte
      que le bouton d'aperçu du studio, jamais vu du joueur. Voir JOURNAL.md.)*

- [x] **La barre de vie d'un monstre restait affichée, vide, pendant toute
      l'animation de mort.** *(signalé dès le 2026-08-09, jamais traité,
      corrigé le 2026-09-15, même situation que le 25/08 au 14/09 : les trois
      cases ci-dessus sont bloquées. `Enemies.tsx` n'affichait la plaque de vie
      que si `hpPercent < 1` : à 0 pv (mort, mais pas encore démonté — voir
      `isDead`), la condition restait vraie et la plaque vide restait visible
      tout l'écrasement. Voir JOURNAL.md.)*

- [x] **La caméra pouvait rester coincée dans le village de départ quand le
      héros s'éloigne loin au sud sans tourner la boussole.** *(signalé dès le
      2026-08-08, jamais traité (jugé trop risqué à corriger sans vrai
      appareil), corrigé le 2026-09-16, même situation que le 25/08 au 15/09 :
      les trois cases ci-dessus sont bloquées. `scene/Camera.tsx` calculait la
      hauteur de la caméra à partir du sol sous le héros mais la plaçait à une
      position `(x, z)` qui pouvait être bien plus proche du centre de la
      planète — la hauteur ne correspondait alors plus à l'endroit réel de la
      caméra, qui plongeait sous les toits du village. Corrigé en empêchant la
      caméra de se rapprocher du centre plus que le héros, sans toucher à la
      direction de la vue (`yaw`) ni aux commandes. Voir JOURNAL.md.)*

- [x] **Le panneau d'une Hutte (ou Ferme, ou Tourelle laser) au-delà du
      premier exemplaire promettait un villageois qui ne viendrait jamais.**
      *(trouvé et corrigé le 2026-09-17, même situation que le 25/08 au
      16/09 : les trois cases ci-dessus sont bloquées.
      `scene/Villagers.tsx` ne peuple que le premier exemplaire de chaque
      bâtiment (il itère sur l'identifiant de base dans `BUILDING_RESIDENT`,
      jamais `hutte#2`/`tourelle#3`), mais le panneau (`BuildingPopup.tsx`)
      affichait le même portrait et le même bandeau « OCCUPANT » pour tous
      les exemplaires, et le blurb de la Hutte affirmait « Un villageois
      vient s'y installer » quel que soit l'exemplaire. Voir JOURNAL.md.)*

- [x] **Le cristal du noyau tournait au rouge sous 50 % de vie, alors que le
      commentaire du fichier dit explicitement qu'il doit garder son cyan.**
      *(trouvé et corrigé le 2026-09-18, même situation que le 25/08 au
      17/09 : les trois cases ci-dessus sont bloquées.
      `CrystalCore.tsx` calculait `color` à partir de `isDanger` (santé du
      noyau), contredisant le docstring du fichier qui raconte justement
      avoir sorti le cristal de ce rôle après un playtest confus (« on ne
      comprend pas pourquoi il devient rouge ou bleu ») pour ne laisser le
      code vert/ambre/rouge qu'à l'anneau au sol. Voir JOURNAL.md.)*

- [x] **La jauge « noyau » du mini panneau de statut de vague (HUD, coin bas
      droit) restait toujours rouge, même à pleine vie.** *(trouvé et
      corrigé le 2026-09-19, même situation que le 25/08 au 18/09 : les
      trois cases ci-dessus sont bloquées. `HUD.tsx` colorait cette barre
      avec une classe Tailwind fixe (`from-red-600 to-red-400`) : seule sa
      largeur suivait `coreHp/coreMaxHp`, jamais sa couleur — alors que
      l'anneau 3D au sol autour du cristal (`CrystalCore.tsx`, `ringColor`)
      applique déjà la convention vert/ambre/rouge (seuils 60 %/30 %) pour
      cette même information. Voir JOURNAL.md.)*

- [x] **Le faisceau de la Tourelle laser avait une longueur fixe, trop
      courte pour la portée réelle de la tour.** *(trouvé et corrigé le
      2026-09-20, même situation que le 25/08 au 19/09 : les trois cases
      ci-dessus sont bloquées. Le rayon visible (`Buildings.tsx`,
      `BuildingTourelle`) était un cylindre positionné et dimensionné en
      dur (0,5 à 8,5 unités devant le canon), sans lien avec la distance
      réelle de la cible — alors que la portée de la tour va de 9,1 à 12
      unités selon le niveau, toujours au-delà. Le faisceau visible
      s'arrêtait donc systématiquement avant d'atteindre le monstre qu'il
      blessait réellement. Voir JOURNAL.md.)*

- [x] **La fiche de la Bobine Tesla mentait : « la seule tour qui abat les
      volants ».** *(trouvé et corrigé le 2026-09-21, même situation que le
      25/08 au 20/09 : les trois cases ci-dessus sont bloquées. Le
      Cryo-diffuseur a lui aussi `hitsAir: true` (`gamedata.ts`) à ses trois
      niveaux, bien utilisé en combat (`Buildings.tsx`, filtrage des cibles
      et dégâts de zone) — sa propre fiche le dit d'ailleurs (« volants
      compris »). Le commentaire de code équivalent (au-dessus de la
      définition des tours) avait déjà été corrigé le 09/09, mais pas le
      texte réellement affiché au joueur dans le panneau de construction
      (`BuildSheet.tsx`) et la fiche du bâtiment posé (`BuildingPopup.tsx`),
      qui rendent tous deux `data.blurb` directement. Voir JOURNAL.md.)*

- [x] **Le panneau Construire ne s'ouvrait jamais sur l'onglet Production
      pendant le tutoriel, contrairement à ce que le code disait faire.**
      *(trouvé et corrigé le 2026-09-22, même situation que le 25/08 au
      21/09 : les trois cases ci-dessus sont bloquées. `BuildSheet.tsx`
      initialisait l'onglet actif avec `useState<Tab>(tutorialStep === 2 ?
      'production' : 'defense')` — un initialiseur qui ne s'exécute qu'au
      montage. Or `BuildSheet` reste monté en permanence depuis le début de
      partie (`HUD.tsx` le rend toujours, seul `open` le montre ou le
      cache), et `tutorialStep` vaut `0` à ce moment-là : l'onglet restait
      figé sur Défense, jamais Production, quand le joueur atteignait
      vraiment l'étape « Choisissez la hutte : Onglet « Production » »
      (`Tutorial.tsx`). Voir JOURNAL.md.)*

- [x] **La fiche du Cryo-diffuseur mentait sur son ralentissement une fois
      « Toundra de Givre » annexée.** *(trouvé et corrigé le 2026-09-23,
      même situation que le 25/08 au 22/09 : les trois cases ci-dessus sont
      bloquées. Même défaut que la fiche d'une tour du 13/09 (dégâts non
      multipliés par le bonus de secteur), jamais corrigé pour le
      ralentissement : `BuildingPopup.tsx` (`TurretSheet`) affichait
      `stats.slow` brut (35/45/55 % selon le niveau du Cryo-diffuseur),
      alors que le combat (`scene/Enemies.tsx`, `zoneChill`) ajoute le bonus
      de froid de la Toundra de Givre (+12 %, plafonné à 85 %) au
      ralentissement réellement subi par les monstres. Un texte statique
      redondant dans `gamedata.ts` (`effect: 'Ralentit de 35 % dans un rayon
      de 5,7'`) affichait le même chiffre non corrigé ; supprimé plutôt que
      dupliqué, la fiche l'affiche déjà correctement via les lignes
      Ralentissement/Zone de gel. Voir JOURNAL.md.)*

- [x] **L'objectif « Une seconde hutte doublerait vos boulons » restait
      affiché bien après que la production ait cessé de doubler.**
      *(trouvé et corrigé le 2026-09-24, même situation que le 25/08 au
      23/09 : les trois cases ci-dessus sont bloquées. `objectives.ts`
      promettait un doublement fixe dès que le joueur n'avait qu'une seule
      hutte posée — vrai seulement si cette hutte est encore au niveau 1 (la
      seconde démarre toujours à ce niveau, +4 boulons/s). Cet objectif ne
      s'affichant qu'en dernier, après tous les paliers de mi-partie
      (vague 6+), la première hutte est le plus souvent déjà montée en
      niveau à ce moment-là — le message devient alors objectivement faux
      (ex. niveau 3 : 8 → 12 boulons/s, +50 %, pas +100 %). Le texte bascule
      maintenant sur « augmenterait » dès que le gain réel n'atteint plus le
      double. Voir JOURNAL.md.)*

- [x] **L'Onde de choc du héros touchait des monstres bien au-delà de ce que
      montrait son propre éclair visuel.** *(trouvé et corrigé le 2026-09-25,
      même situation que le 25/08 au 24/09 : les trois cases ci-dessus sont
      bloquées. Voir JOURNAL.md.)*

- [x] **Le radar de vague annonçait parfois un monstre qui n'apparaissait pas
      dans la vague.** *(trouvé et corrigé le 2026-09-26, même situation que
      le 25/08 au 25/09 : les trois cases ci-dessus sont bloquées. Voir
      JOURNAL.md.)*

- [x] **La fiche du Marché mentait sur son bonus de butin une fois « Dunes
      Dorées » annexée.** *(trouvé et corrigé le 2026-09-27, même situation
      que le 25/08 au 26/09 : les trois cases ci-dessus sont bloquées. Voir
      JOURNAL.md.)*

- [x] **Stats ★/crâne de la barre d'XP illisibles.** *(trouvé en jouant le 2026-10-15 : contraste et taille relevés. Voir JOURNAL.md.)*

- [x] **« Passer le tutoriel » illisible et trop petit.** *(trouvé en jouant le 2026-10-14 : contraste relevé, 44 px de haut. Voir JOURNAL.md.)*

- [x] **Légende de pose et bouton « Poser ici » illisibles.** *(trouvé en jouant le 2026-10-16 : contraste relevé. Voir JOURNAL.md.)*

- [x] **Boutons son / réinitialiser trop petits.** *(trouvé en jouant le 2026-10-17 : 44 px. Voir JOURNAL.md.)*

- [x] **Bandeau d'objectif par-dessus la barre d'XP.** *(trouvé en jouant le 2026-10-18 : bandeau descendu. Voir JOURNAL.md.)*

- [x] **Libellés du panneau de vague trop discrets.** *(trouvé en jouant le 2026-10-19 : contraste et taille relevés. Voir JOURNAL.md.)*

- [x] **Pastille « 3× Grognard » (radar de vague) trop petite.** *(trouvé en jouant le 2026-10-20 : texte 0,78 rem, marges élargies. Voir JOURNAL.md.)*

- [x] **Boutons « Annuler » / « Poser ici » trop bas (~36 px).** *(trouvé en jouant le 2026-10-21 : min-height 44 px. Voir JOURNAL.md.)*

- [x] **Légende « réparé avant chaque vague » sous « NOYAU » illisible.** *(trouvé en jouant le 2026-10-22 : 0,52 rem à blanc 45 %, passée à 0,66 rem / 75 %. Voir JOURNAL.md.)*
- [x] **Écusson de niveau (accès à la fiche du commandant) trop petit à toucher (36 px).** *(trouvé en jouant le 2026-10-23 : zone de toucher portée à 44 px sans changer l'aspect. Voir JOURNAL.md.)*
- [x] **Titre et compteurs de la barre d'XP trop petits.** *(trouvé en jouant le 2026-10-24 : 0,62→0,7 rem et 0,7→0,78 rem. Voir JOURNAL.md.)*
- [x] **Bouton « Passer le tutoriel » trop petit.** *(trouvé en jouant le 2026-10-25 : 0,7→0,78 rem. Voir JOURNAL.md.)*
- [x] **Panneau « VAGUE N » et détail d'objectif trop petits.** *(trouvé en jouant le 2026-10-26 : 0,7→0,78 rem et 0,65→0,74 rem, détail à 70 % de blanc. Voir JOURNAL.md.)*
- [x] **Libellé « enchaînement » du compteur de combo trop petit.** *(trouvé en jouant le 2026-10-27 : 0,58→0,7 rem, ambre 80 %→100 %. Voir JOURNAL.md.)*
- [x] **Compte à rebours des boutons de pouvoir trop petit.** *(trouvé en jouant le 2026-10-28 : 0,6→0,75 rem, blanc 80 %→100 %. Voir JOURNAL.md.)*
- [x] **Écran « Niveau supérieur » : textes trop petits et ternes.** *(trouvé en jouant le 2026-10-29 : titre, « Récompense », « Affichage débloqué » et « Touchez pour continuer » portés à 0,72–0,76 rem, contraste relevé. Voir JOURNAL.md.)*
- [x] **Petits textes des fiches bâtiment et commandant trop petits/ternes.** *(trouvé en jouant le 2026-10-30 : 0,6–0,65→0,72–0,74 rem, blanc 40→70 %. Voir JOURNAL.md.)*
- [x] **Petits textes de `ZonePopup` et `BuildSheet` trop petits/ternes.** *(trouvé en jouant le 2026-10-31 : 0,6–0,7→0,74 rem, blanc 35–50→70 %. Voir JOURNAL.md.)*
- [x] **Textes de `WaveOutcome` et `DecorPopup` trop petits/ternes.** *(trouvé en jouant le 2026-11-01 : 0,62–0,7→0,72–0,74 rem, blanc 40–50→70 %. Voir JOURNAL.md.)*
- [x] **Coûts d'amélioration (`HeroPanel`) et mention « en attente » du tutoriel trop petits.** *(trouvé en jouant le 2026-11-02 : 0,65–0,68→0,72–0,74 rem. Voir JOURNAL.md.)*
- [x] **« Gisement de énergie de rire » : élision manquante dans la fiche des Dunes Dorées et le panneau Empire.** *(trouvé en jouant le 2026-11-11 : `ZonePopup.tsx`, le nom de ressource porte maintenant sa préposition — « d’énergie de rire ». Voir JOURNAL.md.)*
- [x] **Le ciel de Cristalline est celui de la Terre : même géante violette (invisible sur fond violet), mêmes lunes.** *(trouvé en jouant le 2026-11-12 : `planets.ts` porte un `sky` par planète (géante, anneaux, lunes), lu par `Ground.tsx` ; depuis Cristalline on voit un monde vert et bleu à l'horizon. Voir JOURNAL.md.)*

- [x] **Portrait des fiches : le personnage est cadré trop bas, le haut du cadre est vide et le corps est coupé sous le menton ; celui de la tourelle (capuche) n'est qu'une bosse brune. Et le canevas ne remplit pas sa case (74 px sur 82).** *(trouvé en jouant le 2026-11-13 : `ui/CharacterPortrait.tsx` cadre la figurine entière par sa boîte englobante, et ne monte le canevas qu'une fois l'animation d'ouverture finie. Voir JOURNAL.md.)*
- [x] **Boutons « fermer » et « déplacer » des fiches trop petits pour le doigt.** *(trouvé en jouant le 2026-11-13, traité le 2026-11-14 : 44 px dans `BuildingPopup`, `BuildSheet`, `HeroPanel`, `ZonePopup`, `DecorPopup`. Voir JOURNAL.md.)*

- [x] **Puces numérotées des exemplaires dans le menu Construire trop petites pour le doigt.** Dans `BuildSheet`, les puces « 1 », « 2 »… qui ouvrent la fiche d'un exemplaire posé font 28 px (`w-7 h-7`), dans une colonne limitée à 4,5 rem. *(trouvé le 2026-11-14 en traitant les croix des fiches, non traité : une tâche par séance.)* *(traité le 2026-11-15 : rangée pleine largeur de boutons de 44 px « n°1 Améliorer ». Voir JOURNAL.md.)*
- [x] **Boutons « Placer » et « Améliorer / Construire » du menu Construire trop bas pour le doigt.** Dans `BuildSheet`, ils mesurent 29 et 31 px de haut (`py-1.5`), empilés à 6 px l'un de l'autre dans la colonne de droite ; le HUD et les fiches sont à 44 px. Les porter à 44 px allonge chaque carte (deux boutons empilés = 94 px) : revoir la disposition. *(mesuré le 2026-11-15 en traitant les puces, non traité : une tâche par séance.)* *(traité le 2026-11-16 : un seul bouton de 44 px dans la colonne de droite, l'exemplaire posé descend dans la rangée du dessous ; « Renforcer » du noyau aussi. Voir JOURNAL.md.)*
- [x] **Les étiquettes des bâtiments posés mais non bâtis passent par-dessus le menu Construire, et à l'envers.** Feuille ouverte, « TOURELLE LASER » et « BAR SPATIAL » (étiquettes de la scène 3D) se dessinent au-dessus des cartes, en miroir. Vu avec une sauvegarde de test où tourelle et bar sont posés à niveau 0 ; à reproduire d'abord avec une partie normale. *(vu le 2026-11-16 sur les captures du menu, non traité : une tâche par séance.)* *(traité le 2026-11-17 : étiquettes à plat sur l'écran et rangées sous le HUD, `scene/Buildings.tsx`. Voir JOURNAL.md.)*
- [x] **Sur un petit téléphone (360 px de large), la rangée du haut passe sur deux lignes dès que les compteurs ont cinq chiffres : le bouton « réinitialiser » tombe sur l'écusson de niveau et le bandeau d'objectif recouvre la barre d'XP.** *(trouvé en jouant le 2026-11-18 à 360×640, taille jamais regardée : rangée sur une seule ligne, compteurs abrégés au-delà de 9999 (« 12k », « 1,2M »), « Sûr ? » dans le bouton de 44 px. Voir JOURNAL.md.)*
- [x] **À 360×640, pendant le tutoriel, le bouton « Passer le tutoriel » se pose sur l'étiquette « NOYAU 100 / 100 » de la scène : les deux textes se mélangent.** Vu sur une partie neuve (`shot.mjs --empty` à 360×640 — l'outil ne prend pas la taille en option, passer par un script maison avec `openGame(..., { viewport })`). À 430×900 les deux sont séparés. *(vu le 2026-11-18, non traité : une tâche par séance.)* *(traité le 2026-11-19 : « Passer » est dans la carte, au bout du fil d'avancement, `ui/Tutorial.tsx`. Voir JOURNAL.md.)*
- [x] **Sur un très petit écran (320×568), et à 360×640 sur les cartes de tutoriel à deux lignes (« La hutte »), la carte du tutoriel recouvre le haut de l'étiquette « NOYAU » : on ne lit plus que « réparé avant chaque vague ».** Plus de textes mélangés (la carte est opaque), mais le compteur du noyau est caché. Pistes : étiquette du noyau plus basse sur écran court, ou carte plus compacte. Au passage, à 320 px « Construire » et « Lancer la vague 1 » se touchent en bas. *(vu le 2026-11-19, non traité : une tâche par séance.)* *(traité le 2026-11-20 : l'étiquette du noyau bascule sous le cristal quand la carte la recouvrirait, `scene/CrystalCore.tsx` + `hudClearance.ts` ; boutons du bas resserrés sous 340 px. Voir JOURNAL.md.)*
- [x] **En paysage (844×390), l'étiquette « NOYAU » passe sous le bandeau d'objectif, et le village est petit et collé en haut de l'écran.** Le jeu n'a jamais été regardé téléphone couché. À juger d'abord : soit le paysage est pris en charge (recadrer la caméra, dégager l'étiquette), soit on affiche « tournez votre téléphone ». *(vu le 2026-11-18, non traité.)* *(traité le 2026-11-21 : le paysage est pris en charge — compteurs et barre d'XP côte à côte, caméra rapprochée, carte du tutoriel rangée à droite. Voir JOURNAL.md.)*
- [x] **Téléphone couché : les feuilles et les écrans de fin n'ont pas été regardés.** La vue de jeu, le tutoriel, la pose et une vague tiennent à 844×390 et 667×375 (`shot.mjs --landscape`). Restent à ouvrir un par un : le menu Construire (on n'y voit qu'une carte et demie à la fois — une feuille latérale ou deux colonnes ?), les fiches de bâtiment, de zone et du commandant, l'écran de fin de vague, l'annonce de vague, et les boutons de pouvoir au-dessus de « Construire » (peuvent toucher les flèches de vue). *(vu le 2026-11-21, non traité.)* *(traité le 2026-11-22 : tout ouvert à 844×390 avec `screens.mjs`. Corrigé : les flèches de vue recouvraient le premier pouvoir — debout aussi —, la fiche de zone sortait par le haut, menu Construire et fiche du commandant passent sur deux colonnes. Fin de vague et annonce tenaient déjà. Voir JOURNAL.md.)*
- [x] **Téléphone couché : la fiche de bâtiment demande de défiler pour atteindre le coût et le bouton « Améliorer ».** À 844×390 on voit l'en-tête, l'occupant et les stats ; « Coût du niveau suivant » commence au bord bas. Elle défile (rien n'est perdu), mais une mise en deux colonnes comme la fiche de zone la ferait tenir. Au passage, un téléphone plus étroit couché (568×320) n'a jamais été mesuré. *(vu le 2026-11-22, traité le 2026-11-23 : deux colonnes couché, en-tête fixe et corps défilant, `ui/BuildingPopup.tsx` ; mesuré à 568×320. Voir JOURNAL.md.)*
- [x] **À 360 px de large, l'en-tête de la fiche de bâtiment passe sur deux lignes : « Niveau 2 » puis « / 5 » seul dessous, la pastille « DÉFENSE » collée au bouton « déplacer ».** Debout, préexistant (vu identique avant et après le 2026-11-23). Piste : pastille du rôle sous le niveau, ou `whitespace-nowrap` sur « Niveau N / M ». *(2026-11-24 : fait — « Niveau N / M » ne se coupe plus, la pastille passe entière sous le niveau quand la place manque. Voir JOURNAL.md.)*
- [x] **À 320 px de large, le nom du bâtiment est tronqué dans l'en-tête de sa fiche (« Tourell… »).** Préexistant : les deux boutons ronds de 44 px (déplacer, fermer) et l'icône de 48 px ne laissent que ~100 px au titre. Piste : icône plus petite ou boutons moins espacés sous 340 px, ou titre sur deux lignes. *(vu le 2026-11-24, traité le 2026-11-25 : le nom passe sur deux lignes au lieu d'être coupé, en-tête resserré sous 340 px, `ui/BuildingPopup.tsx`. Voir JOURNAL.md.)*
- [x] **Au-delà de six monstres, la vague n'arrivait jamais entière : les suivants disparaissaient et repartaient du bord à chaque tir, et le jeu finissait par lever une erreur React (« Maximum update depth exceeded »).** *(trouvé en jouant six vagues d'affilée le 2026-11-26, traité le même jour : l'apparition échelonnée de `scene/Enemies.tsx` se relançait à chaque coup porté. Les vagues 3 et suivantes sont donc plus dures qu'avant — c'est leur vraie difficulté. Voir JOURNAL.md.)*
- [x] **Aucune vérification ne joue au-delà de la vague 1.** `wave.mjs --check` lance la vague 1 (3 monstres) : le défaut du 2026-11-26 (vagues de plus de six monstres, chasseurs du Bar) a vécu des semaines sans qu'aucun outil le voie. Ajouter à `tools/game-check/` un scénario qui joue une vague tardive (par exemple la 5, village bâti avec Bar) et échoue s'il y a une erreur console, ou si un monstre monté est démonté avant sa mort. *(vu le 2026-11-26, non traité : une tâche par séance. Le script d'essai est décrit dans le journal.)* *(traité le 2026-11-30 : `wave.mjs --check` joue un troisième scénario, la vague 5 ; seul : `wave.mjs --tardive`. Voir JOURNAL.md.)*
- [x] **Tutoriel : hutte posée mais pas payée, la carte restait sur « La hutte — elle fabrique des boulons ».** Le joueur touche « Construire » (qui clignote) sans lire les cartes suivantes, pose la hutte, ferme la fiche : la seule consigne utile, « Payez-la », était quatre « Suivant » plus loin. *(trouvé en jouant une partie neuve au doigt le 2026-12-02, traité le même jour : la carte saute à « Payez-la » dès que la hutte est posée, et dit de toucher la hutte, `ui/Tutorial.tsx`. Voir JOURNAL.md.)*
- [x] **Tutoriel : ramasser n'importe quelle ressource valide l'étape « boulons ».** Partie neuve, glisser vers la droite depuis le départ : le héros traverse le gisement de matière floue, l'étape 1 est validée avec 0 boulon ramassé et ses trois cartes (« Les boulons », « Où en trouver », « Récoltez ») ne sont jamais affichées — on arrive à « La hutte » sans savoir ce qu'est un boulon. `scene/ResourceNodes.tsx` envoie `notifyTutorial('harvest')` pour toute ressource. À juger : ne valider que sur des boulons, ou accepter mais montrer quand même la carte « Les boulons ». *(vu le 2026-12-02, non traité : une tâche par séance.)* *(traité le 2026-12-03 : seuls les boulons valident l'étape, `scene/ResourceNodes.tsx`. Voir JOURNAL.md.)*
- [x] **Tutoriel : première vague perdue, la carte disait « Bravo ! Le village est à vous, commandant » juste au-dessus du panneau « Défaite… » ; et pendant la vague elle répétait « Lancez ! Bouton « Lancer la vague », en bas à droite » alors que le bouton avait disparu.** *(trouvé en jouant l'étape « vague » d'une partie neuve le 2026-12-04, traité le même jour : « Défendez ! » pendant la vague, « Raté… » puis « Un conseil » après une défaite, `ui/Tutorial.tsx`. Voir JOURNAL.md.)*
- [x] **Téléphone couché, pendant le tutoriel : le panneau de fin de vague (« Défaite… », « Vague 1 repoussée ! ») recouvre le bord gauche de la carte du tutoriel.** À 844×390 la carte est rangée à droite sous la barre d'XP et le panneau, centré, lui mange le début de ses deux lignes. Ne dure que le temps du panneau (il se ferme au toucher). Pistes : panneau décalé à gauche quand le tutoriel est affiché couché, ou carte masquée tant que le panneau est ouvert. *(vu le 2026-12-04, non traité : une tâche par séance.)* *(traité le 2026-12-07 : le panneau se centre à gauche de la carte. Voir JOURNAL.md.)*
- [x] **Bandeau d'objectif : « Une seconde hutte augmenterait vos boul… » coupé à 430 px**, l'objectif qui reste affiché pendant toute la fin de partie tant qu'on n'a qu'une hutte ; et à 320 px « Reprenez la vague… » perdait son numéro dès la vague 10. *(trouvé en jouant les vagues 7 à 10 le 2026-12-08, traité le même jour : deux libellés raccourcis dans `objectives.ts`. Voir JOURNAL.md.)*
- [x] **Pendant une vague, les chiffres de dégâts passent par-dessus l'étiquette « NOYAU 100 / 100 »** et la rendent illisible au moment où on la regarde (vu vague 10, village complet : « 100 / -55 »). Le panneau « Vague n » en bas à droite redit les points du noyau, donc gênant sans être bloquant. Pistes : étiquette au-dessus des chiffres (ordre d'empilement), ou chiffres éclaircis quand ils la croisent. *(vu le 2026-12-08, non traité : une tâche par séance.)* *(traité le 2026-12-09 : un chiffre qui croise l'étiquette tombe à 10 % d'opacité, `ui/Popups.tsx`. Voir JOURNAL.md.)*
- [x] **Pendant une vague, les flèches de menace se posent sur le HUD** : sur le mot « noyau » du panneau de vague en bas à droite (« n▼15y »), sur les boutons de pouvoir, sur « Construire ». *(trouvé en regardant l'annonce de vague à 390×844 le 2026-12-10, traité le même jour : les flèches contournent les blocs du HUD, `ui/ThreatMarkers.tsx`. Voir JOURNAL.md.)*
- [x] **Les nombres à virgule s'écrivent avec un point** : « Portée 9.8 → 10.5 » dans la fiche de bâtiment, « +0.0 unités → +0.9 » dans la fiche du commandant. En français c'est « 9,8 ». `toFixed` dans `ui/BuildingPopup.tsx` et `ui/HeroPanel.tsx`. *(vu le 2026-12-10, non traité : une tâche par séance.)* *(traité le 2026-12-14 : `formatDecimal` dans `gamedata.ts`, employé aux cinq endroits. Voir JOURNAL.md.)*
- [x] **À 320×568, pendant une vague, les boutons de vue et de pouvoirs remontent au milieu de l'écran**, par-dessus le village : le panneau de vague (128 px de haut) partage sa rangée avec « Construire » et pousse la rangée du dessus. Pistes : panneau de vague plus bas sur écran court, ou pouvoirs à côté de « Construire ». *(2026-12-15 : fait — le bas du HUD passe de deux rangées à deux colonnes : vue au-dessus de « Construire », pouvoirs au-dessus du panneau de vague. Voir JOURNAL.md.)*
- [x] **`smoke.mjs` échoue sur « deux tourelles + déplacer la seconde »** *(2026-12-16 : fait — le scénario visait un `title` devenu `aria-label` ; le jeu n'avait pas régressé. Voir JOURNAL.md.)* : `locator.click: Timeout 30000ms exceeded`, les six autres scénarios passent. Échoue à l'identique sur `main` (0e37ec6), donc antérieur au 2026-12-15. Commencer par savoir lequel des clics n'aboutit (« Construire », la puce « Tourelle laser n°2 — améliorer », « Déplacer ce bâtiment ») : soit le jeu a régressé, soit le scénario vise un libellé qui a changé. *(vu le 2026-12-15, non traité : une tâche par séance.)*
- [x] **Menu Construire : l'en-tête de la carte « Noyau de cristal » se coupe en quatre morceaux** — « Noyau de / cristal » et « rang / 0/3 », chacun sur deux lignes, à 390 px comme à 320. C'est la première carte de l'onglet Défense. *(trouvé en passant les écrans en revue le 2026-12-17, traité le même jour : nom et rang insécables, le rang passe sous le nom, `ui/BuildSheet.tsx`. Voir JOURNAL.md.)*
- [ ] **Menu Construire à 320 px : « Tourelle laser » est tronqué en « Tourelle l… »** alors que le compteur « 1/3 » garde sa place à droite. Même remède possible que pour le noyau (le compteur passe sous le nom) ou nom sur deux lignes. Vérifier les autres onglets à 320 et 360. *(vu le 2026-12-17, non traité : une tâche par séance.)*

### En attente d'Allonzo — ne pas prendre

Demande de jouer sur un vrai iPhone : c'est Allonzo qui la fera. Ne la prends
pas et ne la cite plus comme blocage dans le journal.

- [ ] **Régler l'équilibrage du combat au ressenti.** Portée et dégâts du héros
      (`HERO_RANGE`, `HERO_DPS` dans `Hero.tsx`) sont un premier jet posé sans
      pouvoir juger : le rendu logiciel tourne à quelques images par seconde. À
      reprendre sur un vrai appareil. *(28/09 : déplacée ici par Allonzo.)*

## Fait

Voir `JOURNAL.md` — l'agent y consigne chaque séance.
