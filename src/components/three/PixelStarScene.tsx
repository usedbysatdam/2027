"use client";

import { Instance, Instances } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * A small React Three Fiber accent: the same pixel sparkle used across the
 * site, built from 33 physical cubes. One draw call (instanced), capped DPR,
 * pauses when off-screen and holds still for prefers-reduced-motion.
 */
const PATTERN = [
  "....X....",
  "....X....",
  "...XXX...",
  ".XXXXXXX.",
  "XXXXXXXXX",
  ".XXXXXXX.",
  "...XXX...",
  "....X....",
  "....X....",
];

const CELL = 0.34;
const GAP = 0.07;
const BONE = "#f2eee6";
const BLUSH = "#f29bb0";

type Cube = { x: number; y: number; z: number; color: string; scale: number };

const CUBES: Cube[] = [];
PATTERN.forEach((row, r) => {
  row.split("").forEach((cell, c) => {
    if (cell !== "X") return;
    const x = (c - 4) * (CELL + GAP);
    const y = (4 - r) * (CELL + GAP);
    const inCore = Math.abs(c - 4) <= 1 && Math.abs(r - 4) <= 1;
    const isCenter = r === 4 && c === 4;
    CUBES.push({
      x,
      y,
      z: ((r * 3 + c * 5) % 3) * 0.035,
      color: inCore ? BLUSH : isCenter ? BLUSH : BONE,
      scale: inCore ? 0.96 : 1,
    });
  });
});

function StarCluster({ reduce }: { reduce: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const node = group.current;
    if (!node) return;
    const t = state.clock.elapsedTime;
    const px = state.pointer.x;
    const py = state.pointer.y;

    if (reduce) {
      node.rotation.set(-0.2, -0.36, 0);
      return;
    }

    node.rotation.y = THREE.MathUtils.lerp(
      node.rotation.y,
      Math.sin(t * 0.34) * 0.52 + px * 0.42,
      0.045
    );
    node.rotation.x = THREE.MathUtils.lerp(
      node.rotation.x,
      -0.16 + Math.sin(t * 0.23) * 0.1 - py * 0.22,
      0.045
    );
    node.position.y = Math.sin(t * 0.8) * 0.06;
  });

  return (
    <group ref={group} scale={0.94}>
      <Instances limit={CUBES.length}>
        <boxGeometry args={[CELL, CELL, CELL]} />
        <meshStandardMaterial roughness={0.34} metalness={0.2} />
        {CUBES.map((cube, i) => (
          <Instance
            key={i}
            position={[cube.x, cube.y, cube.z]}
            color={cube.color}
            scale={cube.scale}
          />
        ))}
      </Instances>
    </group>
  );
}

export default function PixelStarScene() {
  const reduce = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(entry.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.6], fov: 34 }}
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3.5, 4, 5]} intensity={2.3} color="#fff6ec" />
        <directionalLight position={[-4, -2, 2]} intensity={1.2} color="#f29bb0" />
        <StarCluster reduce={reduce} />
      </Canvas>
    </div>
  );
}
