"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type VantaEffect = { destroy: () => void };

export function VantaNet() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let effect: VantaEffect | undefined;
    let cancelled = false;

    const node = ref.current;
    if (!node) return;

    // Vanta reads THREE from the global scope.
    (window as unknown as { THREE: typeof THREE }).THREE = THREE;

    import("vanta/dist/vanta.net.min")
      .then((mod) => {
        if (cancelled) return;
        const NET = (mod.default ?? mod) as unknown as (
          opts: Record<string, unknown>
        ) => VantaEffect;
        effect = NET({
          el: node,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0x6e1f2f,
          backgroundColor: 0xf8f5f0,
          points: 12,
          maxDistance: 26,
          spacing: 18,
          showDots: true,
        });
      })
      .catch((error) => console.error("Vanta NET failed to load", error));

    return () => {
      cancelled = true;
      effect?.destroy();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
