import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '../store';
import { Float, Html } from '@react-three/drei';
import { useToonGradient } from './utils';
import { CORE_MAX_LEVEL } from '../gamedata';
import { planetById } from '../planets';
import { hudClearance } from '../hudClearance';

/** Demi-hauteur de l'etiquette (trois lignes : 55 px). */
const LABEL_HALF = 28;
const _above = new THREE.Vector3();
const _below = new THREE.Vector3();

/**
 * Le noyau de cristal — ce qu'il faut proteger.
 *
 * Il etait rendu a `emissiveIntensity: 1.5` sur une geometrie lisse : sous le
 * bloom, il devenait une boule blanche sans forme, exactement comme les toits
 * blancs corriges lors d'une seance precedente. C'est pourtant l'objet le plus
 * important de l'ecran. Trois corrections :
 *
 * - emissif divise par deux et facettes marquees, pour qu'on voie un cristal ;
 * - un anneau de vie au sol, qui se vide quand le noyau encaisse — la jauge du
 *   HUD est en bas a droite, loin du regard pendant une vague ;
 * - un anneau de renforcement par rang paye (voir `coreLevel` dans le magasin).
 *
 * ## L'anneau, en toutes lettres
 *
 * Le playtest est sans appel : « on ne comprend pas pourquoi il diminue,
 * pourquoi il devient rouge ou bleu, ni s'il se regenere ». Trois causes, trois
 * corrections :
 *
 * 1. **Il n'etait pas etiquete.** Un anneau qui se vide peut etre un temps de
 *    recharge, une zone d'effet, une barre de progression. Il porte maintenant
 *    son nom et ses chiffres, en clair, juste au-dessus.
 * 2. **Cyan puis rouge ne veut rien dire.** Le cyan est la couleur d'identite
 *    du cristal, pas celle de sa sante : plein, l'anneau paraissait « allume »
 *    plutot que « intact ». Il suit desormais le code universel vert → ambre →
 *    rouge, et seul le cristal lui-meme reste cyan.
 * 3. **La reparation etait invisible.** Elle est ecrite dans le panneau de fin
 *    de vague, qui a disparu depuis longtemps quand on relance. L'etiquette le
 *    rappelle hors combat, et une pulsation verte marque le moment ou le noyau
 *    repasse a 100 %.
 */
export function CrystalCore() {
  const coreRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const hpRingRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);

  const coreHp = useGameStore(state => state.coreHp);
  const coreMaxHp = useGameStore(state => state.coreMaxHp);
  const coreLevel = useGameStore(state => state.coreLevel);
  const waveActive = useGameStore(state => state.waveActive);

  const hpPercent = coreHp / coreMaxHp;
  const isDanger = hpPercent < 0.5;

  /** Le cristal garde la couleur de sa planete (cyan sur la Terre) : son identite, pas sa sante. */
  const color = useGameStore(state => planetById(state.currentPlanet).coreColor);
  /** L'anneau, lui, dit la sante — vert, ambre, rouge. */
  const ringColor = hpPercent > 0.6 ? '#34d399' : hpPercent > 0.3 ? '#fbbf24' : '#f87171';
  const gradientMap = useToonGradient();

  // Pulsation verte au moment ou le noyau repasse a 100 % : c'est le seul
  // instant ou l'on peut *voir* qu'il se repare tout seul entre deux vagues.
  const [justRepaired, setJustRepaired] = React.useState(false);
  const wasDamaged = React.useRef(false);
  React.useEffect(() => {
    if (hpPercent < 0.999) {
      wasDamaged.current = true;
      return undefined;
    }
    if (!wasDamaged.current) return undefined;
    wasDamaged.current = false;
    setJustRepaired(true);
    const t = setTimeout(() => setJustRepaired(false), 2200);
    return () => clearTimeout(t);
  }, [hpPercent]);

  /**
   * Ou poser l'etiquette a l'ecran.
   *
   * Sa place est au-dessus du cristal. Mais sur un ecran court la carte du
   * tutoriel, opaque, descend jusque-la et cache le compteur — on ne lisait
   * plus que « repare avant chaque vague », a l'instant meme ou le tutoriel
   * explique que ce cristal est la vie du joueur. Quand le haut de l'etiquette
   * passerait sous la carte (`hudClearance.top`), elle bascule sous l'anneau,
   * cote camera. Deux seuils, pour qu'elle ne clignote pas d'une place a
   * l'autre quand le heros marche et que le cadre glisse.
   */
  const flipped = useRef(false);
  const outerRadius = 2.34 + (coreLevel > 0 ? 0.4 + Math.min(coreLevel, CORE_MAX_LEVEL) * 0.22 : 0);
  const labelPosition = useMemo(
    () => (el: THREE.Object3D, camera: THREE.Camera, size: { width: number; height: number }) => {
      el.getWorldPosition(_above);
      // Le point de l'anneau le plus proche de la camera : le « bas » a
      // l'ecran, quelle que soit la rotation de la vue.
      _below.set(camera.position.x - _above.x, 0, camera.position.z - _above.z);
      if (_below.lengthSq() < 1e-6) _below.set(0, 0, 1);
      _below.setLength(outerRadius).add(_above).setY(0);

      _above.project(camera);
      const x = (_above.x * 0.5 + 0.5) * size.width;
      const yAbove = (-_above.y * 0.5 + 0.5) * size.height;

      const top = yAbove - LABEL_HALF;
      const limit = hudClearance.top;
      if (limit <= 0) flipped.current = false;
      else if (!flipped.current && top < limit + 2) flipped.current = true;
      else if (flipped.current && top > limit + 6) flipped.current = false;
      if (!flipped.current) return [x, yAbove];

      _below.project(camera);
      return [x, (-_below.y * 0.5 + 0.5) * size.height + LABEL_HALF + 6];
    },
    [outerRadius],
  );

  const pedestalProfile = useMemo(() => [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.8, 0),
    new THREE.Vector2(0.7, 0.4),
    new THREE.Vector2(0.5, 0.8),
    new THREE.Vector2(0.6, 1.0)
  ], []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const speedMult = isDanger ? 3 : 1;

    if (coreRef.current) {
      coreRef.current.rotation.y = time * 0.5 * speedMult;
      coreRef.current.position.y = 1.4 + Math.sin(time * 2 * speedMult) * 0.1;
    }
    if (shellRef.current) {
      shellRef.current.rotation.y = -time * 0.28;
      shellRef.current.position.y = 1.4 + Math.sin(time * 2 * speedMult) * 0.1;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 1.4 + Math.sin(time * 4 * speedMult) * 0.7;
    }
    if (hpRingRef.current) {
      // L'anneau pulse quand le noyau est en danger : le seul repere visible
      // sans quitter le combat des yeux.
      const pulse = isDanger ? 1 + Math.sin(time * 7) * 0.06 : 1;
      hpRingRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Pedestal */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[pedestalProfile, 32]} />
        <meshToonMaterial color="#666" gradientMap={gradientMap} />
      </mesh>

      {/* Anneau de vie : la portion pleine suit les points de vie du noyau.
          `thetaLength` plutot qu'une echelle, pour qu'il se vide comme une
          jauge circulaire et pas comme un anneau qui retrecit. */}
      <mesh ref={hpRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <ringGeometry args={[2.1, 2.34, 64, 1, Math.PI / 2, Math.PI * 2 * Math.max(0.001, hpPercent)]} />
        <meshBasicMaterial
          color={justRepaired ? '#6ee7b7' : ringColor}
          transparent
          opacity={waveActive || justRepaired ? 0.95 : 0.5}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[2.1, 2.34, 64]} />
        <meshBasicMaterial color="#0b1020" transparent opacity={0.5} depthWrite={false} />
      </mesh>

      {/* Anneaux de renforcement : un par rang paye. Le joueur voit ce que son
          investissement a change, au meme endroit que ce qu'il protege. */}
      {Array.from({ length: Math.min(coreLevel, CORE_MAX_LEVEL) }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <ringGeometry args={[2.5 + i * 0.22, 2.62 + i * 0.22, 64]} />
          <meshBasicMaterial color="#a5f3fc" transparent opacity={0.5} depthWrite={false} />
        </mesh>
      ))}

      {/* Floating Gem Core — emissif reduit, facettes franches. */}
      <mesh ref={coreRef} castShadow>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.65}
          roughness={0.15}
          metalness={0.3}
          flatShading
        />
      </mesh>

      {/* Enveloppe filaire : donne une silhouette au cristal meme quand le
          bloom sature son coeur. */}
      <mesh ref={shellRef}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.35} depthWrite={false} />
      </mesh>

      {/* L'etiquette : ce que l'anneau veut dire, ecrit.
          Un seul noeud DOM pour toute la scene — c'est pour ca qu'on peut se
          permettre un `<Html>` ici alors qu'il a ete retire des barres de vie
          des monstres, ou il y en avait un par monstre blesse. */}
      <Html position={[0, 4.8, 0]} center distanceFactor={undefined} zIndexRange={[40, 0]} calculatePosition={labelPosition} style={{ pointerEvents: 'none' }}>
        <div
          data-core-label
          className="px-2.5 py-1 rounded-xl border backdrop-blur-md text-center whitespace-nowrap"
          style={{
            backgroundColor: 'rgba(9,14,28,0.82)',
            borderColor: `${justRepaired ? '#6ee7b7' : ringColor}88`,
            boxShadow: `0 0 14px ${justRepaired ? '#6ee7b7' : ringColor}44`,
          }}
        >
          <div
            className="text-[0.58rem] font-black uppercase tracking-[0.18em]"
            style={{ color: justRepaired ? '#6ee7b7' : ringColor }}
          >
            {justRepaired ? 'Noyau réparé' : 'Noyau'}
          </div>
          <div className="text-white font-mono font-bold text-[0.78rem] leading-tight">
            {Math.ceil(coreHp)} / {coreMaxHp}
          </div>
          {!waveActive && !justRepaired && (
            <div className="text-white/75 text-[0.66rem] leading-tight mt-0.5">
              réparé avant chaque vague
            </div>
          )}
        </div>
      </Html>

      {/* Orbiting Shards */}
      <Float speed={2} rotationIntensity={2} floatIntensity={1} position={[1.2, 1.5, 0]}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} flatShading />
        </mesh>
      </Float>
      <Float speed={2.5} rotationIntensity={2} floatIntensity={1} position={[-0.6, 2, 1]}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} flatShading />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={2} floatIntensity={1} position={[-0.6, 1.2, -1.2]}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} flatShading />
        </mesh>
      </Float>

      <pointLight ref={lightRef} color={color} distance={12} decay={2} />
    </group>
  );
}
