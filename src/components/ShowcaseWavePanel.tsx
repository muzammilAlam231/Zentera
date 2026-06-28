"use client";

import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";

type WaveSurfaceProps = {
  url: string;
  phase: number;
  active: boolean;
  reducedMotion: boolean;
};

const waveVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uAmp;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float t = uTime + uPhase;
    float waveX = sin(pos.x * 7.0 + t * 1.6) * 0.55;
    float waveY = sin(pos.y * 5.5 + t * 1.1) * 0.35;
    float ripple = sin((pos.x + pos.y) * 4.0 + t * 0.9) * 0.45;
    float height = (waveX + waveY + ripple) * uAmp;

    pos.z += height;
    pos.x += sin(pos.y * 3.5 + t * 0.7) * uAmp * 0.35;

    vHeight = height;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const waveFragment = /* glsl */ `
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying float vHeight;

  void main() {
    vec4 color = texture2D(uMap, vUv);
    float shade = 1.0 + vHeight * 2.5;
    color.rgb *= shade;
    gl_FragColor = color;
  }
`;

const wireVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uAmp;

  void main() {
    vec3 pos = position;
    float t = uTime + uPhase;
    float waveX = sin(pos.x * 7.0 + t * 1.6) * 0.55;
    float waveY = sin(pos.y * 5.5 + t * 1.1) * 0.35;
    float ripple = sin((pos.x + pos.y) * 4.0 + t * 0.9) * 0.45;
    float height = (waveX + waveY + ripple) * uAmp;

    pos.z += height + 0.004;
    pos.x += sin(pos.y * 3.5 + t * 0.7) * uAmp * 0.35;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const wireFragment = /* glsl */ `
  void main() {
    gl_FragColor = vec4(0.45, 0.72, 1.0, 0.38);
  }
`;

function WaveSurface({ url, phase, active, reducedMotion }: WaveSurfaceProps) {
  const texture = useTexture(url);
  const surfaceMat = useRef<THREE.ShaderMaterial>(null);
  const wireMat = useRef<THREE.ShaderMaterial>(null);

  const surfaceGeo = useMemo(() => new THREE.PlaneGeometry(1.72, 1.075, 40, 28), []);
  const wireGeo = useMemo(
    () => new THREE.WireframeGeometry(new THREE.PlaneGeometry(1.72, 1.075, 18, 12)),
    []
  );

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPhase: { value: phase },
      uAmp: { value: 0.07 },
      uMap: { value: texture },
    }),
    [phase, texture]
  );

  const wireUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPhase: { value: phase },
      uAmp: { value: 0.07 },
    }),
    [phase]
  );

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
  }, [texture]);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    const amp = active ? 0.095 : 0.07;

    if (surfaceMat.current) {
      surfaceMat.current.uniforms.uTime.value = t;
      surfaceMat.current.uniforms.uAmp.value = amp;
    }
    if (wireMat.current) {
      wireMat.current.uniforms.uTime.value = t;
      wireMat.current.uniforms.uAmp.value = amp;
    }
  });

  return (
    <group rotation={[-0.08, 0.12, 0]}>
      <mesh geometry={surfaceGeo}>
        <shaderMaterial
          ref={surfaceMat}
          uniforms={uniforms}
          vertexShader={waveVertex}
          fragmentShader={waveFragment}
          side={THREE.DoubleSide}
        />
      </mesh>
      <lineSegments geometry={wireGeo}>
        <shaderMaterial
          ref={wireMat}
          uniforms={wireUniforms}
          vertexShader={wireVertex}
          fragmentShader={wireFragment}
          transparent
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

type ShowcaseWavePanelProps = {
  image: string;
  phase: number;
};

export default function ShowcaseWavePanel({ image, phase }: ShowcaseWavePanelProps) {
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div
      className="showcase-wave-viewport"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        camera={{ position: [0, 0, 1.38], fov: 42, near: 0.1, far: 10 }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[2, 2, 3]} intensity={1.2} />
        <WaveSurface url={image} phase={phase} active={active} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
