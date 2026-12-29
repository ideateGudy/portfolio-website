'use client';

import { m, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';

/**
 * Interactive 3D-layered orbital rings backdrop behind the Hero centerpiece.
 * Reacts smoothly to pointer movement with spring parallax.
 */
export function HeroOrb() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 20 });
  const sy = useSpring(my, { stiffness: 70, damping: 20 });

  const x1 = useTransform(sx, [-1, 1], [-18, 18]);
  const y1 = useTransform(sy, [-1, 1], [-18, 18]);
  const x2 = useTransform(sx, [-1, 1], [24, -24]);
  const y2 = useTransform(sy, [-1, 1], [14, -14]);
  const rotY = useTransform(sx, [-1, 1], [-12, 12]);
  const rotX = useTransform(sy, [-1, 1], [12, -12]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mx, my]);

  return (
    <div
      aria-hidden
      style={{ perspective: '900px' }}
      className="pointer-events-none absolute -right-24 top-1/2 -z-10 hidden h-[460px] w-[460px] -translate-y-1/2 items-center justify-center lg:flex"
    >
      <m.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        <m.div
          style={{ x: x1, y: y1 }}
          className="absolute inset-8 rounded-full border border-accent/25 shadow-[0_0_80px_rgba(16,185,129,0.12)]"
        />
        <m.div
          style={{ x: x2, y: y2, transform: 'rotateX(65deg) rotateZ(20deg)' }}
          className="absolute inset-2 rounded-full border border-accent/40 border-dashed"
        />
        <m.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-16 rounded-full border border-fg/10"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_16px_rgba(16,185,129,0.9)]" />
        </m.div>
        <div className="absolute inset-24 rounded-full bg-accent/15 blur-3xl" />
      </m.div>
    </div>
  );
}
