"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Cylinder, Text3D } from "@react-three/drei";
import type { Mesh } from "three";

/** 铜钱 3D 模型 */
function CoinModel({
  flipping,
  result,
  delay,
}: {
  flipping: boolean;
  result: boolean | null;
  delay: number;
}) {
  const ref = useRef<Mesh>(null);
  const [landed, setLanded] = useState(false);

  useFrame((_, delta) => {
    if (!ref.current) return;
    if (flipping) {
      ref.current.rotation.x += delta * 15;
      ref.current.rotation.y += delta * 8;
      ref.current.position.y = Math.abs(Math.sin(Date.now() * 0.005 + delay)) * 2;
    } else if (!landed && result !== null) {
      // 落地：正面=0旋转，反面=PI旋转
      ref.current.rotation.x = result ? 0 : Math.PI;
      ref.current.rotation.y = 0;
      ref.current.position.y = 0;
      setLanded(true);
    }
  });

  return (
    <mesh ref={ref} position={[0, 1, 0]}>
      <Cylinder args={[1, 1, 0.2, 64]}>
        <meshStandardMaterial
          color={result === null ? "#D4AF37" : result ? "#D4AF37" : "#8B6914"}
          metalness={0.8}
          roughness={0.2}
        />
      </Cylinder>
      {/* 方孔 */}
      <mesh position={[0, 0, 0.11]}>
        <boxGeometry args={[0.4, 0.4, 0.02]} />
        <meshStandardMaterial color="#1A1A1A" />
      </mesh>
    </mesh>
  );
}

interface Coin3DProps {
  flipping: boolean;
  results: (boolean | null)[];
}

/** 三枚铜钱 3D 场景 */
export function Coin3D({ flipping, results }: Coin3DProps) {
  return (
    <div className="w-full h-64 md:h-80">
      <Canvas camera={{ position: [0, 2, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, 0, 5]} intensity={0.3} />
        <group position={[-2, 0, 0]}>
          <CoinModel flipping={flipping} result={results[0]} delay={0} />
        </group>
        <group position={[0, 0, 0]}>
          <CoinModel flipping={flipping} result={results[1]} delay={0.3} />
        </group>
        <group position={[2, 0, 0]}>
          <CoinModel flipping={flipping} result={results[2]} delay={0.6} />
        </group>
      </Canvas>
    </div>
  );
}
