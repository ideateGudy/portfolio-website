'use client';

import { useRef, type ReactNode } from 'react';
import { m, useScroll, useTransform } from 'motion/react';

type Props = {
  children: ReactNode;
  offset?: number;
  className?: string;
};

/** Subtle scroll-linked vertical parallax using m.div (LazyMotion strict compatible). */
export function ScrollParallax({ children, offset = 28, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <m.div style={{ y }} className="will-change-transform">
        {children}
      </m.div>
    </div>
  );
}
