import React from 'react';
import { useGameStore, ResourceType } from '../store';
import {
  buildingData,
  instanceNumber,
  ROLE_LABEL,
  BUILDING_RESIDENT,
  MARCHE_LOOT_BONUS,
  upgradeDurationMs,
  formatCountdown,
  formatDecimal,
  type BuildingRole,
  type TurretStats,
} from '../gamedata';
import { villagerDefs, hunterDefs } from '../characters/defs';
import { CharacterPortrait } from './CharacterPortrait';
import { ResourceIcon, BuildingIcon, CloseIcon, MoveIcon } from './icons';
import { motion, AnimatePresence } from 'framer-motion';
import { sfx } from '../sfx';
import { zoneEffects, type ZoneEffects } from '../zones';
import { planetTowerMultiplier } from '../planets';

/**
 * Le Marche affiche un texte fige (`gamedata.ts`, `effect`) qui ne compte
 * que son propre bonus de niveau. Le vrai multiplicateur de butin
 * (`store.ts`, `lootBonus`) l'associe multiplicativement au bonus de secteur
 * des Dunes Dorees une fois annexees (`zoneEffects().loot`) — sans ca, la
 * fiche mentait des le niveau 1 (+15 % annonce contre +49,5 % reel une fois
 * le secteur pris). Meme genre de defaut que les fiches de tour (13/09,
 * 23/09), mais pour le Marche.
 */
function marcheLootEffect(level: number, zoneFx: ZoneEffects): string {
  const pct = Math.round(((1 + MARCHE_LOOT_BONUS * level) * zoneFx.loot - 1) * 100);
  return `Butin de vague +${pct} %`;
}

const ROLE_TINT: Record<BuildingRole, string> = {
  defense: '#f87171',
  production: '#4ade80',
  soutien: '#60a5fa',
};

function PassiveYield({ passive }: { passive: Partial<Record<string, number>> }) {
  const entries = Object.entries(passive).filter(([, val]) => val !== undefined);
  if (entries.length === 0) return null;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      {entries.map(([key, val]) => (
        <span key={key} className="inline-flex items-center gap-1.5">
          +{val}
          <ResourceIcon type={key as ResourceType} className="w-4 h-4 shrink-0" />
          <span className="text-white/50 text-xs">/sec</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Fiche technique d'une tour.
 *
 * Le panneau annoncait « (cadence de tir / portée augmentées) » entre
 * parentheses, sans un seul chiffre. On ameliorait a l'aveugle. Les quatre
 * lignes ci-dessous sont les memes donnees que celles que lit la boucle de
 * combat — impossible qu'elles mentent.
 *
 * Les degats affiches doivent donc, comme la boucle de combat (`towerDps`
 * dans `scene/Buildings.tsx`), tenir compte du bonus de degats des secteurs
 * annexes (`zoneEffects().towerDamage`) : sans ca, une fois « Plaines de
 * Cendre » annexee, le panneau affichait le dps de base de `gamedata.ts`
 * (160/sec au niveau 5 de la tourelle laser) alors que la tour infligeait
 * bel et bien 192/sec en jeu — le commentaire ci-dessus etait alors faux.
 * Meme regle pour le ralentissement du Cryo-diffuseur : le froid de la
 * « Toundra de Givre » (`zoneEffects().enemySlow`) s'ajoute au sien en
 * combat (`scene/Enemies.tsx`, `zoneChill`) — corrige le 2026-09-23 apres
 * que ce cas jumeau soit reste oublie lors du correctif ci-dessus.
 */
function TurretSheet({ stats, next }: { stats: TurretStats | null; next?: TurretStats | null }) {
  const zoneFx = useGameStore((s) => zoneEffects(s.unlockedZones));
  const planetMult = useGameStore((s) => planetTowerMultiplier(s.currentPlanet, s.cristallineBest));
  if (!stats) return null;
  const dps = Math.round(stats.dps * zoneFx.towerDamage * planetMult);
  const nextDps = next ? Math.round(next.dps * zoneFx.towerDamage * planetMult) : undefined;
  const rows: { label: string; value: string; nextValue?: string }[] = [
    { label: 'Dégâts', value: `${dps}/sec`, nextValue: next ? `${nextDps}/sec` : undefined },
    { label: 'Portée', value: formatDecimal(stats.range), nextValue: next ? formatDecimal(next.range) : undefined },
  ];
  if (stats.splash > 0) {
    rows.push({
      label: stats.mode === 'cryo' ? 'Zone de gel' : 'Rayon d’explosion',
      value: formatDecimal(stats.splash),
      nextValue: next && next.splash > 0 ? formatDecimal(next.splash) : undefined,
    });
  }
  if (stats.slow > 0) {
    // Le froid de la Toundra de Givre s'ajoute au ralentissement des
    // cryo-diffuseurs en combat (`scene/Enemies.tsx`, `zoneChill`), plafonne
    // a 85 % — la fiche doit refleter le meme total que le "Degats"
    // ci-dessus, sinon elle recommence a mentir une fois la Toundra annexee.
    const slowShown = Math.round(Math.min(0.85, stats.slow + zoneFx.enemySlow) * 100);
    const nextSlowShown =
      next && next.slow > 0 ? Math.round(Math.min(0.85, next.slow + zoneFx.enemySlow) * 100) : undefined;
    rows.push({
      label: 'Ralentissement',
      value: `${slowShown} %`,
      nextValue: nextSlowShown !== undefined ? `${nextSlowShown} %` : undefined,
    });
  }
  if (stats.targets > 1 && stats.targets < 90) {
    rows.push({
      label: 'Cibles',
      value: String(stats.targets),
      nextValue: next && next.targets > 1 && next.targets < 90 ? String(next.targets) : undefined,
    });
  }
  rows.push({ label: 'Atteint les volants', value: stats.hitsAir ? 'oui' : 'non' });

  return (
    <div className="flex flex-col gap-1">
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between text-sm">
          <span className="text-white/45">{r.label}</span>
          <span className="font-mono text-white">
            {r.value}
            {r.nextValue && r.nextValue !== r.value && (
              <span className="text-emerald-300"> → {r.nextValue}</span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

function useNow(active: boolean) {
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [active]);
  return now;
}

export function BuildingPopup() {
  const selectedBuilding = useGameStore(state => state.selectedBuilding);
  const selectBuilding = useGameStore(state => state.selectBuilding);
  const buildingLevels = useGameStore(state => state.buildingLevels);
  const upgradeBuilding = useGameStore(state => state.upgradeBuilding);
  const resources = useGameStore(state => state.resources);
  const startPlacing = useGameStore(state => state.startPlacing);
  const zoneFx = useGameStore((s) => zoneEffects(s.unlockedZones));
  const endsAt = useGameStore((s) => (selectedBuilding ? s.upgrading[selectedBuilding] : undefined));
  const now = useNow(!!endsAt);

  if (!selectedBuilding) return null;

  const data = buildingData(selectedBuilding);
  if (!data) return null;

  const level = buildingLevels[selectedBuilding] || 0;
  const isMax = level >= data.maxLevel;
  const copy = instanceNumber(selectedBuilding);

  const nextLevelData = !isMax ? data.levels[level] : null;
  const currentLevelData = level > 0 ? data.levels[level - 1] : null;

  let canAfford = false;
  if (nextLevelData) {
    canAfford =
      resources.boulons >= (nextLevelData.cost.boulons || 0) &&
      resources.matiere_floue >= (nextLevelData.cost.matiere_floue || 0) &&
      resources.energie_rire >= (nextLevelData.cost.energie_rire || 0);
  }

  // L'occupant du bâtiment, s'il en a un. Rien pour les tours ajoutées après
  // la tourelle laser : elles n'abritent personne. `Villagers.tsx` ne peuple
  // que le premier exemplaire de chaque type (il itère sur l'id de base,
  // jamais `hutte#2`) : à partir du deuxième exemplaire, aucun villageois ne
  // vient réellement s'y installer, donc pas de portrait ni de mention ici.
  const residentIndex = copy === 1 ? BUILDING_RESIDENT[data.id] : undefined;
  const resident =
    data.id === 'bar' && copy === 1
      ? hunterDefs[0]
      : residentIndex !== undefined
        ? villagerDefs[residentIndex]
        : null;

  const shownLevelData = level > 0 ? currentLevelData : nextLevelData;
  const hasPassive = Object.keys(shownLevelData?.passive || {}).length > 0;
  const shownEffect =
    data.id === 'marche' && shownLevelData?.effect
      ? marcheLootEffect(level > 0 ? level : 1, zoneFx)
      : shownLevelData?.effect;
  const nextEffect =
    data.id === 'marche' && nextLevelData?.effect
      ? marcheLootEffect(level + 1, zoneFx)
      : nextLevelData?.effect;

  return (
    <AnimatePresence>
      <div
        className="absolute inset-0 pointer-events-auto flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
        style={{
          padding: '1rem',
          paddingTop: 'calc(1rem + var(--safe-top))',
          paddingBottom: 'calc(1rem + var(--safe-bottom))',
          paddingLeft: 'calc(1rem + var(--safe-left))',
          paddingRight: 'calc(1rem + var(--safe-right))',
        }}
        onClick={() => selectBuilding(null)}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          // Bornée à la hauteur de l'écran, en-tête fixe, corps défilant.
          // Téléphone couché (390 px), la fiche faisait ~560 px : coût et
          // « Améliorer » n'apparaissaient qu'en défilant. Couché, elle
          // s'élargit sur deux colonnes (à gauche ce que fait le bâtiment, à
          // droite ce que coûte la suite), comme la fiche de zone.
          className="bg-[#1e2336] border border-white/10 rounded-2xl shadow-2xl w-full max-w-md couche:max-w-[46rem] max-h-full flex flex-col overflow-hidden"
          style={{ boxShadow: `0 0 40px ${data.color}33` }}
        >
          {/* Header */}
          <div className="shrink-0 p-4 max-[340px]:px-3 couche:py-2 flex items-center justify-between gap-2 border-b border-white/10" style={{ backgroundColor: `${data.color}22` }}>
            <div className="flex items-center gap-3 max-[340px]:gap-2 min-w-0">
              <div className="w-12 h-12 max-[340px]:w-9 max-[340px]:h-9 shrink-0 rounded-xl bg-black/30 flex items-center justify-center shadow-inner border border-white/5">
                <BuildingIcon id={data.id} className="w-8 h-8 max-[340px]:w-6 max-[340px]:h-6" />
              </div>
              <div className="min-w-0">
                {/* Le nom ne se tronque plus (« Tourell… » à 320 px) : il passe
                    sur deux lignes s'il le faut, et sous 340 px l'icône, les
                    marges et le corps du titre se resserrent. */}
                <h2 className="text-xl max-[340px]:text-lg leading-tight font-bold text-white tracking-wide max-[340px]:tracking-normal [overflow-wrap:anywhere]">
                  {data.name}
                  {copy > 1 && <span className="text-white/40 text-base"> nº{copy}</span>}
                </h2>
                {/* Sur un écran étroit (360 px), « / 5 » tombait seul à la
                    ligne et la pastille du rôle se collait au bouton
                    « déplacer » : le niveau ne se coupe plus, et c'est la
                    pastille entière qui passe dessous s'il manque la place. */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium">
                  <span className="whitespace-nowrap" style={{ color: data.color }}>
                    Niveau {level} <span className="text-white/30">/ {data.maxLevel}</span>
                  </span>
                  <span
                    className="px-1.5 py-0.5 rounded text-[0.72rem] font-black uppercase tracking-wider whitespace-nowrap"
                    style={{ backgroundColor: `${ROLE_TINT[data.role]}22`, color: ROLE_TINT[data.role] }}
                  >
                    {ROLE_LABEL[data.role]}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 max-[340px]:gap-1 shrink-0 -mr-1">
              <button
                onClick={() => { sfx.tap(); startPlacing(selectedBuilding); }}
                title="Déplacer ce bâtiment"
                aria-label="Déplacer ce bâtiment"
                className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
              >
                <MoveIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => selectBuilding(null)}
                aria-label="Fermer"
                className="w-11 h-11 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* À quoi ça sert — la premiere chose lue, avant les chiffres —
              et qui l'occupe, en 3D. Le Bar montre un Chasseur spatial : c'est
              lui qu'il recrute, pas un villageois. */}
          <div className="min-h-0 overflow-y-auto couche:grid couche:grid-cols-2 couche:items-start couche:gap-4 couche:p-3">
          <div className="flex flex-col">
          <div className="px-5 pt-4 couche:p-0 flex items-start gap-3">
            {resident && <CharacterPortrait def={resident} size={84} />}
            <div className="min-w-0 flex-1">
              {resident && (
                <div className="text-white/70 text-[0.72rem] font-black uppercase tracking-[0.16em] mb-1">
                  {data.id === 'bar' ? 'Recrute' : 'Occupant'}
                </div>
              )}
              <p className="text-white/70 text-sm leading-snug">{data.blurb}</p>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 couche:p-0 couche:pt-3 flex flex-col gap-4">

            {/* Current Stats */}
            <div className="bg-black/20 rounded-xl p-4 border border-white/5 flex flex-col gap-2">
              <div className="text-xs uppercase tracking-wider text-white/40">
                {level > 0 ? 'Actuellement' : 'Une fois construit'}
              </div>
              {hasPassive && (
                <div className="text-white font-medium">
                  <PassiveYield passive={shownLevelData?.passive || {}} />
                </div>
              )}
              {shownEffect && (
                <div className="text-white/80 text-sm">{shownEffect}</div>
              )}
              <TurretSheet
                stats={shownLevelData?.turret ?? null}
                next={level > 0 ? nextLevelData?.turret ?? null : null}
              />
              {!hasPassive && !shownEffect && !shownLevelData?.turret && (
                <span className="text-white/40">—</span>
              )}
            </div>
          </div>
          </div>

          <div className="px-5 pb-5 couche:p-0">

            {/* Upgrade Section */}
            {!isMax ? (
              <div className="flex flex-col gap-3">
                <div className="text-sm uppercase tracking-wider text-white/40">
                  {level === 0 ? 'Coût de construction' : 'Coût du niveau suivant'}
                </div>

                <div className="flex flex-wrap gap-2">
                  {Object.entries(nextLevelData!.cost).map(([key, val]) => {
                    const have = resources[key as ResourceType];
                    const enough = have >= val;
                    return (
                      <div key={key} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${enough ? 'bg-white/5 border-white/10' : 'bg-red-500/10 border-red-500/30'}`}>
                        <ResourceIcon type={key as ResourceType} className="w-4 h-4 shrink-0" />
                        <span className={`font-mono font-bold ${enough ? 'text-white' : 'text-red-400'}`}>
                          {val}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {level > 0 &&
                  (Object.keys(nextLevelData!.passive || {}).length > 0 || nextLevelData!.effect) && (
                    <div className="text-sm bg-blue-500/10 text-blue-300 p-3 rounded-xl border border-blue-500/20 flex flex-col gap-1">
                      <span className="font-bold uppercase text-xs">Après amélioration</span>
                      {Object.keys(nextLevelData!.passive || {}).length > 0 && (
                        <PassiveYield passive={nextLevelData!.passive} />
                      )}
                      {nextEffect && <span>{nextEffect}</span>}
                    </div>
                  )}

                {endsAt ? (
                  <div className="mt-1 py-3 px-6 rounded-xl font-bold uppercase tracking-wider text-center bg-amber-500/10 text-amber-300 border border-amber-500/30">
                    Amélioration en cours — {formatCountdown(endsAt - now)}
                  </div>
                ) : (
                <>
                {upgradeDurationMs(level + 1) > 0 && (
                  <div className="text-sm text-white/60">
                    Durée : {formatCountdown(upgradeDurationMs(level + 1))}
                  </div>
                )}
                <button
                  disabled={!canAfford}
                  onClick={() => {
                    upgradeBuilding(selectedBuilding, nextLevelData!.cost);
                    sfx.build();
                  }}
                  className={`mt-1 py-3 px-6 rounded-xl font-bold uppercase tracking-wider transition-all
                    ${canAfford
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_0_#1e3a8a] active:translate-y-1 active:shadow-[0_0px_0_#1e3a8a] hover:brightness-110'
                      : 'bg-white/5 text-white/30 cursor-not-allowed border border-white/5'
                    }
                  `}
                >
                  {canAfford ? (level === 0 ? 'Construire' : 'Améliorer') : 'Ressources insuffisantes'}
                </button>
                </>
                )}
              </div>
            ) : (
              <div className="py-8 text-center flex flex-col items-center justify-center gap-2 bg-gradient-to-b from-transparent to-black/20 rounded-xl">
                <ResourceIcon type="energie_rire" className="w-10 h-10" />
                <div className="text-amber-400 font-bold uppercase tracking-widest">Niveau maximum atteint</div>
              </div>
            )}
          </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
