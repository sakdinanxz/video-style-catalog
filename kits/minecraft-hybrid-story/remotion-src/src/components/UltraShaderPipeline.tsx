import React, { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { getUltraTextures } from "../textures/ultraTextures";

// BSL / Complementary Reimagined Post-Processing & Sky Dome ported from shopee100ai minecraftv1!
const SKY_PALETTES: Record<
  string,
  { top: string; mid: string; horizon: string; fog: string; fogDensity: number; bloom: number }
> = {
  night_moon: {
    top: "#4B70B0",
    mid: "#5A84C4",
    horizon: "#6695D4",
    fog: "#557DBB",
    fogDensity: 0.006,
    bloom: 0.28,
  },
  night_blue: {
    top: "#264272",
    mid: "#3C6298",
    horizon: "#5580B5",
    fog: "#385A8C",
    fogDensity: 0.011,
    bloom: 0.36,
  },
  interior_warm: {
    top: "#5A2E0C",
    mid: "#4A2408",
    horizon: "#381B06",
    fog: "#4A280A",
    fogDensity: 0.004,
    bloom: 0.34,
  },
  sunset_purple: {
    top: "#4A2B76",
    mid: "#9658B0",
    horizon: "#E4949C",
    fog: "#8E559B",
    fogDensity: 0.011,
    bloom: 0.35,
  },
  sunset_silhouette: {
    top: "#7E449E",
    mid: "#AC6BC1",
    horizon: "#E89B78",
    fog: "#AC6BC1",
    fogDensity: 0.005,
    bloom: 0.30,
  },
  sunset_clouds: {
    top: "#4A2766",
    mid: "#965188",
    horizon: "#E89D86",
    fog: "#8F5282",
    fogDensity: 0.01,
    bloom: 0.36,
  },
  sunrise_gold: {
    top: "#432255",
    mid: "#7A3661",
    horizon: "#E2905C",
    fog: "#8A4660",
    fogDensity: 0.007,
    bloom: 0.42,
  },
};

export const UltraSkyAndAtmosphere: React.FC<{
  skyMode: string;
  phase: number;
  showFireflies?: boolean;
  showGodrays?: boolean;
}> = ({ skyMode, phase, showFireflies = true, showGodrays = false }) => {
  const { scene, gl } = useThree();
  const tex = getUltraTextures();
  const pal = SKY_PALETTES[skyMode] || SKY_PALETTES.night_blue;

  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color(pal.top) },
          midColor: { value: new THREE.Color(pal.mid) },
          horizonColor: { value: new THREE.Color(pal.horizon) },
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
            float h = clamp(vDir.y * 1.45 + 0.14, 0.0, 1.0);
            vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.42, h));
            col = mix(col, topColor, smoothstep(0.36, 0.92, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    skyMat.uniforms.topColor.value.set(pal.top);
    skyMat.uniforms.midColor.value.set(pal.mid);
    skyMat.uniforms.horizonColor.value.set(pal.horizon);
    scene.fog = new THREE.FogExp2(pal.fog, pal.fogDensity);
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  }, [skyMat, pal, scene, gl]);

  // Soft Glowing Bokeh Fireflies (exact match to MoshiLab's floating yellow fireflies around grass & dock!)
  const fireflyGeo = useMemo(() => {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const h1 = Math.sin(i * 127.1 + 11.7) * 43758.5453;
      const h2 = Math.sin(i * 269.5 + 31.3) * 43758.5453;
      const h3 = Math.sin(i * 419.2 + 73.1) * 43758.5453;
      pos[i * 3] = ((h1 - Math.floor(h1)) - 0.5) * 18;
      pos[i * 3 + 1] = 0.35 + (h2 - Math.floor(h2)) * 4.5;
      pos[i * 3 + 2] = ((h3 - Math.floor(h3)) - 0.5) * 16;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  // GLSL Volumetric Godray Shafts from engine_minecraftv1.js
  const godrayMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          color: { value: new THREE.Color("#FFE49A") },
          opacity: { value: 0.16 },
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
            float horiz = pow(max(sin(vUv.x * 3.14159265), 0.0), 2.1);
            float vert = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.14, vUv.y);
            gl_FragColor = vec4(color, horiz * vert * opacity);
          }
        `,
      }),
    []
  );

  return (
    <group>
      <mesh material={skyMat}>
        <sphereGeometry args={[95, 32, 20]} />
      </mesh>
      {showFireflies && (
        <points geometry={fireflyGeo} position={[0, Math.sin(phase * 0.4) * 0.25, 0]}>
          <pointsMaterial
            color={skyMode === "sunrise_gold" ? "#FFE099" : "#FFF2A6"}
            map={tex.bokehSprite}
            size={0.28}
            sizeAttenuation
            transparent
            opacity={0.85}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      )}
      {showGodrays && (
        <group>
          {[-4.5, -1.5, 1.5, 4.5].map((rx, i) => (
            <mesh
              key={i}
              position={[rx, 4.2, -5.5]}
              rotation={[0, 0.12, -0.35]}
              material={godrayMat}
            >
              <planeGeometry args={[2.8, 16]} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

// True HDR EffectComposer + RenderPass + UnrealBloomPass + OutputPass inside R3F/Remotion!
export const UltraBloomComposer: React.FC<{ skyMode: string }> = ({ skyMode }) => {
  const { gl, scene, camera, size } = useThree();
  const pal = SKY_PALETTES[skyMode] || SKY_PALETTES.night_blue;

  const { composer, bloomPass } = useMemo(() => {
    const comp = new EffectComposer(gl);
    const renderPass = new RenderPass(scene, camera);
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      pal.bloom,
      0.44,
      1.02
    );
    const outputPass = new OutputPass();
    comp.addPass(renderPass);
    comp.addPass(bloom);
    comp.addPass(outputPass);
    return { composer: comp, bloomPass: bloom };
  }, [gl, scene, camera, size.width, size.height]);

  useEffect(() => {
    bloomPass.strength = pal.bloom;
  }, [bloomPass, pal.bloom]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
    return () => {
      composer.dispose();
    };
  }, [composer, size.width, size.height]);

  useFrame(() => {
    composer.render();
  }, 1);

  return null;
};

// Metallic Iron + HDR Emissive Amber Lantern from engine_minecraftv1.js!
export const UltraMinecraftLantern: React.FC<{
  position?: [number, number, number];
  scale?: number;
  lightIntensity?: number;
}> = ({ position = [0, 0, 0], scale = 1, lightIntensity = 12 }) => {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[0.48, 0.09, 0.48]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.56, 0]} castShadow>
        <boxGeometry args={[0.44, 0.1, 0.44]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.65, 0]} castShadow>
        <boxGeometry args={[0.24, 0.08, 0.24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>
      {/* HDR Emissive Core that triggers UnrealBloomPass! */}
      <mesh position={[0, 0.31, 0]}>
        <boxGeometry args={[0.34, 0.44, 0.34]} />
        <meshStandardMaterial
          color="#FFF6CC"
          emissive="#FF9624"
          emissiveIntensity={2.35}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>
      {[
        [-0.2, -0.2],
        [0.2, -0.2],
        [-0.2, 0.2],
        [0.2, 0.2],
      ].map(([cx, cz], i) => (
        <mesh key={i} position={[cx, 0.31, cz]} castShadow>
          <boxGeometry args={[0.055, 0.49, 0.055]} />
          <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
        </mesh>
      ))}
      <pointLight position={[0, 0.35, 0.2]} color="#FFA033" intensity={lightIntensity} distance={13} decay={1.6} />
    </group>
  );
};
