"use client";
import * as THREE from "three";
import { useAnimations, useGLTF, useTexture } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/libs/gsap";
import { useProject } from "@/context/ProjectContext";
import { useViewport, type Viewport } from "@/hooks/useViewport";
import ErrorBoundary from "@/components/ErrorBoundary";

// Shared 3/4 facing orientation so the dog reads the same on every device.
const DOG_ROTATION: [number, number, number] = [0, Math.PI / 3.9, 0];

const dogConfig: Record<
  Viewport,
  {
    scale: number;
    fov: number;
    cameraZ: number;
    cameraX: number;
    position: [number, number, number];
    rotation: [number, number, number];
    autoCenter: boolean;
    scroll: {
      enabled: boolean;
      zPull: number;
      rotX: number;
      rotY: number;
      xShift: number;
    };
  }
> = {
  mobile: {
    scale: 0.66,
    fov: 68,
    cameraZ: 1.2,
    cameraX: 0,
    position: [0, -0.55, 0],
    rotation: DOG_ROTATION,
    autoCenter: true,
    scroll: {
      enabled: true,
      zPull: 0.05,
      rotX: Math.PI / 20,
      rotY: -Math.PI,
      xShift: 0,
    },
  },
  tablet: {
    scale: 0.82,
    fov: 64,
    cameraZ: 1.0,
    cameraX: 0,
    position: [0, -0.5, 0],
    rotation: DOG_ROTATION,
    autoCenter: true,
    scroll: {
      enabled: true,
      zPull: 0.06,
      rotX: Math.PI / 18,
      rotY: -Math.PI,
      xShift: 0,
    },
  },
  laptop: {
    scale: 1,
    fov: 60,
    cameraZ: 0.78,
    cameraX: 0,
    position: [0.34, -0.48, 0],
    rotation: DOG_ROTATION,
    autoCenter: false,
    scroll: {
      enabled: true,
      zPull: 0.08,
      rotX: Math.PI / 16,
      rotY: -Math.PI,
      xShift: -0.14,
    },
  },
  desktop: {
    scale: 1,
    fov: 70,
    cameraZ: 0.62,
    cameraX: 0,
    position: [0.32, -0.5, 0],
    rotation: DOG_ROTATION,
    autoCenter: false,
    scroll: {
      enabled: true,
      zPull: 0.1,
      rotX: Math.PI / 15,
      rotY: -Math.PI,
      xShift: -0.2,
    },
  },
};

export default function Dog() {
  const viewport = useViewport();
  const config = dogConfig[viewport];

  return (
    <ErrorBoundary fallback={null}>
      <Canvas
        id="canvas-elem"
        className="h-full w-full"
        style={{
          position: "absolute",
          inset: 0,
        }}
        dpr={[1, 2]}
        camera={{
          fov: config.fov,
          near: 0.01,
          far: 100,
          position: [config.cameraX, 0, config.cameraZ],
        }}
        gl={{
          antialias: true,
          // Keep the scene alive on lower-end / mobile GPUs instead of throwing.
          failIfMajorPerformanceCaveat: false,
          powerPreference: "default",
          toneMapping: THREE.NoToneMapping,
          toneMappingExposure: 1.0,
        }}
      >
        <Suspense fallback={null}>
          <DogMesh />
        </Suspense>
      </Canvas>
    </ErrorBoundary>
  );
}

// Warm the cache so the model + textures start downloading before paint.
useGLTF.preload("/models/dog.drc.glb");

const DogMesh = () => {
  const model = useGLTF("/models/dog.drc.glb");
  const { activeProject } = useProject();
  const viewport = useViewport();
  const config = dogConfig[viewport];
  const { camera } = useThree();

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = config.fov;
    }
    camera.position.set(config.cameraX, 0, config.cameraZ);
    camera.rotation.set(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, config.cameraX, config.cameraZ, config.fov]);

  useThree(({ gl }) => {
    gl.toneMapping = THREE.NoToneMapping;
    gl.toneMappingExposure = 1.0;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions["Take 001"]?.play();
  }, [actions]);

  const [normalMap] = useTexture(["/dog_normals.jpg"]).map(texture => {
    texture.flipY = false;
    texture.colorSpace = THREE.LinearSRGBColorSpace;
    texture.anisotropy = 16;
    return texture;
  });

  const [branchMap, branchNormalMap] = useTexture([
    "/branches_diffuse.jpeg",
    "/branches_normals.jpeg",
  ]).map((texture, index) => {
    texture.flipY = false;
    // Only the normal map (index 1) should use LinearSRGB
    texture.colorSpace = index === 1 ? THREE.LinearSRGBColorSpace : THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    return texture;
  });

  // Only load the matcaps we actually use (default + one per service hover)
  // instead of all 20 — cuts the hero's texture payload dramatically.
  const [mat2, mat8, mat9, mat10, mat12, mat13, mat19] = useTexture([
    "/matcap/mat-2.png",
    "/matcap/mat-8.png",
    "/matcap/mat-9.png",
    "/matcap/mat-10.png",
    "/matcap/mat-12.png",
    "/matcap/mat-13.png",
    "/matcap/mat-19.png",
  ]).map(texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 16;
    return texture;
  });

  const material = useRef({
    uMatcap1: { value: mat19 },
    uMatcap2: { value: mat2 },
    uProgress: { value: 1.0 },
  });

  const shaderUniforms = useRef<{ [uniform: string]: THREE.IUniform<any> } | null>(null);

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap,
    matcap: mat2,
    normalScale: new THREE.Vector2(2.5, 2.5), // Increased normal map intensity for more detail
    flatShading: false,
  });

  const branchMaterial = new THREE.MeshMatcapMaterial({
    normalMap: branchNormalMap,
    map: branchMap,
    normalScale: new THREE.Vector2(1.5, 1.5),
  });

  const onBeforeCompile: THREE.MeshMatcapMaterial["onBeforeCompile"] = shader => {
    shader.uniforms.uMatcapTexture1 = material.current.uMatcap1;
    shader.uniforms.uMatcapTexture2 = material.current.uMatcap2;
    shader.uniforms.uProgress = material.current.uProgress;

    shaderUniforms.current = shader.uniforms;

    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;

        void main() {
        `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "vec4 matcapColor = texture2D( matcap, uv );",
      `
          vec4 matcapColor1 = texture2D(uMatcapTexture1, uv);
          vec4 matcapColor2 = texture2D(uMatcapTexture2, uv);
          float transitionFactor = 0.2;
          
          float progress = smoothstep(uProgress - transitionFactor, uProgress, (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5);

          vec4 matcapColor = mix(matcapColor2, matcapColor1, progress);
        `
    );
  };

  dogMaterial.onBeforeCompile = onBeforeCompile;
  dogMaterial.needsUpdate = true;

  model.scene.traverse(child => {
    if (child instanceof THREE.Mesh) {
      if (child.name.includes("DOG")) {
        child.material = dogMaterial;
        child.material.needsUpdate = true;
        child.castShadow = true;
        child.receiveShadow = true;
      } else {
        child.material = branchMaterial;
        child.material.needsUpdate = true;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    }
  });

  const scrollRef = useRef<THREE.Group>(null);
  const pivotRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    if (!pivotRef.current) return;

    if (!config.autoCenter) {
      pivotRef.current.position.set(0, 0, 0);
      return;
    }

    model.scene.scale.setScalar(config.scale);
    model.scene.updateMatrixWorld(true);

    // Center on the dog body only — the branches stick out asymmetrically and
    // would otherwise pull the pivot sideways, making the dog look off-center.
    const dogBox = new THREE.Box3();
    let hasDog = false;
    model.scene.traverse(child => {
      if (child instanceof THREE.Mesh && child.name.includes("DOG")) {
        dogBox.expandByObject(child);
        hasDog = true;
      }
    });

    const box = hasDog ? dogBox : new THREE.Box3().setFromObject(model.scene);
    const center = box.getCenter(new THREE.Vector3());
    pivotRef.current.position.set(-center.x, -center.y, -center.z);
    model.scene.scale.setScalar(1);
  }, [model.scene, config.autoCenter, config.scale, viewport]);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.position.set(...config.position);
    scrollRef.current.rotation.set(...config.rotation);
  }, [config.position, config.rotation, viewport]);

  useGSAP(() => {
    const { scroll } = config;
    const target = scrollRef.current;
    if (!scroll.enabled || !target) return;

    const xShift =
      scroll.xShift >= 0 ? `+=${scroll.xShift}` : `-=${Math.abs(scroll.xShift)}`;
    const rotY =
      scroll.rotY >= 0 ? `+=${scroll.rotY}` : `-=${Math.abs(scroll.rotY)}`;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#home",
        endTrigger: "#portfolio",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    // Spin the dog in place as you scroll — keep it the same size and framing
    // on every device (no zoom, no large drift).
    tl.to(target.rotation, {
      x: `+=${scroll.rotX}`,
    })
      .to(
        target.rotation,
        {
          y: rotY,
        },
        "<"
      )
      .to(
        target.position,
        {
          x: xShift,
          z: `-=${scroll.zPull}`,
        },
        "<"
      );
  }, [config, viewport]);

  useEffect(() => {
    const changeMatcap = (newMatcap: THREE.Texture) => {
      material.current.uMatcap1.value = newMatcap;
      gsap.to(material.current.uProgress, {
        value: 0.0,
        duration: 0.3,
        onComplete: () => {
          material.current.uMatcap2.value = material.current.uMatcap1.value;
          material.current.uProgress.value = 1.0;
        },
      });
    };

    const matcapByProject: Record<string, THREE.Texture> = {
      tomorrowland: mat19,
      "navy-pier": mat8,
      "msi-chicago": mat9,
      phone: mat12,
      kikk: mat10,
      kennedy: mat8,
      opera: mat13,
    };

    const nextMatcap = activeProject ? matcapByProject[activeProject] ?? mat2 : mat2;
    changeMatcap(nextMatcap);
  }, [activeProject, mat2, mat8, mat9, mat10, mat12, mat13, mat19]);

  return (
    <>
      <group ref={scrollRef}>
        <group ref={pivotRef}>
          <primitive object={model.scene} scale={config.scale} />
        </group>
      </group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[0, 5, 5]} color={0xffffff} intensity={8} castShadow />
      <directionalLight position={[-3, 2, -3]} color={0xffffff} intensity={2} />
    </>
  );
};
