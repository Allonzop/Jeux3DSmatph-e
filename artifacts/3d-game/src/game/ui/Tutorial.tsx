import React, { useEffect, useRef, useState } from 'react';
import { useGameStore, TUTORIAL_DONE } from '../store';
import { motion, AnimatePresence } from 'framer-motion';
import { sfx } from '../sfx';
import { hudClearance } from '../hudClearance';
import { TUTORIAL_COLOR, TUTORIAL_BORDER, TUTORIAL_GLOW } from './tutorialTheme';

/**
 * Le tutoriel, en petites bouchees.
 *
 * L'ancienne version tenait en cinq cartes, mais chacune etait un pave de
 * trois a quatre lignes : « les textes actuels sont de trop gros pavés », dit
 * le retour d'evaluation, « le joueur passe les dialogues sans lire ».
 *
 * Meme contenu, redecoupe en **treize cartes d'une phrase**. La regle qu'on
 * s'impose : un titre de trois mots, une phrase de dix mots au plus, une seule
 * idee. Ce qui ne rentre pas devient la carte suivante.
 *
 * ## Une regle : le tutoriel ne nomme jamais une couleur
 *
 * Une carte disait « touchez l'icone orange, tout en bas ». Il n'y avait plus
 * d'icone orange en bas depuis que la rangee de pastilles a ete remplacee par
 * un bouton « Construire » — et le bouton en question clignote en magenta.
 * Le joueur cherchait une couleur qui n'existait pas, au milieu d'une carte
 * elle-meme magenta. Le texte n'avait pas suivi la refonte de l'interface.
 *
 * Une couleur se change en une ligne dans un theme ; un libelle et une
 * position, non. **Les cartes designent donc ce qu'elles visent par son
 * libelle exact et son coin de l'ecran, jamais par sa teinte.** C'est ce qui
 * rend le tutoriel insensible aux changements de palette — et il y en aura
 * d'autres.
 *
 * Le decoupage est purement d'affichage. Le magasin garde ses cinq etapes
 * (`tutorialStep`) et ses quatre evenements declencheurs : les sauvegardes en
 * cours de tutoriel restent valides, et `TutorialHighlight` continue de
 * pointer la bonne cible. Les sous-cartes sont un etat local, remis a zero des
 * que l'etape du magasin change.
 */

type Card = {
  title: string;
  text: string;
  /** true = la carte attend l'action du joueur ; sinon un bouton « Suivant ». */
  waits?: boolean;
};

const CARDS: Card[][] = [
  // Etape 0 — se deplacer
  [
    { title: 'Bienvenue !', text: 'Vous commandez ce village spatial.' },
    { title: 'Le cristal', text: 'Ce gros cristal au centre, c’est votre vie.' },
    { title: 'S’il tombe…', text: 'Vous perdez la vague. Protégez-le.' },
    { title: 'À vous', text: 'Glissez le pouce sur l’écran pour marcher.', waits: true },
  ],
  // Etape 1 — recolter
  [
    { title: 'Les boulons', text: 'C’est la monnaie. Tout se paie avec.' },
    { title: 'Où en trouver', text: 'Dans les cristaux gris, là-bas.' },
    { title: 'Récoltez', text: 'Marchez dessus : ça se ramasse tout seul.', waits: true },
  ],
  // Etape 2 — batir
  [
    { title: 'La hutte', text: 'Elle fabrique des boulons pendant que vous jouez.' },
    { title: 'Ouvrez le chantier', text: 'Bouton « Construire », en bas à gauche.' },
    { title: 'Choisissez la hutte', text: 'Onglet « Production », puis « Placer ».' },
    { title: 'Visez', text: 'Glissez le doigt sur le sol, puis « Poser ici ».' },
    { title: 'Payez-la', text: 'Touchez la hutte, puis «\u00A0Construire\u00A0» dans sa fiche.', waits: true },
  ],
  // Etape 3 — la vague
  [
    { title: 'Les monstres', text: 'Ils foncent droit sur le cristal.' },
    { title: 'Vous tirez seul', text: 'Approchez-vous : le héros vise le plus proche.' },
    { title: 'La règle', text: 'Plus de la moitié passe = cristal détruit.' },
    { title: 'Lancez !', text: 'Bouton « Lancer la vague », en bas à droite.', waits: true },
  ],
  // Etape 4 — c'est fini
  [
    { title: 'Bravo !', text: 'Le village est à vous, commandant.' },
    { title: 'La suite', text: 'Touchez un bâtiment pour voir ce qu’il fait.' },
  ],
];

/** Etape « batir » du magasin, et sa carte « Payez-la » (la derniere). */
const BUILD_STEP = 2;
const PAY_CARD = CARDS[BUILD_STEP].length - 1;

/** Etape « la vague » du magasin, et l'etape de cloture qui la suit. */
const WAVE_STEP = 3;
const END_STEP = TUTORIAL_DONE - 1;

/**
 * Pendant la vague du tutoriel. La carte restait sur « Lancez ! Bouton
 * « Lancer la vague », en bas a droite » alors que le bouton avait disparu
 * et que les monstres arrivaient : la seule consigne utile a ce moment-la
 * est de s'en approcher.
 */
const FIGHT_CARD: Card = {
  title: 'Défendez !',
  text: 'Approchez-vous des monstres : le héros tire seul.',
  waits: true,
};

/**
 * Cloture quand la premiere vague est perdue — le cas ordinaire d'un joueur
 * qui regarde sans bouger. « Bravo ! Le village est a vous » s'affichait
 * alors juste au-dessus du panneau « Defaite… ». Le conseil reprend le
 * libelle du bandeau d'objectif qui apparait ensuite.
 */
const DEFEAT_CARDS: Card[] = [
  { title: 'Raté…', text: 'Rien de grave : le cristal sera réparé.' },
  { title: 'Un conseil', text: 'Bâtissez une tourelle laser, puis relancez la vague.' },
];

/** Demi-largeur de l'étiquette « NOYAU » de la scène, marge comprise (px). */
const LABEL_REACH = 82;

export function Tutorial() {
  const step = useGameStore(state => state.tutorialStep);
  const skipTutorial = useGameStore(state => state.skipTutorial);
  const advanceTutorial = useGameStore(state => state.advanceTutorial);
  const [readCard, setCard] = useState(0);
  // Les cartes d'une etape se lisent avec « Suivant », mais le joueur n'attend
  // pas d'avoir tout lu pour agir : le bouton « Construire » clignote, il le
  // touche des la premiere carte, choisit la hutte et la pose. La carte
  // restait alors sur « La hutte — elle fabrique des boulons », quatre
  // « Suivant » avant la seule consigne encore utile. Une fois la hutte posee
  // mais pas payee, on saute donc droit a « Payez-la ».
  const hutPosed = useGameStore(
    state => !!state.buildingPositions['hutte'] && (state.buildingLevels['hutte'] ?? 0) === 0,
  );
  const card = step === BUILD_STEP && hutPosed ? Math.max(readCard, PAY_CARD) : readCard;
  const fighting = useGameStore(state => state.waveActive) && step === WAVE_STEP;
  // L'issue est effacee des que le joueur ferme le panneau de fin de vague,
  // alors que les cartes de cloture defilent encore : on la retient ici. En
  // cas de defaite le magasin ecrit l'issue avant de changer d'etape, donc
  // elle est deja la au premier rendu de la cloture.
  const outcome = useGameStore(state => state.lastWaveOutcome?.type);
  const lostRef = useRef(false);
  if (step !== END_STEP) lostRef.current = false;
  else if (outcome) lostRef.current = outcome === 'defeat';
  const lost = lostRef.current;

  // Chaque etape du magasin repart de sa premiere carte.
  useEffect(() => { setCard(0); }, [step]);

  const cards = step === END_STEP && lost ? DEFEAT_CARDS : CARDS[step];

  // La derniere etape n'attend aucune action : elle defile puis se ferme.
  useEffect(() => {
    if (step !== TUTORIAL_DONE - 1 || !cards) return undefined;
    const t = setTimeout(() => {
      if (card < cards.length - 1) setCard((c) => c + 1);
      else advanceTutorial();
    }, 3200);
    return () => clearTimeout(t);
  }, [step, card, cards, advanceTutorial]);

  // La scene doit savoir jusqu'ou descend la carte : l'etiquette du noyau
  // passe sous le cristal quand la carte la recouvrirait (ecran court, carte
  // a deux lignes). `offsetTop/offsetHeight` ignorent les transformations,
  // donc l'animation d'entree ne fausse pas la mesure ; le ResizeObserver
  // suit les changements de carte comme les rotations d'ecran.
  const boxRef = useRef<HTMLDivElement>(null);
  const shown = step < TUTORIAL_DONE && !!cards?.[card];
  useEffect(() => {
    const el = boxRef.current;
    if (!shown || !el) return undefined;
    // Téléphone couché : la carte est rangée à droite, sous la barre d'XP.
    // Si elle ne passe plus au-dessus de l'étiquette (centrée, ~160 px de
    // large), il n'y a rien à dégager. Le `translate` du bloc est statique,
    // donc `getBoundingClientRect` donne ici sa vraie place.
    const measure = () => {
      const r = el.getBoundingClientRect();
      const cx = window.innerWidth / 2;
      const overLabel = r.left < cx + LABEL_REACH && r.right > cx - LABEL_REACH;
      hudClearance.top = overLabel ? el.offsetTop + el.offsetHeight : 0;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      hudClearance.top = 0;
    };
  }, [shown]);

  if (step >= TUTORIAL_DONE || !cards) return null;
  const def = fighting ? FIGHT_CARD : cards[card];
  if (!def) return null;

  const isLastStep = step === TUTORIAL_DONE - 1;
  const next = () => {
    sfx.tap();
    if (card < cards.length - 1) setCard(card + 1);
  };

  return (
    <div
      ref={boxRef}
      className="absolute left-1/2 -translate-x-1/2 pointer-events-none w-[min(21rem,88vw)] couche:w-[min(21rem,35vw)] couche:left-auto couche:translate-x-0 couche:right-[calc(0.75rem+var(--safe-right))]"
      style={{ top: 'calc(var(--hud-stack) - 0.1rem + var(--safe-top))' }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={fighting ? 'combat' : `${step}-${card}${lost ? '-perdu' : ''}`}
          initial={{ opacity: 0, y: -10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ duration: 0.18 }}
          className="w-full bg-[#1a1f35f2] backdrop-blur-md border rounded-2xl px-4 py-3"
          style={{ borderColor: TUTORIAL_BORDER, boxShadow: TUTORIAL_GLOW }}
        >
          {/* Fil d'avancement : une barre par etape, remplie jusqu'a la courante.
              Le joueur voit combien il en reste — c'est ce qui evite le
              sentiment de tunnel sans fin qui pousse a tout passer. */}
          <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 flex gap-1">
              {CARDS.map((group, i) => (
                <div key={i} className="flex-1 h-[3px] rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: TUTORIAL_COLOR,
                      width: i < step ? '100%' : i === step ? `${fighting ? 100 : ((card + 1) / group.length) * 100}%` : '0%',
                    }}
                  />
                </div>
              ))}
            </div>
            {/* « Passer » vit dans la carte, au bout du fil d'avancement.
                C'etait un bouton translucide pose *sous* la carte : sur un
                petit telephone (360×640) il tombait pile sur l'etiquette
                « NOYAU 100 / 100 » de la scene et les deux textes se
                melangeaient. La carte est opaque et ne grandit pas ; les
                marges negatives donnent 44 px au doigt sans epaissir la rangee. */}
            {!isLastStep && (
              <button
                onClick={() => { sfx.tap(); skipTutorial(); }}
                aria-label="Passer le tutoriel"
                className="pointer-events-auto shrink-0 -my-5 -mr-3 px-3 min-h-[44px] flex items-center text-white/75 hover:text-white text-[0.72rem] uppercase tracking-wider font-bold"
              >
                Passer
              </button>
            )}
          </div>

          <div
            className="font-black uppercase tracking-wider text-[clamp(0.78rem,3.4vw,0.92rem)]"
            style={{ color: TUTORIAL_COLOR }}
          >
            {def.title}
          </div>
          <p className="text-white text-[clamp(0.82rem,3.6vw,0.95rem)] leading-snug mt-0.5">
            {def.text}
          </p>

          {!def.waits && !isLastStep && (
            <button
              onClick={next}
              className="pointer-events-auto mt-2.5 w-full text-white font-black uppercase tracking-wider text-xs py-2 rounded-xl active:scale-[0.98] transition-transform"
              style={{ backgroundColor: TUTORIAL_COLOR, boxShadow: '0 3px 0 #a1176f' }}
            >
              Suivant
            </button>
          )}
          {def.waits && (
            <div
              className="mt-2 flex items-center gap-1.5 text-[0.74rem] font-bold uppercase tracking-wider"
              style={{ color: TUTORIAL_COLOR }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: TUTORIAL_COLOR }}
              />
              À vous de jouer
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
