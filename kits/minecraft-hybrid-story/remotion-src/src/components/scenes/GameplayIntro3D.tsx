import React, { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { interpolate } from "remotion";
import { getUltraTextures } from "../../textures/ultraTextures";
import { LushGrassClump, VoxelFlower } from "../vfx/MinecraftVFX";
import {
  BeaconPyramid3D,
  getHybridTextures,
  LumibonHero3D,
  MinecraftBlockyClouds,
  MinecraftCraftingTable3D,
  MinecraftVoxelTree,
} from "./HybridProps3D";

// Bare-Bones / Iris Daylight Sky Dome + Calibrated Optical BokehPass + Tight Bloom
// Palette measured directly from user's real game footage (unknown_2026.12.31-11.41.mp4):
//   Day Sky Top: #467FD4 | Mid: #7DB4EC | Horizon: #C9E7FF
//   Sunlit Grass: #52A826 | Warm Sandy Path: #D4B47C | Crisp 45° Sun Shadows!
const IrisDaylightPipeline: React.FC<{ focusDist: number; aperture: number }> = ({
  focusDist,
  aperture,
}) => {
  const { gl, scene, camera, size } = useThree();

  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color("#447CD0") },
          midColor: { value: new THREE.Color("#7AB3EB") },
          horizonColor: { value: new THREE.Color("#CBE7FF") },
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
            float h = clamp(vDir.y * 1.65 + 0.08, 0.0, 1.0);
            vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.35, h));
            col = mix(col, topColor, smoothstep(0.32, 0.88, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    // Crisp daylight atmospheric depth (light sky haze only far away, zero muddy fog!)
    scene.fog = new THREE.FogExp2("#B9DCF7", 0.0085);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [scene, gl]);

  const { composer, bokehPass } = useMemo(() => {
    const comp = new EffectComposer(gl);
    const renderPass = new RenderPass(scene, camera);
    const bokeh = new BokehPass(scene, camera, {
      focus: focusDist,
      aperture,
      maxblur: 0.006,
    });
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      0.16,
      0.34,
      1.12
    );
    const outputPass = new OutputPass();
    comp.addPass(renderPass);
    comp.addPass(bokeh);
    comp.addPass(bloom);
    comp.addPass(outputPass);
    return { composer: comp, bokehPass: bokeh };
  }, [gl, scene, camera, size.width, size.height]);

  useEffect(() => {
    const u = bokehPass.uniforms as Record<string, THREE.IUniform>;
    if (u.focus) u.focus.value = focusDist;
    if (u.aperture) u.aperture.value = aperture;
  }, [bokehPass, focusDist, aperture]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
    return () => composer.dispose();
  }, [composer, size.width, size.height]);

  useFrame(() => {
    composer.render();
  }, 1);

  return (
    <mesh material={skyMat}>
      <sphereGeometry args={[105, 32, 20]} />
    </mesh>
  );
};

// Beat 1: Bright Bare-Bones / Iris Daylight Village Clearing (Inspired directly by 11.41!)
// Hero runs up with Punchy stride -> Zoomify smooth telephoto push-in onto Crafting Table!
export const GameplayIntro3D: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { camera } = useThree();
  const tex = getUltraTextures();
  const htex = getHybridTextures();
  const phase = localFrame / 60;

  // Tiled Bare-Bones vibrant grass & warm sandy dirt path
  const grassMap = useMemo(() => {
    const m = htex.bareGrassTop.clone();
    m.repeat.set(34, 34);
    m.needsUpdate = true;
    return m;
  }, [htex]);

  const pathMap = useMemo(() => {
    const m = htex.bareDirtPath.clone();
    m.repeat.set(3, 18);
    m.needsUpdate = true;
    return m;
  }, [htex]);

  const cobbleMap = useMemo(() => {
    const m = htex.bareCobble.clone();
    m.repeat.set(1, 14);
    m.needsUpdate = true;
    return m;
  }, [htex]);

  const plankMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: tex.oakPlanks.map,
        roughness: 0.82,
      }),
    [tex]
  );

  // Zoomify Smooth Telephoto Push-In (FOV 48 -> 32) matching real Zoomify Fabric mod feel!
  const t = interpolate(localFrame, [0, 232], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ease = 1 - Math.pow(1 - t, 2.3);

  const camX = interpolate(ease, [0, 1], [4.2, 1.55]);
  const camY = interpolate(ease, [0, 1], [3.05, 1.85]);
  const camZ = interpolate(ease, [0, 1], [8.2, 4.15]);
  const lookX = interpolate(ease, [0, 1], [0.15, 0.32]);
  const lookY = interpolate(ease, [0, 1], [1.45, 1.15]);
  const lookZ = interpolate(ease, [0, 1], [-1.8, 0.25]);

  const focusDist = Math.hypot(camX - 0.15, camY - 1.25, camZ - 0.35);

  useEffect(() => {
    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
    if ("fov" in camera) {
      (camera as THREE.PerspectiveCamera).fov = interpolate(ease, [0, 1], [48, 33]);
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera, camX, camY, camZ, lookX, lookY, lookZ, ease]);

  // Punchy walking stride into crisp stop right next to Crafting Table
  const walkAmt = interpolate(localFrame, [0, 108], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroZ = interpolate(localFrame, [0, 108], [2.8, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Expressive eye dart: looks ahead at Pyramid -> darts down-left toward Crafting Table!
  const pupilX = interpolate(localFrame, [95, 120], [0.1, -0.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pupilY = interpolate(localFrame, [95, 120], [0.15, -0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const browY = interpolate(localFrame, [110, 126], [0, 0.028], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <IrisDaylightPipeline
        focusDist={focusDist}
        aperture={interpolate(ease, [0, 1], [0.00018, 0.00042])}
      />

      {/* Crisp Bare-Bones / Iris 45-Degree Warm Sunlight + Cool Sky Shadow Fill */}
      <hemisphereLight args={["#9CC9FF", "#54762C", 0.92]} />
      <directionalLight
        position={[14, 19, 10]}
        intensity={2.65}
        color="#FFF3D6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />

      {/* Thick 3D White Blocky Minecraft Clouds */}
      <MinecraftBlockyClouds phase={phase} color="#F7FAFF" opacity={0.94} altitude={14.5} />

      {/* Sunlit Vibrant Grass Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[68, 68]} />
        <meshStandardMaterial map={grassMap} roughness={0.86} />
      </mesh>

      {/* Warm Sandy Dirt Path + Cobblestone Edging (Direct from 11.41 Village Path!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -2.5]} receiveShadow>
        <planeGeometry args={[2.8, 18]} />
        <meshStandardMaterial map={pathMap} roughness={0.88} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.65, 0.018, -2.0]} receiveShadow>
        <planeGeometry args={[0.55, 14]} />
        <meshStandardMaterial map={cobbleMap} roughness={0.82} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.65, 0.018, -2.0]} receiveShadow>
        <planeGeometry args={[0.55, 14]} />
        <meshStandardMaterial map={cobbleMap} roughness={0.82} />
      </mesh>

      {/* Rustic Oak Fence Posts along left garden (like 11.41!) */}
      {[-3.2, -2.3, -1.4, -0.5].map((fz, i) => (
        <group key={`fn-${i}`} position={[-2.6, 0, fz]}>
          <mesh position={[0, 0.52, 0]} material={plankMat} castShadow receiveShadow>
            <boxGeometry args={[0.24, 1.04, 0.24]} />
          </mesh>
          {i < 3 && (
            <>
              <mesh position={[0, 0.78, 0.45]} material={plankMat} castShadow>
                <boxGeometry args={[0.12, 0.14, 0.9]} />
              </mesh>
              <mesh position={[0, 0.4, 0.45]} material={plankMat} castShadow>
                <boxGeometry args={[0.12, 0.14, 0.9]} />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Unlit Iron Pyramid Altar waiting for the Beacon */}
      <BeaconPyramid3D
        position={[0, 0, -7.2]}
        beamPower={0}
        phase={phase}
        showBeaconBlock={false}
      />

      {/* Crafting Table right beside Hero */}
      <MinecraftCraftingTable3D position={[0.78, 0, 0.15]} rotationY={-0.16} />

      {/* Upgraded 3D-Skin-Layers Hero with Punchy Stride + Animated Pupils */}
      <LumibonHero3D
        position={[-0.42, 0, heroZ]}
        rotation={[0, 2.38, 0]}
        walkPhase={walkAmt > 0.02 ? phase * 8.2 * walkAmt : 0}
        torsoPitch={walkAmt * 0.16}
        headPitch={0.18 + Math.sin(phase * 2.2) * 0.03}
        headYaw={-0.24}
        pupilX={pupilX}
        pupilY={pupilY}
        browY={browY}
        rightArmRot={[-0.78, 0.15, 0.14]}
        rightElbowBend={-0.36}
        leftArmRot={[-0.18 + walkAmt * 0.45, 0, -0.1]}
        capeWave={phase * 3.0 + walkAmt * 2.2}
      />

      {/* Authentic Stepped Voxel Oak & Cherry Blossom Trees */}
      <MinecraftVoxelTree position={[-5.4, 0, -4.6]} variant="oak" scale={1.0} />
      <MinecraftVoxelTree position={[6.2, 0, -5.2]} variant="oak" scale={1.08} />
      <MinecraftVoxelTree position={[-8.8, 0, -10.5]} variant="cherry" scale={1.15} />
      <MinecraftVoxelTree position={[9.2, 0, -11.2]} variant="oak" scale={1.2} />
      <MinecraftVoxelTree position={[1.5, 0, -14.5]} variant="oak" scale={1.15} />

      {/* Crisp Alpha-Cutout Tall Grass & Flowers */}
      {[
        [-2.4, 0, 1.9],
        [-2.1, 0, 0.7],
        [2.5, 0, 1.4],
        [2.9, 0, -0.6],
        [-3.4, 0, -3.9],
        [3.5, 0, -3.8],
      ].map(([gx, gy, gz], i) => (
        <LushGrassClump
          key={`g-${i}`}
          position={[gx, gy, gz]}
          scale={0.9 + (i % 3) * 0.14}
          rotationY={i * 0.7}
          tint="#63B830"
        />
      ))}
      <VoxelFlower type="poppy" position={[-2.0, 0, 1.6]} />
      <VoxelFlower type="daisy" position={[2.4, 0, 0.3]} />
      <VoxelFlower type="sunflower" position={[-3.9, 0, -5.4]} rotationY={0.4} />
    </>
  );
};
