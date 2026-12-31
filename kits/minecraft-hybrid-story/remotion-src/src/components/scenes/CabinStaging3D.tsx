import React, { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { interpolate, spring } from "remotion";
import {
  getHybridTextures,
  LumibonHero3D,
  MinecraftBlockyClouds,
  MinecraftVoxelTree,
} from "./HybridProps3D";
import { ArticulatedVillager3D, SpruceCabin3D } from "./StoryCharacters3D";

// Beat 4 (13.80s - 18.40s | 276 frames) — Direct Homage to Clip 2 (11.40)!
//   Shot 4A (f0..107): Dramatic Red-Orange Underlit Hero Reveal against Deep Royal Blue Night Sky!
//   Shot 4B (f108..276): Deadpan Symmetrical Flat Wide Cabin Staging (Spruce Cabin + 2 Warm Lanterns, Hero Left, Villager Right!)
const NightStagingComposer: React.FC<{ isRedDramatic: boolean }> = ({
  isRedDramatic,
}) => {
  const { gl, scene, camera, size } = useThree();

  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color("#0B1442") },
          midColor: { value: new THREE.Color("#172663") },
          horizonColor: { value: new THREE.Color("#2D3A64") },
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
            float h = clamp(vDir.y * 1.5 + 0.12, 0.0, 1.0);
            vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.42, h));
            col = mix(col, topColor, smoothstep(0.36, 0.92, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    scene.fog = new THREE.FogExp2(isRedDramatic ? "#161E48" : "#242B3E", 0.012);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.06;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [scene, gl, isRedDramatic]);

  const composer = useMemo(() => {
    const comp = new EffectComposer(gl);
    comp.addPass(new RenderPass(scene, camera));
    comp.addPass(
      new UnrealBloomPass(
        new THREE.Vector2(size.width, size.height),
        0.22,
        0.4,
        1.08
      )
    );
    comp.addPass(new OutputPass());
    return comp;
  }, [gl, scene, camera, size.width, size.height]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
    return () => composer.dispose();
  }, [composer, size.width, size.height]);

  useFrame(() => {
    composer.render();
  }, 1);

  return (
    <mesh material={skyMat}>
      <sphereGeometry args={[95, 32, 20]} />
    </mesh>
  );
};

export const CabinStaging3D: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { camera } = useThree();
  const htex = getHybridTextures();
  const phase = localFrame / 60;
  const isRedDramatic = localFrame < 108;

  const snowMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#E2E8F0", roughness: 0.9 }),
    []
  );
  const pathMap = useMemo(() => {
    const m = htex.bareDirtPath.clone();
    m.repeat.set(16, 2);
    m.needsUpdate = true;
    return m;
  }, [htex]);

  // Dramatic pop-up spring on Shot 4A (like 11.40 Santa pop-up!)
  const popSpring = spring({
    frame: localFrame,
    fps: 60,
    config: { damping: 14, stiffness: 170, mass: 0.85 },
  });

  useEffect(() => {
    if (isRedDramatic) {
      // Shot 4A: Dramatic Low-Angle Hero Underlit Shot (exact 11.40 t=00.70 camera!)
      const z = interpolate(localFrame, [0, 108], [3.6, 3.1]);
      camera.position.set(-2.4, 1.05, z);
      camera.lookAt(-2.4, 1.85, 0.2);
      if ("fov" in camera) {
        (camera as THREE.PerspectiveCamera).fov = 40;
        (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
      }
    } else {
      // Shot 4B: Deadpan Symmetrical Flat Wide Staging (exact 11.40 t=11.90 camera!)
      const tW = interpolate(localFrame, [108, 276], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      camera.position.set(0, 2.05, interpolate(tW, [0, 1], [8.8, 8.2]));
      camera.lookAt(0, 1.85, -1.2);
      if ("fov" in camera) {
        (camera as THREE.PerspectiveCamera).fov = 38;
        (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
      }
    }
  }, [camera, isRedDramatic, localFrame]);

  // Hero & Villager walk-in / nod choreography in Shot 4B
  const walkToSpot = interpolate(localFrame, [108, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <NightStagingComposer isRedDramatic={isRedDramatic} />

      <MinecraftBlockyClouds
        phase={phase}
        color={isRedDramatic ? "#8EA2D4" : "#9FAAC2"}
        opacity={0.85}
        altitude={11.5}
      />

      {/* Dramatic Red-Orange Underlighting on Shot 4A -> Clean Crisp Moonlight + Warm Cabin Lanterns on Shot 4B! */}
      {isRedDramatic ? (
        <>
          <hemisphereLight args={["#3C56A8", "#5E1E12", 0.55]} />
          <pointLight
            position={[-2.4, 0.55, 1.85]}
            color="#FF4F1F"
            intensity={16}
            distance={9}
            decay={1.6}
          />
          <directionalLight position={[6, 10, 6]} intensity={0.6} color="#7DA4FF" />
        </>
      ) : (
        <>
          <hemisphereLight args={["#94B2DC", "#3A3F52", 0.82]} />
          <directionalLight
            position={[8, 14, 10]}
            intensity={1.5}
            color="#DCE9FF"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-bias={-0.0004}
          />
        </>
      )}

      {/* Crisp Snowy Ground + Horizontal Sandy Path across the Cabin Front (exact 11.40 layout!) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[64, 64]} />
        <meshStandardMaterial color="#DFE7F2" roughness={0.92} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0.6]} receiveShadow>
        <planeGeometry args={[28, 2.2]} />
        <meshStandardMaterial map={pathMap} roughness={0.88} />
      </mesh>

      {/* Center Symmetrical Spruce Cabin with 2 Warm Hanging Lanterns */}
      <SpruceCabin3D position={[0, 0, -1.6]} />

      {/* Hero on Left holding the Glowing Nether Star! */}
      <LumibonHero3D
        position={[
          isRedDramatic ? -2.4 : interpolate(walkToSpot, [0, 1], [-3.4, -2.55]),
          isRedDramatic ? interpolate(popSpring, [0, 1], [-0.45, 0]) : 0,
          0.55,
        ]}
        rotation={[0, isRedDramatic ? 0.06 : 1.48, 0]}
        headPitch={isRedDramatic ? -0.14 : -0.05}
        headYaw={isRedDramatic ? 0 : 0.12}
        pupilX={isRedDramatic ? 0 : 0.35}
        browY={isRedDramatic ? 0.03 : 0.01}
        browTilt={isRedDramatic ? 0.12 : 0}
        rightArmRot={isRedDramatic ? [-1.55, 0.1, 0.25] : [-1.2, 0.1, 0.15]}
        rightElbowBend={-0.32}
        leftArmRot={[-0.25, 0, -0.18]}
        walkPhase={!isRedDramatic && walkToSpot < 0.98 ? phase * 7.5 : 0}
        capeWave={phase * 2.8}
        holdNetherStar
        starPhase={phase * 2.2}
      />

      {/* Villager on Right Nodding Approvingly (in Frost-Teal Snow Robe just like 11.40 right villager!) */}
      <ArticulatedVillager3D
        position={[interpolate(walkToSpot, [0, 1], [3.5, 2.55]), 0, 0.55]}
        rotation={[0, -1.48, 0]}
        robeColor="#5B9BA6"
        trimColor="#3D6E78"
        pupilX={-0.35}
        nodPhase={!isRedDramatic ? phase * 5.2 : 0}
      />

      {/* Snowy Pine/Oak Silhouettes Framing Left & Right */}
      <MinecraftVoxelTree position={[-6.8, 0, -4.5]} variant="oak" scale={1.15} />
      <MinecraftVoxelTree position={[6.8, 0, -4.5]} variant="oak" scale={1.15} />
      <mesh position={[-7.5, 0.5, -2.2]} material={snowMat} castShadow>
        <boxGeometry args={[2.2, 1.0, 2.2]} />
      </mesh>
      <mesh position={[7.6, 0.6, -2.0]} material={snowMat} castShadow>
        <boxGeometry args={[2.4, 1.2, 2.4]} />
      </mesh>
    </>
  );
};
