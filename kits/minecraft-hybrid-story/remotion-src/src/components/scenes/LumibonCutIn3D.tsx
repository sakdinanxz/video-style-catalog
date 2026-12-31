import React, { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { interpolate, spring } from "remotion";
import { getUltraTextures, tilePBR } from "../../textures/ultraTextures";
import { UltraMinecraftLantern } from "../UltraShaderPipeline";
import { LushGrassClump, VoxelFlower } from "../vfx/MinecraftVFX";
import { BeaconPyramid3D, LumibonHero3D } from "./HybridProps3D";

// Custom High-HDR @lumibon Dreamy Twilight-Gold Shader Pipeline
// Silky warm volumetric bloom + peach-violet horizon + floating gold & cyan bokeh embers!
const LumibonHDRAtmosphere: React.FC<{ phase: number; beamPower: number }> = ({
  phase,
  beamPower,
}) => {
  const { scene, gl, camera, size } = useThree();
  const tex = getUltraTextures();

  // Dreamy Sunset-Violet -> Warm Peach-Gold Sky Dome (@lumibon signature color grade)
  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color("#2B1A4A") },
          midColor: { value: new THREE.Color("#8B4D8B") },
          horizonColor: { value: new THREE.Color("#FFB573") },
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
            float h = clamp(vDir.y * 1.45 + 0.12, 0.0, 1.0);
            vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.44, h));
            col = mix(col, topColor, smoothstep(0.38, 0.94, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  // Volumetric Godray Light Shafts
  const godrayMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          color: { value: new THREE.Color("#FFE2A8") },
          opacity: { value: 0.2 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 color;
          uniform float opacity;
          varying vec2 vUv;
          void main() {
            float horiz = pow(max(sin(vUv.x * 3.14159265), 0.0), 2.0);
            float vert = smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
            gl_FragColor = vec4(color, horiz * vert * opacity);
          }
        `,
      }),
    []
  );

  // Golden & Cyan Floating Bokeh Embers
  const goldParticles = useMemo(() => {
    const count = 110;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const h1 = Math.sin(i * 127.1 + 9.3) * 43758.5453;
      const h2 = Math.sin(i * 269.5 + 21.7) * 43758.5453;
      const h3 = Math.sin(i * 419.2 + 57.1) * 43758.5453;
      pos[i * 3] = ((h1 - Math.floor(h1)) - 0.5) * 14;
      pos[i * 3 + 1] = 0.6 + (h2 - Math.floor(h2)) * 6.5;
      pos[i * 3 + 2] = ((h3 - Math.floor(h3)) - 0.5) * 12;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  const cyanParticles = useMemo(() => {
    const count = 65;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 2.39996;
      const rad = 0.5 + (i % 7) * 0.48;
      pos[i * 3] = Math.cos(angle) * rad;
      pos[i * 3 + 1] = 2.0 + (i / count) * 9.0;
      pos[i * 3 + 2] = Math.sin(angle) * rad;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useEffect(() => {
    scene.fog = new THREE.FogExp2("#9B5E8A", 0.012);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.12;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [scene, gl]);

  // Calibrated @lumibon HDR UnrealBloomPass (silky glow without washing out character colors!)
  const { composer, bloomPass } = useMemo(() => {
    const comp = new EffectComposer(gl);
    const renderPass = new RenderPass(scene, camera);
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      0.32,
      0.46,
      1.04
    );
    const outputPass = new OutputPass();
    comp.addPass(renderPass);
    comp.addPass(bloom);
    comp.addPass(outputPass);
    return { composer: comp, bloomPass: bloom };
  }, [gl, scene, camera, size.width, size.height]);

  useEffect(() => {
    // Softly boost bloom when Beacon erupts for dreamy @lumibon highlight glow
    bloomPass.strength = 0.28 + beamPower * 0.14;
  }, [bloomPass, beamPower]);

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
        <sphereGeometry args={[95, 32, 20]} />
      </mesh>

      {/* Radiant Low Sunset Disc behind the Beacon Pyramid for Dramatic Rim Glow */}
      <mesh position={[-3.2, 6.2, -26]}>
        <circleGeometry args={[3.4, 32]} />
        <meshBasicMaterial color="#FFE9BA" />
      </mesh>

      {/* Diagonal Warm Golden Godrays */}
      <group>
        {[-5.0, -2.0, 1.2, 4.4].map((rx, i) => (
          <mesh
            key={i}
            position={[rx, 5.4, -7.2]}
            rotation={[0, 0.14, -0.34]}
            material={godrayMat}
          >
            <planeGeometry args={[3.2, 18]} />
          </mesh>
        ))}
      </group>

      {/* Floating Golden Bokeh Embers */}
      <points
        geometry={goldParticles}
        position={[0, Math.sin(phase * 0.7) * 0.35 + phase * 0.12, 0]}
      >
        <pointsMaterial
          color="#FFE39C"
          map={tex.bokehSprite}
          size={0.34}
          sizeAttenuation
          transparent
          opacity={0.92}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Rising Cyan Beacon Sparkles around the Beam */}
      {beamPower > 0.05 && (
        <points
          geometry={cyanParticles}
          position={[0, (phase * 1.8) % 3.5, 0]}
          rotation={[0, phase * 0.7, 0]}
        >
          <pointsMaterial
            color="#7DF9FF"
            map={tex.bokehSprite}
            size={0.36}
            sizeAttenuation
            transparent
            opacity={0.9 * beamPower}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
};

// Beat 4: High-HDR 3D Character Cut-In (@lumibon Style)
// Hero stands triumphantly on the Iron Pyramid -> raises Nether Star -> Beacon Beam erupts into the sky!
export const LumibonCutIn3D: React.FC<{ localFrame: number }> = ({
  localFrame,
}) => {
  const { camera } = useThree();
  const tex = getUltraTextures();
  const phase = localFrame / 60;
  const grassGround = useMemo(() => tilePBR(tex.grassTop, 28, 28, "lgrass"), [tex]);

  // Ignition moment at localFrame = 78 (~1.3s into Cut-In)
  const igniteSpring = spring({
    frame: Math.max(0, localFrame - 78),
    fps: 60,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });
  const beamPower = localFrame < 78 ? 0 : Math.min(1, igniteSpring);

  // Hero Arm Motion: raises glowing Nether Star high -> lowers hand in triumphant activation pose!
  const raiseT = interpolate(localFrame, [0, 68, 86], [0, 1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroStillHoldingStar = localFrame < 76;

  // Dynamic Low-Angle Cinematic Orbit + Subtle Pull-Back to reveal the towering HDR Beacon Beam!
  const orbitT = interpolate(localFrame, [0, 270], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  useEffect(() => {
    const angle = interpolate(orbitT, [0, 1], [-0.42, 0.36]);
    const dist = interpolate(orbitT, [0, 0.32, 1], [4.5, 4.15, 6.4]);
    const camY = interpolate(orbitT, [0, 0.35, 1], [2.45, 2.55, 3.65]);
    const lookY = interpolate(orbitT, [0, 0.35, 1], [3.05, 3.15, 4.25]);

    camera.position.set(
      Math.sin(angle) * dist + 0.35,
      camY,
      Math.cos(angle) * dist
    );
    camera.lookAt(0.15, lookY, 0);
    if ("fov" in camera) {
      (camera as THREE.PerspectiveCamera).fov = interpolate(
        orbitT,
        [0, 1],
        [36, 44]
      );
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  }, [camera, orbitT]);

  return (
    <>
      <LumibonHDRAtmosphere phase={phase} beamPower={beamPower} />

      {/* Warm Rim Backlight + Rich Studio Fill for Crisp @lumibon 3D Character Separation */}
      <hemisphereLight args={["#D8B4E2", "#3A2622", 0.78]} />
      <directionalLight
        position={[-6, 11, -12]}
        intensity={2.4}
        color="#FFC87C"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />
      <directionalLight position={[7, 6, 9]} intensity={1.35} color="#FFF3E0" />

      {/* Lush Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial
          map={grassGround.map}
          bumpMap={grassGround.bumpMap}
          bumpScale={0.04}
          roughness={0.86}
        />
      </mesh>

      {/* Scenic Distant Voxel Hills & Tree Silhouettes for Rich Depth */}
      {[
        [-9.5, 1.5, -13.5, 7, 3, 5],
        [9.8, 2.0, -14.5, 8, 4, 6],
        [-4.8, 1.0, -16.0, 6, 2, 5],
        [4.5, 1.2, -15.5, 6, 2.4, 5],
      ].map(([hx, hy, hz, w, h, d], idx) => (
        <mesh key={`hill-${idx}`} position={[hx, hy, hz]} receiveShadow>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial color="#3B6B46" roughness={0.9} />
        </mesh>
      ))}
      {[
        [-7.2, 0, -9.2, 1.15],
        [6.8, 0, -8.6, 1.05],
        [-11.0, 0, -6.5, 1.25],
        [10.4, 0, -6.8, 1.2],
      ].map(([tx, ty, tz, s], idx) => (
        <group key={`ltree-${idx}`} position={[tx, ty, tz]} scale={s}>
          <mesh position={[0, 2.0, 0]} castShadow>
            <boxGeometry args={[0.9, 4.0, 0.9]} />
            <meshStandardMaterial color="#583820" roughness={0.88} />
          </mesh>
          <mesh position={[0, 4.4, 0]} castShadow>
            <boxGeometry args={[3.5, 1.8, 3.5]} />
            <meshStandardMaterial color="#3C7444" roughness={0.86} />
          </mesh>
          <mesh position={[0, 5.7, 0]} castShadow>
            <boxGeometry args={[2.1, 1.1, 2.1]} />
            <meshStandardMaterial color="#46834D" roughness={0.86} />
          </mesh>
        </group>
      ))}

      {/* Center Iron Pyramid + Erupting HDR Beacon Beam */}
      <BeaconPyramid3D
        position={[-0.35, 0, 0]}
        beamPower={beamPower}
        phase={phase}
        showBeaconBlock
      />

      {/* Hero Standing Expressively on the Pyramid Step beside the Beacon! */}
      <LumibonHero3D
        position={[1.38, 2.0, 0.65]}
        rotation={[0, -0.45, 0]}
        headPitch={interpolate(beamPower, [0, 1], [-0.1, -0.26])}
        headYaw={0.22}
        torsoPitch={-0.05}
        rightArmRot={[-0.55 - raiseT * 0.72, -0.28, 0.52]}
        rightElbowBend={-0.38}
        leftArmRot={[-0.22, -0.1, -0.16 - beamPower * 0.16]}
        leftElbowBend={-0.25}
        capeWave={phase * 3.8 + beamPower * 2.5}
        holdNetherStar={heroStillHoldingStar}
        starPhase={phase * 2.2}
      />

      {/* Atmospheric Lanterns + Flowers around the Pyramid Base */}
      <UltraMinecraftLantern position={[-3.4, 0, 2.8]} lightIntensity={4.5} />
      <UltraMinecraftLantern position={[3.4, 0, 2.8]} lightIntensity={4.5} />
      <LushGrassClump position={[-3.8, 0, 3.6]} scale={1.1} />
      <LushGrassClump position={[3.6, 0, 3.2]} scale={1.05} />
      <VoxelFlower type="poppy" position={[-2.6, 0, 3.4]} />
      <VoxelFlower type="daisy" position={[2.8, 0, 3.7]} />
    </>
  );
};
