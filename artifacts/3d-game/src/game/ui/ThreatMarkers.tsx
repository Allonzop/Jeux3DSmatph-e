import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useGameStore } from '../store';
import { ENEMY_TYPES } from '../enemies';
import { enemyPositions } from '../scene/utils';
import { projection } from '../effects';
import { hudHas } from '../hudTiers';

/**
 * Les flèches de menace, au bord de l'écran.
 *
 * La caméra suit le héros, les monstres arrivent de tous les côtés, et l'écran
 * d'un téléphone cadre à peine la moitié du plateau : la moitié d'une vague
 * approchait hors champ, sans que rien ne le dise. On découvrait l'attaque au
 * bruit du noyau qui encaisse.
 *
 * Chaque monstre hors cadre pousse une flèche sur le bord, à sa couleur de
 * profil, avec sa distance au cristal. Le joueur sait d'où ça vient et combien
 * de temps il lui reste, sans quitter le combat des yeux.
 *
 * Même discipline que `Popups.tsx` : réserve fixe montée une fois, boucle
 * `requestAnimationFrame` qui n'écrit que des styles, aucun rendu React après
 * le montage. Les positions viennent de `enemyPositions`, le registre
 * impératif — jamais du magasin.
 */

// Six flèches, pas plus : au-delà, le bord de l'écran devient une frise
// illisible et on ne repère plus la menace la plus proche — celle qui compte.
const POOL = 6;
/** Marge intérieure : au-delà, un monstre est considéré hors cadre. */
const INSET = 56;

/**
 * Les blocs du HUD qu'une flèche ne doit pas recouvrir, marqués
 * `data-threat-avoid` dans `HUD.tsx`. Le rectangle intérieur ci-dessus est le
 * même sur les quatre bords, alors que le HUD occupe bien plus que 56 px en
 * haut et en bas : une flèche tombait sur le mot « noyau » du panneau de
 * vague, sur les pouvoirs, sur le bandeau d'objectif.
 */
const AVOID_SELECTOR = '[data-threat-avoid]';
/** Demi-encombrement d'une flèche, plus un peu d'air. */
const HALF_W = 26;
const HALF_H = 14;
/**
 * Les rectangles sont relus à cet intervalle (ms) : le HUD ne bouge presque
 * pas. En temps et non en images — compté en images, un appareil lent gardait
 * plus d'une seconde des rectangles d'avant l'apparition du panneau de vague.
 */
const AVOID_REFRESH_MS = 200;

export function ThreatMarkers() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const playerLevel = useGameStore((s) => s.playerLevel);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const screen = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const avoid: { left: number; right: number; top: number; bottom: number }[] = [];
    let avoidReadAt = -Infinity;

    const readAvoid = () => {
      const now = performance.now();
      if (now - avoidReadAt < AVOID_REFRESH_MS) return;
      avoidReadAt = now;
      avoid.length = 0;
      document.querySelectorAll(AVOID_SELECTOR).forEach((node) => {
        const r = node.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        avoid.push({
          left: r.left - HALF_W,
          right: r.right + HALF_W,
          top: r.top - HALF_H,
          bottom: r.bottom + HALF_H,
        });
      });
    };

    /**
     * Sort `pos` des blocs du HUD, par le plus court chemin vers l'intérieur
     * de l'écran : jamais vers le bord, où il n'y a plus de place. Deux passes,
     * parce que sortir d'un bloc peut faire entrer dans le voisin.
     */
    const clear = (cx: number, cy: number, h: number) => {
      for (let pass = 0; pass < 2; pass++) {
        for (const r of avoid) {
          if (pos.x <= r.left || pos.x >= r.right || pos.y <= r.top || pos.y >= r.bottom) continue;
          const toX = pos.x > cx ? r.left : r.right;
          const toY = pos.y > cy ? r.top : r.bottom;
          // Un bloc qui traverse le centre n'offre pas de sortie de ce côté.
          const okX = pos.x > cx ? toX > cx : toX < cx;
          const okY = pos.y > cy ? toY > cy : toY < cy;
          const costX = okX ? Math.abs(toX - pos.x) : Infinity;
          const costY = okY ? Math.abs(toY - pos.y) : Infinity;
          if (costX === Infinity && costY === Infinity) {
            // Bloc à cheval sur le centre dans les deux sens (les pouvoirs,
            // remontés à mi-hauteur sur un écran de 320 × 568) : aucune sortie
            // vers l'intérieur. On sort alors par le haut ou le bas, au plus
            // près, tant que la flèche reste à l'écran.
            const up = r.top >= HALF_H ? pos.y - r.top : Infinity;
            const down = r.bottom <= h - HALF_H ? r.bottom - pos.y : Infinity;
            if (up === Infinity && down === Infinity) continue;
            pos.y = up <= down ? r.top : r.bottom;
            continue;
          }
          if (costY <= costX) pos.y = toY;
          else pos.x = toX;
        }
      }
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const state = useGameStore.getState();
      const project = projection.project;

      if (!state.waveActive || !project) {
        for (const el of refs.current) if (el && el.style.opacity !== '0') el.style.opacity = '0';
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;

      // Les plus proches du cristal d'abord : ce sont eux qui comptent.
      const threats: { x: number; z: number; dist: number; tint: string }[] = [];
      for (const enemy of state.enemies) {
        if (enemy.hp <= 0) continue;
        const live = enemyPositions.get(enemy.id);
        if (!live) continue;
        threats.push({
          x: live.x,
          z: live.z,
          dist: Math.sqrt(live.x * live.x + live.z * live.z),
          tint: (ENEMY_TYPES[enemy.kind] ?? ENEMY_TYPES.grognard).tint,
        });
      }
      threats.sort((a, b) => a.dist - b.dist);

      let used = 0;
      for (const threat of threats) {
        if (used >= POOL) break;

        _world.set(threat.x, 0.8, threat.z);
        const onScreen = project(_world, screen);
        const inFrame =
          onScreen &&
          screen.x > INSET && screen.x < w - INSET &&
          screen.y > INSET && screen.y < h - INSET;
        if (inFrame) continue;

        const el = refs.current[used];
        const label = labelRefs.current[used];
        if (!el) break;

        // Direction vers la cible. Quand la projection échoue — monstre
        // derrière la caméra — on retombe sur la direction dans le plan de la
        // carte : la caméra regarde toujours vers les −Z, donc +x est à droite
        // et +z vers le bas de l'écran. Approximation suffisante pour une
        // flèche, et elle ne s'effondre jamais.
        let dx: number;
        let dy: number;
        if (onScreen) {
          dx = screen.x - cx;
          dy = screen.y - cy;
        } else {
          const hero = state.heroPos;
          dx = threat.x - hero[0];
          dy = threat.z - hero[2];
        }
        const len = Math.hypot(dx, dy) || 1;
        dx /= len;
        dy /= len;

        // Projection sur le rectangle intérieur : on avance depuis le centre
        // jusqu'au premier bord touché.
        const halfW = cx - INSET;
        const halfH = cy - INSET;
        const t = Math.min(
          Math.abs(dx) > 1e-4 ? halfW / Math.abs(dx) : Infinity,
          Math.abs(dy) > 1e-4 ? halfH / Math.abs(dy) : Infinity,
        );
        pos.x = cx + dx * t;
        pos.y = cy + dy * t;
        if (used === 0) readAvoid();
        clear(cx, cy, h);
        const px = pos.x;
        const py = pos.y;

        el.style.opacity = '1';
        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
        el.style.color = threat.tint;
        el.style.borderColor = `${threat.tint}88`;
        const arrow = el.firstElementChild as HTMLElement | null;
        if (arrow) arrow.style.transform = `rotate(${Math.atan2(dy, dx) + Math.PI / 2}rad)`;
        if (label) {
          const text = `${Math.round(threat.dist)}`;
          if (label.textContent !== text) label.textContent = text;
        }
        used += 1;
      }

      for (let i = used; i < POOL; i++) {
        const el = refs.current[i];
        if (el && el.style.opacity !== '0') el.style.opacity = '0';
      }
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Palier d'affichage : voir `hudTiers.ts`. Le crochet ci-dessus tourne quand
  // meme — il ne fait rien tant qu'aucune vague n'est active.
  if (!hudHas(playerLevel, 'threatMarkers')) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: POOL }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          className="absolute top-0 left-0 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/70 backdrop-blur-sm border will-change-transform"
          style={{ opacity: 0 }}
        >
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 shrink-0" aria-hidden="true">
            <path d="M6 0.5 L11 11 L6 8.4 L1 11 Z" fill="currentColor" />
          </svg>
          <span
            ref={(el) => { labelRefs.current[i] = el; }}
            className="font-mono font-bold text-[0.6rem] leading-none"
          />
        </div>
      ))}
    </div>
  );
}

// Vecteur de travail — jamais réalloué dans la boucle.
const _world = new THREE.Vector3();
