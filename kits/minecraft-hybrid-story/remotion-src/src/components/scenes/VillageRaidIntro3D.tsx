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
import { ArticulatedVillager3D, TargetBlock3D } from "./StoryCharacters3D";

// Bare-Bones / Iris Daylight Pipeline with Optical BokehPass + Crisp 45° Sun Shadows
const DaylightBokehPipeline: React.FC<{
  focusDist: number;
  aperture: number;
}> = ({ focusDist, aperture }) => {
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
    scene.fog = new THREE.FogExp2("#B9DCF7", 0.008);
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
      maxblur: 0.012,
    });
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      0.14,
      0.34,
      1.14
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

// BEAT 1 (0.00s - 4.87s):
//   Shot 1A (f0..131): Bare-Bones Daylight Village (Target Block, Sandy Path, Oak Fence, 3D Hero jogging up!)
//   Shot 1B (f132..292): ICONIC 11.41 Villager ECU with Diagonal 45° Nose Shadow + Creamy Bokeh DOF + Darting Green Pupils!
export const VillageRaidIntro3D: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { camera } = useThree();
  const tex = getUltraTextures();
  const htex = getHybridTextures();
  const phase = localFrame / 60;
  const isVillagerECU = localFrame >= 132;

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

  // Camera Choreography:
  // Shot 1A (f0..131): Zoomify smooth establishing glide across sunlit village
  // Shot 1B (f132..292): Hard cinema cut into tight Villager ECU (exact 11.41 framing!)
  const tA = interpolate(localFrame, [0, 131], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tB = interpolate(localFrame, [132, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Villager sits at [0.25, 0, -1.6], head center at [0.25, 1.82, -1.6]
  const camX = isVillagerECU
    ? interpolate(tB, [0, 1], [0.22, 0.28])
    : interpolate(tA, [0, 1], [4.1, 2.05]);
  const camY = isVillagerECU
    ? interpolate(tB, [0, 1], [1.86, 1.83])
    : interpolate(tA, [0, 1], [2.95, 2.05]);
  const camZ = isVillagerECU
    ? interpolate(tB, [0, 1], [0.28, 0.05])
    : interpolate(tA, [0, 1], [7.6, 4.65]);

  const lookX = isVillagerECU ? 0.25 : interpolate(tA, [0, 1], [-0.15, 0.15]);
  const lookY = isVillagerECU ? 1.82 : interpolate(tA, [0, 1], [1.45, 1.3]);
  const lookZ = isVillagerECU ? -1.6 : interpolate(tA, [0, 1], [-1.8, -0.6]);

  const focusDist = isVillagerECU
    ? Math.hypot(camX - 0.25, camY - 1.82, camZ - -1.28)
    : Math.hypot(camX - 0.2, camY - 1.3, camZ - 0.2);

  useEffect(() => {
    camera.position.set(camX, camY, camZ);
    camera.lookAt(lookX, lookY, lookZ);
    if ("fov" in camera) {
      (camera as THREE.PerspectiveCamera).fov = isVillagerECU
        ? interpolate(tB, [0, 1], [28, 25])
        : interpolate(tA, [0, 1], [48, 36]);
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera, camX, camY, camZ, lookX, lookY, lookZ, isVillagerECU, tA, tB]);

  // Hero jogs in during Shot 1A
  const walkAmt = interpolate(localFrame, [0, 102], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroZ = interpolate(localFrame, [0, 102], [3.2, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Villager Expressive Eye Dart during Shot 1B (exact 11.41 t=12..16 choreography!):
  // Center -> sharp dart LEFT -> sharp dart RIGHT -> alarmed raised unibrow!
  const vPupilX =
    localFrame < 156
      ? 0
      : localFrame < 194
      ? interpolate(localFrame, [156, 166], [0, -0.88], { extrapolateRight: "clamp" })
      : interpolate(localFrame, [194, 206], [-0.88, 0.82], { extrapolateRight: "clamp" });
  const vBrowY =
    localFrame >= 190
      ? interpolate(localFrame, [190, 204], [0, 0.032], { extrapolateRight: "clamp" })
      : 0;
  const vHeadYaw = isVillagerECU
    ? interpolate(localFrame, [132, 166, 208, 260], [0, -0.09, 0.08, 0.02], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : -0.2;

  return (
    <>
      <DaylightBokehPipeline
        focusDist={focusDist}
        aperture={isVillagerECU ? 0.00145 : 0.00024}
      />

      {/* Crisp 45-Degree Diagonal Sun Casting Sharp Shadow from Villager's 3D Nose! */}
      <hemisphereLight args={["#9CC9FF", "#54762C", 0.88]} />
      <directionalLight
        position={[-11, 16, 11]}
        intensity={2.75}
        color="#FFF3D6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      <MinecraftBlockyClouds phase={phase} color="#F7FAFF" opacity={0.94} altitude={14.5} />

      {/* Sunlit Grass & Sandy Village Path + Cobblestone Edging */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[68, 68]} />
        <meshStandardMaterial map={grassMap} roughness={0.86} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -2.5]} receiveShadow>
        <planeGeometry args={[2.9, 18]} />
        <meshStandardMaterial map={pathMap} roughness={0.88} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.7, 0.018, -2.0]} receiveShadow>
        <planeGeometry args={[0.55, 14]} />
        <meshStandardMaterial map={cobbleMap} roughness={0.82} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.7, 0.018, -2.0]} receiveShadow>
        <planeGeometry args={[0.55, 14]} />
        <meshStandardMaterial map={cobbleMap} roughness={0.82} />
      </mesh>

      {/* Iconic 11.41 Target Block + Oak Fence */}
      <TargetBlock3D position={[-2.55, 0, 0.15]} />
      {[-3.4, -2.5, -1.6, -0.7].map((fz, i) => (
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

      {/* Unlit Iron Pyramid in Background */}
      <BeaconPyramid3D
        position={[0, 0, -8.5]}
        beamPower={0}
        phase={phase}
        showBeaconBlock={false}
      />

      {/* Crafting Table */}
      <MinecraftCraftingTable3D position={[1.15, 0, 0.1]} rotationY={-0.16} />

      {/* 3D Villager (Centerpiece of Shot 1B ECU!) */}
      <ArticulatedVillager3D
        position={[0.25, 0, -1.6]}
        rotation={[0, 0, 0]}
        headYaw={vHeadYaw}
        pupilX={vPupilX}
        browY={vBrowY}
        browTilt={localFrame >= 190 ? 0.05 : 0}
      />

      {/* Hero jogging in during Shot 1A (hidden cleanly out of ECU sightline in Shot 1B) */}
      {!isVillagerECU && (
        <LumibonHero3D
          position={[-0.65, 0, heroZ]}
          rotation={[0, 2.65, 0]}
          walkPhase={walkAmt > 0.02 ? phase * 8.4 * walkAmt : 0}
          torsoPitch={walkAmt * 0.16}
          headPitch={0.1}
          headYaw={-0.2}
          capeWave={phase * 3.2 + walkAmt * 2.4}
        />
      )}

      {/* Stepped Voxel Trees */}
      <MinecraftVoxelTree position={[-5.4, 0, -5.2]} variant="oak" scale={1.04} />
      <MinecraftVoxelTree position={[5.6, 0, -4.8]} variant="oak" scale={1.06} />
      <MinecraftVoxelTree position={[-2.4, 0, -11.5]} variant="oak" scale={1.15} />
      <MinecraftVoxelTree position={[3.8, 0, -12.0]} variant="cherry" scale={1.12} />

      {/* Foliage */}
      {[
        [-2.3, 0, 1.9],
        [2.5, 0, 1.3],
        [2.9, 0, -0.7],
        [-3.4, 0, -4.0],
        [3.4, 0, -3.6],
      ].map(([gx, gy, gz], i) => (
        <LushGrassClump
          key={`vg-${i}`}
          position={[gx, gy, gz]}
          scale={0.95 + (i % 3) * 0.12}
          rotationY={i * 0.7}
          tint="#63B830"
        />
      ))}
      <VoxelFlower type="poppy" position={[-2.0, 0, 1.5]} />
      <VoxelFlower type="daisy" position={[2.4, 0, 0.2]} />
    </>
  );
};
