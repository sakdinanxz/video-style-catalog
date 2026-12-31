import React, { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { interpolate, spring } from "remotion";
import { getUltraTextures } from "../../textures/ultraTextures";
import { UltraMinecraftLantern } from "../UltraShaderPipeline";
import { LushGrassClump, VoxelFlower } from "../vfx/MinecraftVFX";
import {
  BeaconPyramid3D,
  getHybridTextures,
  LumibonHero3D,
  MinecraftBlockyClouds,
  MinecraftVoxelTree,
} from "./HybridProps3D";
import { HoppingChicken3D } from "./StoryCharacters3D";

// Upgraded Cherry-Night + Golden-Lantern Bounce + Real Shallow Lens DOF Pipeline
// Directly modeled on user's 11.39 (Cherry Grove Starry Night + Warm Lantern Rim + Crisp 3D Skin Layers)
// AND 11.41 (Creamy Optical Shallow DOF Bokeh + Crisp Diagonal Face Shadows!)
const CherryNightDOFPipeline: React.FC<{
  phase: number;
  beamPower: number;
  focusDist: number;
  aperture: number;
}> = ({ phase, beamPower, focusDist, aperture }) => {
  const { scene, gl, camera, size } = useThree();
  const tex = getUltraTextures();

  // Deep Royal Indigo Starry Night Sky (sampled directly from 11.39 #1D2D62 -> #334B88)
  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color("#16234D") },
          midColor: { value: new THREE.Color("#293E78") },
          horizonColor: { value: new THREE.Color("#4B5F96") },
        },
        vertexShader: `
          varying vec3 vDir;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vDir = normalize(wp.xyz);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 horizonColor;
          varying vec3 vDir;
          void main() {
            float h = clamp(vDir.y * 1.55 + 0.10, 0.0, 1.0);
            vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.42, h));
            col = mix(col, topColor, smoothstep(0.36, 0.92, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  // Twinkling Pixel Stars + Floating Pink Cherry Petals + Cyan Beacon Motes
  const starGeo = useMemo(() => {
    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const h1 = Math.sin(i * 127.1 + 3.1) * 43758.5453;
      const h2 = Math.sin(i * 269.5 + 17.7) * 43758.5453;
      const h3 = Math.sin(i * 419.2 + 41.3) * 43758.5453;
      const theta = (h1 - Math.floor(h1)) * Math.PI * 2;
      const phi = 0.25 + (h2 - Math.floor(h2)) * 1.15;
      const r = 68;
      pos[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
      pos[i * 3 + 1] = Math.sin(phi) * r;
      pos[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  const petalGeo = useMemo(() => {
    const count = 75;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const h1 = Math.sin(i * 127.1 + 9.3) * 43758.5453;
      const h2 = Math.sin(i * 269.5 + 21.7) * 43758.5453;
      const h3 = Math.sin(i * 419.2 + 57.1) * 43758.5453;
      pos[i * 3] = ((h1 - Math.floor(h1)) - 0.5) * 14;
      pos[i * 3 + 1] = 0.8 + (h2 - Math.floor(h2)) * 6.5;
      pos[i * 3 + 2] = ((h3 - Math.floor(h3)) - 0.5) * 12;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  const cyanSparks = useMemo(() => {
    const count = 55;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996;
      const rad = 0.45 + (i % 6) * 0.42;
      pos[i * 3] = Math.cos(a) * rad - 0.5;
      pos[i * 3 + 1] = 2.0 + (i / count) * 8.5;
      pos[i * 3 + 2] = Math.sin(a) * rad;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useEffect(() => {
    scene.fog = new THREE.FogExp2("#2E4175", 0.011);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [scene, gl]);

  // Optical Shallow DOF (BokehPass locked to Hero!) + Tight Calibrated Bloom (threshold 1.08 = ZERO white washout!)
  const { composer, bokehPass, bloomPass } = useMemo(() => {
    const comp = new EffectComposer(gl);
    const renderPass = new RenderPass(scene, camera);
    const bokeh = new BokehPass(scene, camera, {
      focus: focusDist,
      aperture,
      maxblur: 0.011,
    });
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      0.24,
      0.4,
      1.08
    );
    const outputPass = new OutputPass();
    comp.addPass(renderPass);
    comp.addPass(bokeh);
    comp.addPass(bloom);
    comp.addPass(outputPass);
    return { composer: comp, bokehPass: bokeh, bloomPass: bloom };
  }, [gl, scene, camera, size.width, size.height]);

  useEffect(() => {
    const u = bokehPass.uniforms as Record<string, THREE.IUniform>;
    if (u.focus) u.focus.value = focusDist;
    if (u.aperture) u.aperture.value = aperture;
    bloomPass.strength = 0.22 + beamPower * 0.1;
  }, [bokehPass, bloomPass, focusDist, aperture, beamPower]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
    return () => composer.dispose();
  }, [composer, size.width, size.height]);

  useFrame(() => {
    composer.render();
  }, 1);

  return (
    <group>
      <mesh material={skyMat}>
        <sphereGeometry args={[100, 32, 20]} />
      </mesh>
      <points geometry={starGeo}>
        <pointsMaterial color="#F8FAFC" size={0.55} sizeAttenuation />
      </points>
      <points
        geometry={petalGeo}
        position={[Math.sin(phase * 0.8) * 0.5, -((phase * 0.45) % 2.2), 0]}
      >
        <pointsMaterial
          color="#FBCFE8"
          map={tex.bokehSprite}
          size={0.28}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
        />
      </points>
      {beamPower > 0.05 && (
        <points
          geometry={cyanSparks}
          position={[0, (phase * 1.9) % 3.2, 0]}
          rotation={[0, phase * 0.65, 0]}
        >
          <pointsMaterial
            color="#67E8F9"
            map={tex.bokehSprite}
            size={0.3}
            sizeAttenuation
            transparent
            opacity={0.88 * beamPower}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
};

// Warm Oak Lantern Post matching 11.39 framing posts on left & right!
const LanternPost: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const tex = getUltraTextures();
  const logMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex.oakLog.map,
        roughness: 0.86,
      }),
    [tex]
  );
  return (
    <group position={position}>
      {[0.5, 1.5, 2.5, 3.5].map((py, i) => (
        <mesh key={i} position={[0, py, 0]} material={logMat} castShadow receiveShadow>
          <boxGeometry args={[0.38, 1, 0.38]} />
        </mesh>
      ))}
      <UltraMinecraftLantern position={[0, 4.0, 0]} scale={1.15} lightIntensity={4.8} />
    </group>
  );
};

// Beat 4: Cherry Blossom Night + Warm Lantern Bounce + Zoomify Shallow-DOF Hero Cut-In
// Combines 11.39 Create aesthetic + 11.41 ECU shallow-DOF & expressive eye tracking!
export const LumibonCutIn3D: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { camera } = useThree();
  const htex = getHybridTextures();
  const phase = localFrame / 60;

  const grassMap = useMemo(() => {
    const m = htex.bareGrassTop.clone();
    m.repeat.set(32, 32);
    m.needsUpdate = true;
    return m;
  }, [htex]);

  // Ignition at localFrame = 76
  const igniteSpring = spring({
    frame: Math.max(0, localFrame - 76),
    fps: 60,
    config: { damping: 14, stiffness: 135, mass: 0.85 },
  });
  const beamPower = localFrame < 76 ? 0 : Math.min(1, igniteSpring);

  // Punchy squash-and-stretch right on activation slam!
  const slamSquash =
    localFrame >= 72 && localFrame <= 94
      ? 1 - Math.sin(((localFrame - 72) / 22) * Math.PI) * 0.11
      : 1;

  // Snappy arm hoist -> activation pose (Punchy spring!)
  const hoistSpring = spring({
    frame: Math.max(0, localFrame - 8),
    fps: 60,
    config: { damping: 13, stiffness: 160, mass: 0.8 },
  });
  const slamDown = spring({
    frame: Math.max(0, localFrame - 66),
    fps: 60,
    config: { damping: 14, stiffness: 190, mass: 0.75 },
  });
  const raiseT = hoistSpring * (1 - slamDown * 0.55);
  const heroStillHoldingStar = localFrame < 74;

  // Cheeky 3D Minecraft Chicken drops right onto Hero's goggles during Zoomify Close-Up (11.39 comedy nod!)
  const chickenDropFrame = 176;
  const chickenSpring = spring({
    frame: Math.max(0, localFrame - chickenDropFrame),
    fps: 60,
    config: { damping: 11, stiffness: 145, mass: 0.85 },
  });
  const chickenVisible = localFrame >= chickenDropFrame;
  const chickenY = interpolate(chickenSpring, [0, 1], [6.4, 4.35]);
  const chickenLandBounce =
    localFrame >= chickenDropFrame + 14 && localFrame <= chickenDropFrame + 32
      ? 1 - Math.sin(((localFrame - (chickenDropFrame + 14)) / 18) * Math.PI) * 0.08
      : 1;

  // Expressive Eyes & Eyebrows choreography (direct from 11.39 & 11.41 ECU!):
  // Looks up at Nether Star -> darts left to Beacon -> looks into camera -> shoots STRAIGHT UP when Chicken lands on head!
  const pupilX =
    localFrame < 72
      ? 0.35
      : localFrame < 140
      ? interpolate(localFrame, [72, 86], [0.35, -0.82], { extrapolateRight: "clamp" })
      : localFrame < chickenDropFrame + 10
      ? interpolate(localFrame, [140, 156], [-0.82, 0.12], { extrapolateRight: "clamp" })
      : interpolate(localFrame, [chickenDropFrame + 10, chickenDropFrame + 22], [0.12, 0], {
          extrapolateRight: "clamp",
        });
  const pupilY =
    localFrame < 72
      ? 0.55
      : localFrame < 140
      ? interpolate(localFrame, [72, 92], [0.55, 0.35], { extrapolateRight: "clamp" })
      : localFrame < chickenDropFrame + 10
      ? interpolate(localFrame, [140, 156], [0.35, 0.05], { extrapolateRight: "clamp" })
      : interpolate(localFrame, [chickenDropFrame + 10, chickenDropFrame + 20], [0.05, 0.96], {
          extrapolateRight: "clamp",
        });
  const browY =
    localFrame >= chickenDropFrame + 10
      ? interpolate(localFrame, [chickenDropFrame + 10, chickenDropFrame + 20], [0.01, 0.044], {
          extrapolateRight: "clamp",
        })
      : localFrame >= 74 && localFrame < 138
      ? interpolate(localFrame, [74, 84, 138], [0.0, 0.036, 0.015], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0.008;

  // Zoomify Rapid Telephoto Whip-Zoom into Hero Close-Up after Beacon erupts (frames 108 -> 165)!
  const zoomifyT = spring({
    frame: Math.max(0, localFrame - 108),
    fps: 60,
    config: { damping: 20, stiffness: 95, mass: 1.0 },
  });
  const driftT = interpolate(localFrame, [0, 350], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hero stands at [1.18, 2.0, 0.65], head center at [1.18, 3.98, 0.65]
  // Smoothly pulls slightly back & tilts up when Chicken hops onto head so full Chicken + Hero fit cleanly!
  const camX = interpolate(zoomifyT, [0, 1], [-0.65 + driftT * 0.5, 1.48]);
  const camY =
    interpolate(zoomifyT, [0, 1], [2.65, 3.92]) + chickenSpring * 0.32;
  const camZ =
    interpolate(zoomifyT, [0, 1], [5.45, 4.15]) + chickenSpring * 0.72;
  const lookX = interpolate(zoomifyT, [0, 1], [0.28, 0.96]);
  const lookY =
    interpolate(zoomifyT, [0, 1], [3.35, 3.95]) + chickenSpring * 0.32;
  const lookZ = interpolate(zoomifyT, [0, 1], [0.25, 0.62]);
  const dutchRoll = interpolate(zoomifyT, [0, 1], [-0.055, -0.02]);

  // Exact optical distance from camera to Hero's 3D head for razor-sharp BokehPass focus!
  const focusDist = Math.hypot(camX - 1.18, camY - 3.95, camZ - 0.65);

  useEffect(() => {
    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
    camera.rotation.z += dutchRoll;
    if ("fov" in camera) {
      (camera as THREE.PerspectiveCamera).fov = interpolate(zoomifyT, [0, 1], [44, 29]);
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera, camX, camY, camZ, lookX, lookY, lookZ, dutchRoll, zoomifyT]);

  return (
    <>
      <CherryNightDOFPipeline
        phase={phase}
        beamPower={beamPower}
        focusDist={focusDist}
        aperture={interpolate(zoomifyT, [0, 1], [0.00035, 0.00105])}
      />

      {/* Crisp Diagonal Night Key Light + Warm Amber Side Lantern Bounce + Cool Sky Shadow Fill (11.39 + 11.41!) */}
      <hemisphereLight args={["#6D94DE", "#242D46", 0.72]} />
      {/* Cool-Warm Moonlight Key casting crisp diagonal face shadows */}
      <directionalLight
        position={[9, 14, 8]}
        intensity={1.95}
        color="#E6EEFF"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      {/* Signature Warm Golden Lantern Side Rim Light on Hero's Cheek & Vest (matches 11.39!) */}
      <pointLight
        position={[3.0, 4.1, 2.0]}
        color="#FF9C38"
        intensity={10.5}
        distance={11}
        decay={1.7}
      />

      {/* Crisp Blocky Night Clouds */}
      <MinecraftBlockyClouds phase={phase} color="#B8C8E8" opacity={0.78} altitude={15.5} />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[64, 64]} />
        <meshStandardMaterial map={grassMap} color="#7DA078" roughness={0.88} />
      </mesh>

      {/* Lush Pink Cherry Blossom Grove framing the background (blurred into creamy pink bokeh!) */}
      <MinecraftVoxelTree position={[-5.2, 0, -4.2]} variant="cherry" scale={1.15} />
      <MinecraftVoxelTree position={[5.4, 0, -4.8]} variant="cherry" scale={1.2} />
      <MinecraftVoxelTree position={[0.8, 0, -8.5]} variant="cherry" scale={1.32} />
      <MinecraftVoxelTree position={[-8.4, 0, -8.8]} variant="cherry" scale={1.25} />
      <MinecraftVoxelTree position={[8.8, 0, -8.4]} variant="cherry" scale={1.22} />

      {/* Warm Glowing Lantern Posts framing left & right (like 11.39!) */}
      <LanternPost position={[-3.2, 0, 1.4]} />
      <LanternPost position={[3.6, 0, 1.2]} />

      {/* Center Iron Pyramid + Crisp Cyan HDR Beacon Beam */}
      <BeaconPyramid3D
        position={[-0.55, 0, 0]}
        beamPower={beamPower}
        phase={phase}
        showBeaconBlock
      />

      {/* Upgraded 3D-Skin-Layers Hero with Goggles, Hinged Cape & Live Eye Tracking! */}
      <LumibonHero3D
        position={[1.18, 2.0, 0.65]}
        rotation={[0, -0.34, 0]}
        squashY={slamSquash * chickenLandBounce}
        headPitch={interpolate(beamPower, [0, 1], [-0.14, -0.06])}
        headYaw={interpolate(zoomifyT, [0, 1], [-0.18, 0.16])}
        headRoll={interpolate(zoomifyT, [0, 1], [0.04, -0.04])}
        pupilX={pupilX}
        pupilY={pupilY}
        browY={browY}
        browTilt={localFrame >= chickenDropFrame + 10 ? -0.1 : beamPower > 0.3 ? 0.08 : -0.04}
        torsoPitch={-0.04}
        rightArmRot={
          heroStillHoldingStar
            ? [-0.9 - raiseT * 1.05, -0.18, 0.35]
            : [-0.35, -0.12, 0.24]
        }
        rightElbowBend={heroStillHoldingStar ? -0.36 : -0.42}
        leftArmRot={[-0.22 - beamPower * 0.35, -0.12, -0.22]}
        leftElbowBend={-0.28}
        capeWave={phase * 3.6 + beamPower * 2.2}
        holdNetherStar={heroStillHoldingStar}
        starPhase={phase * 2.2}
      />

      {/* Cheeky 3D Minecraft Chicken perched right on Hero's goggles (11.39 finale nod!) */}
      {chickenVisible && (
        <HoppingChicken3D
          position={[1.15, chickenY, 0.68]}
          rotation={[0, -0.22, 0]}
          scale={0.76}
          flapPhase={localFrame < chickenDropFrame + 28 ? phase * 2.5 : phase * 0.5}
          headTilt={Math.sin(phase * 3.2) * 0.22}
        />
      )}

      {/* Foreground Foliage */}
      <LushGrassClump position={[-3.6, 0, 3.2]} scale={1.1} tint="#588A56" />
      <LushGrassClump position={[3.8, 0, 2.9]} scale={1.05} tint="#588A56" />
      <VoxelFlower type="poppy" position={[-2.5, 0, 3.3]} />
      <VoxelFlower type="daisy" position={[2.8, 0, 3.4]} />
    </>
  );
};
