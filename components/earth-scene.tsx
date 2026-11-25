"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import {
  AdditiveBlending,
  BackSide,
  SRGBColorSpace,
  type Group,
  type Mesh,
} from "three";

function Globe() {
  const earthRef = useRef<Group>(null);
  const cloudsRef = useRef<Mesh>(null);
  const [surfaceMap, reliefMap, cloudMap] = useTexture([
    "/textures/earth_atmos_2048.jpg",
    "/textures/earth_normal_2048.jpg",
    "/textures/earth_clouds_1024.png",
  ]);
  const colorMaps = useMemo(() => {
    const surfaceColorMap = surfaceMap.clone();
    const cloudColorMap = cloudMap.clone();
    surfaceColorMap.colorSpace = SRGBColorSpace;
    cloudColorMap.colorSpace = SRGBColorSpace;
    return { surfaceColorMap, cloudColorMap };
  }, [surfaceMap, cloudMap]);

  useFrame((state, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.035;
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.047;
    }
  });

  return (
    <>
      <group ref={earthRef} rotation={[0.08, 1.35, -0.04]}>
        <mesh>
          <sphereGeometry args={[1.58, 96, 96]} />
          <meshPhongMaterial
            map={colorMaps.surfaceColorMap}
            normalMap={reliefMap}
            normalScale={[0.32, 0.32]}
            specular="#36586d"
            shininess={18}
            emissive="#071626"
            emissiveIntensity={0.22}
          />
        </mesh>

        <mesh ref={cloudsRef} scale={1.008} renderOrder={1}>
          <sphereGeometry args={[1.58, 80, 80]} />
          <meshBasicMaterial
            map={colorMaps.cloudColorMap}
            transparent
            opacity={0.78}
            depthWrite={false}
          />
        </mesh>

        <mesh scale={1.045} renderOrder={2}>
          <sphereGeometry args={[1.58, 64, 64]} />
          <meshBasicMaterial
            color="#51baff"
            transparent
            opacity={0.09}
            side={BackSide}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <mesh scale={1.105} renderOrder={3}>
          <sphereGeometry args={[1.58, 48, 48]} />
          <meshBasicMaterial
            color="#168bff"
            transparent
            opacity={0.035}
            side={BackSide}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      <mesh rotation={[0.42, 0.1, -0.48]}>
        <torusGeometry args={[2.04, 0.004, 8, 180]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={0.22} />
      </mesh>
    </>
  );
}

export function EarthScene() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(13,148,136,0.25),transparent_32%),radial-gradient(circle_at_70%_35%,rgba(14,165,233,0.22),transparent_20%),#060d1d] shadow-[0_20px_80px_rgba(14,165,233,0.12)]">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.72} />
        <directionalLight position={[-3, 2.5, 4]} intensity={2.15} color="#d7f1ff" />
        <pointLight position={[3, -2, 2]} intensity={0.42} color="#38bdf8" />
        <Stars radius={30} depth={24} count={1500} factor={2.2} saturation={0.1} fade speed={0.25} />
        <Globe />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.06}
          minPolarAngle={Math.PI * 0.26}
          maxPolarAngle={Math.PI * 0.74}
        />
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050816] via-[#050816]/60 to-transparent" />
    </div>
  );
}
