/**
 * Où sont les blocs du HUD, au calme puis pendant une vague, à une ou
 * plusieurs tailles d'écran. Une capture et la liste des rectangles
 * (gauche,haut,largeur,hauteur) des blocs `data-threat-avoid` pour chaque état.
 *
 *   node tools/game-check/hud.mjs /tmp/hud 320x568 390x844 844x390
 *
 * Sortie : <dossier>/<taille>-calme.png et <dossier>/<taille>-vague.png.
 */
import { openGame, makeSave, serveStatic } from './lib.mjs';
import { buildIfNeeded, DIST_DIR, BASE_PATH } from './build.mjs';
const OUT = process.argv[2]; const sizes = process.argv.slice(3).map(s => s.split('x').map(Number));
await buildIfNeeded();
const server = await serveStatic(DIST_DIR, BASE_PATH);
const save = makeSave({
  resources: { boulons: 9999, matiere_floue: 9999, energie_rire: 9999 },
  buildingLevels: { hutte: 2, ferme: 2, bar: 2, antenne: 2, marche: 2, tourelle: 2 },
  buildingPositions: { hutte: [-4,0,-3], ferme: [0,0,-4.4], bar: [4,0,-3], antenne: [-4,0,2], marche: [0,0,3.4], tourelle: [4,0,2] },
  tutorialStep: 5 });
for (const [W,H] of sizes) {
  const { browser, page, errors } = await openGame(server.url, { save, viewport: { width: W, height: H } });
  await page.waitForTimeout(15000);
  await page.evaluate(() => window.__villageStore.setState({ playerLevel: 12 }));
  await page.waitForTimeout(1000);
  const rects = () => page.evaluate(() => [...document.querySelectorAll('[data-threat-avoid]')].map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)].join(',') + ' ' + (e.textContent||'').slice(0,18); }));
  await page.screenshot({ path: `${OUT}/${W}x${H}-calme.png` });
  console.log(W, H, 'calme', await rects());
  await page.evaluate(() => window.__villageStore.getState().startWave());
  await page.waitForTimeout(6000);
  await page.screenshot({ path: `${OUT}/${W}x${H}-vague.png` });
  console.log(W, H, 'vague', await rects(), 'erreurs', errors.slice(0,3));
  await browser.close();
}
server.close(); process.exit(0);
