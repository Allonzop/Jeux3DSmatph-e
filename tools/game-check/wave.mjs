/**
 * Joue une vague et rapporte l'issue. C'est le test de non-régression du
 * cœur du jeu : il a servi à prouver qu'on pouvait enfin perdre.
 *
 *   node tools/game-check/wave.mjs             # sans tourelle → défaite attendue
 *   node tools/game-check/wave.mjs --tourelle  # avec tourelle → victoire attendue
 *   node tools/game-check/wave.mjs --tardive   # vague 5, village bâti avec Bar
 *   node tools/game-check/wave.mjs --check     # joue les trois et sort en 1 si l'une ment
 *
 * Ne toucher à rien pendant la vague est délibéré : c'est le scénario du
 * joueur passif. Il donnait une victoire, ce qui vidait le jeu de tout enjeu.
 */
import { openGame, makeSave, serveStatic } from './lib.mjs';
import { buildIfNeeded, DIST_DIR, BASE_PATH } from './build.mjs';

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);

async function playWave(url, withTurret) {
  const save = makeSave({
    buildingLevels: {
      hutte: 0, ferme: 0, bar: 0, antenne: 0, marche: 0, tourelle: withTurret ? 2 : 0,
    },
    buildingPositions: withTurret ? { tourelle: [2, 0, 2] } : {},
  });

  const { browser, page, errors } = await openGame(url, { save });
  await page.waitForTimeout(5000);
  await page.getByText('Lancer la vague', { exact: false }).click();

  let outcome = null;
  // Les monstres mettent ~9 s à traverser ; on laisse largement de quoi voir
  // l'issue même quand le rendu logiciel rame.
  for (let i = 0; i < 90; i += 1) {
    await page.waitForTimeout(1000);
    const text = await page.locator('body').innerText();
    if (/repouss/i.test(text)) { outcome = 'victoire'; break; }
    if (/défaite/i.test(text)) { outcome = 'défaite'; break; }
  }

  await browser.close();
  return { outcome, errors };
}

/** La vague tardive jouée par `--tardive` : 11 monstres, plusieurs profils. */
const LATE_WAVE = 5;

/**
 * Joue une vague tardive, village bâti (tourelle + Bar, donc chasseurs), et
 * surveille ce que la vague 1 ne peut pas montrer.
 *
 * Au-delà de six monstres l'apparition est échelonnée (`scene/Enemies.tsx`).
 * Pendant des semaines elle s'est relancée à chaque tir : les monstres 7 et
 * suivants étaient démontés, repartaient du bord, et le jeu finissait en
 * « Maximum update depth exceeded ». Les vagues 1 et 2 (3 et 5 monstres) n'y
 * sont pas sujettes — d'où ce scénario.
 *
 * Trois propriétés, relevées dans la page toutes les 50 ms :
 *  - toute la vague finit par être montée ;
 *  - un monstre monté et vivant ne quitte jamais la scène ;
 *  - aucun monstre ne recule d'un coup vers le bord (un démontage trop bref
 *    pour être vu entre deux relevés se trahit quand même par ce saut).
 * Plus : aucune erreur console, et une issue atteinte. L'issue elle-même
 * (victoire ou défaite) n'est pas jugée : elle dépend de l'équilibrage.
 */
async function playLateWave(url) {
  const save = makeSave({
    resources: { boulons: 9999, matiere_floue: 9999, energie_rire: 9999 },
    buildingLevels: { hutte: 2, ferme: 2, bar: 2, antenne: 2, marche: 2, tourelle: 2 },
    buildingPositions: {
      hutte: [-4, 0, -3], ferme: [0, 0, -4.4], bar: [4, 0, -3],
      antenne: [-4, 0, 2], marche: [0, 0, 3.4], tourelle: [4, 0, 2],
    },
  });

  const { browser, page, errors } = await openGame(url, { save });
  await page.waitForTimeout(5000);
  const problems = [];

  const hasProbe = await page.evaluate(() => Boolean(window.__villageStore && window.__villageLive));
  if (!hasProbe) {
    await browser.close();
    return { outcome: null, errors, problems: ['window.__villageStore ou __villageLive absent du build'], total: 0 };
  }

  // Le numéro de vague n'est pas sauvegardé : on le pose, et le bouton lance
  // la suivante.
  await page.evaluate((n) => window.__villageStore.setState({ waveNumber: n - 1, waveFailed: false }), LATE_WAVE);
  await page.waitForTimeout(500);
  await page.getByText('Lancer la vague', { exact: false }).click();

  // La sonde tourne dans la page : un aller-retour Playwright par relevé
  // serait trop lent pour voir un démontage de 120 ms.
  await page.evaluate(() => {
    const store = window.__villageStore;
    const live = window.__villageLive.enemyPositions;
    const probe = { seen: {}, minDist: {}, unmounted: [], jumps: [], total: store.getState().enemies.length };
    window.__lateWaveProbe = probe;
    probe.timer = setInterval(() => {
      for (const e of store.getState().enemies) {
        const p = live.get(e.id);
        if (!p) {
          if (probe.seen[e.id] && e.hp > 0 && !probe.unmounted.includes(e.id)) probe.unmounted.push(e.id);
          continue;
        }
        probe.seen[e.id] = true;
        const d = Math.hypot(p.x, p.z);
        const best = probe.minDist[e.id] ?? d;
        if (d > best + 1.5 && !probe.jumps.some((j) => j.id === e.id)) {
          probe.jumps.push({ id: e.id, from: +best.toFixed(1), to: +d.toFixed(1) });
        }
        probe.minDist[e.id] = Math.min(best, d);
      }
    }, 50);
  });

  let outcome = null;
  for (let i = 0; i < 150; i += 1) {
    await page.waitForTimeout(1000);
    const text = await page.locator('body').innerText();
    if (/repouss/i.test(text)) { outcome = 'victoire'; break; }
    if (/défaite/i.test(text)) { outcome = 'défaite'; break; }
  }

  const probe = await page.evaluate(() => {
    const p = window.__lateWaveProbe;
    clearInterval(p.timer);
    return { total: p.total, mounted: Object.keys(p.seen).length, unmounted: p.unmounted, jumps: p.jumps };
  });
  await browser.close();

  const expected = 1 + LATE_WAVE * 2;
  if (probe.total !== expected) problems.push(`${probe.total} monstres lancés, ${expected} attendus`);
  if (probe.mounted < probe.total) problems.push(`${probe.mounted} monstres montés sur ${probe.total}`);
  if (probe.unmounted.length) problems.push(`${probe.unmounted.length} monstre(s) vivant(s) démonté(s) en cours de vague`);
  if (probe.jumps.length) {
    const j = probe.jumps[0];
    problems.push(`${probe.jumps.length} monstre(s) reparti(s) vers le bord (ex. de ${j.from} à ${j.to} du centre)`);
  }
  if (!outcome) problems.push('aucune issue en 150 s');
  if (errors.length) problems.push(`${errors.length} erreur(s) console`);

  return { outcome, errors, problems, total: probe.total };
}

await buildIfNeeded();
const server = await serveStatic(DIST_DIR, BASE_PATH);

let failed = false;

if (flag('check')) {
  const cases = [
    { turret: false, expected: 'défaite', why: 'joueur passif sans tourelle' },
    { turret: true, expected: 'victoire', why: 'tourelle construite' },
  ];
  for (const c of cases) {
    const { outcome, errors } = await playWave(server.url, c.turret);
    const ok = outcome === c.expected;
    if (!ok) failed = true;
    console.log(`${ok ? 'OK  ' : 'ÉCHEC'} ${c.why} : attendu ${c.expected}, obtenu ${outcome ?? 'aucune issue'}`);
    if (errors.length) console.log(`      erreurs : ${errors.slice(0, 3).join(' | ')}`);
  }
  const late = await playLateWave(server.url);
  const lateOk = late.problems.length === 0;
  if (!lateOk) failed = true;
  console.log(`${lateOk ? 'OK  ' : 'ÉCHEC'} vague ${LATE_WAVE} (${late.total} monstres), village bâti avec Bar : ${lateOk ? `toute la vague montée, aucun démontage, aucune erreur (${late.outcome})` : late.problems.join(' ; ')}`);
  if (late.errors.length) console.log(`      erreurs : ${late.errors.slice(0, 3).join(' | ')}`);
} else if (flag('tardive')) {
  const late = await playLateWave(server.url);
  console.log(`issue     : ${late.outcome ?? 'aucune issue en 150 s'}`);
  console.log(`problèmes : ${late.problems.length ? late.problems.join(' ; ') : 'aucun'}`);
  console.log(`erreurs   : ${late.errors.length ? late.errors.slice(0, 5).join(' | ') : 'aucune'}`);
  failed = late.problems.length > 0;
} else {
  const { outcome, errors } = await playWave(server.url, flag('tourelle'));
  console.log(`issue   : ${outcome ?? 'aucune issue en 90 s'}`);
  console.log(`erreurs : ${errors.length ? errors.slice(0, 5).join(' | ') : 'aucune'}`);
  failed = !outcome;
}

server.close();
process.exit(failed ? 1 : 0);
