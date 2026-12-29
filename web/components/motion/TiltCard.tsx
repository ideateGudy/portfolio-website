'use client';

import { useRef, type ReactNode } from 'react';
import { m, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

type Props = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
};

/**
 * Spring-damped interactive 3D tilt card with cursor-tracking specular glare.
 * GPU-accelerated (transform only), zero extra dependencies.
 */
export function TiltCard({ children, className = '', maxTilt = 9, glare = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const spring = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rotateXRaw, spring);
  const rotateY = useSpring(rotateYRaw, spring);
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 200, damping: 30 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.18), rgba(16,185,129,0.08) 35%, transparent 70%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <m.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {glare ? (
          <m.div
            aria-hidden
            style={{ background: glareBg, opacity: smoothGlareOpacity }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] mix-blend-overlay transition-opacity"
          />
        ) : null}
      </m.div>
    </div>
  );
}
