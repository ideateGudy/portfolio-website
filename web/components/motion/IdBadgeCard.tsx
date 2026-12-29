'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { m, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { SocialLinks } from '@/components/site/SocialLinks';
import { renderFormattedInline } from '@/lib/textFormatter';
import type { ProfileContent, SocialsContent } from '@/lib/content';

type Props = {
  profile: ProfileContent;
  avatar?: string;
  currentFocus: string;
  socials: SocialsContent;
};

/**
 * Native interactive 3D hanging ID badge (inspired by Aiguillette / 3D Badge Mockup).
 * Features: lanyard strap + metal clip, pointer drag/swing spring physics,
 * cursor-tracking 3D tilt + holographic glare, and click-to-flip back face.
 * Uses `m` components for <LazyMotion strict> compatibility.
 */
export function IdBadgeCard({ profile, avatar, currentFocus, socials }: Props) {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Drag/swing physics (native pointer capture — works with LazyMotion domAnimation)
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 14, mass: 0.9 };
  const x = useSpring(dragX, springConfig);
  const y = useSpring(dragY, springConfig);
  const swingRotate = useTransform(x, [-160, 160], [20, -20]);

  // 3D pointer tilt & specular glare
  const rotXRaw = useMotionValue(0);
  const rotYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const glareOp = useMotionValue(0);

  const tiltSpring = { stiffness: 220, damping: 22, mass: 0.5 };
  const rotateX = useSpring(rotXRaw, tiltSpring);
  const rotateY = useSpring(rotYRaw, tiltSpring);
  const glareOpacity = useSpring(glareOp, { stiffness: 200, damping: 30 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), rgba(16,185,129,0.14) 32%, transparent 68%)`;

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRef.current) {
      const dx = Math.max(-180, Math.min(180, e.clientX - dragStartRef.current.x));
      const dy = Math.max(-120, Math.min(180, e.clientY - dragStartRef.current.y));
      dragX.set(dx);
      dragY.set(dy);
      return;
    }
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotXRaw.set((0.5 - py) * 18);
    rotYRaw.set((px - 0.5) * 18);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOp.set(1);
  };

  const handleDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
    dragX.set(0);
    dragY.set(0);
  };

  const handlePointerLeave = () => {
    rotXRaw.set(0);
    rotYRaw.set(0);
    glareOp.set(0);
  };

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="relative mx-auto flex w-full max-w-[330px] flex-col items-center pt-2 select-none">
      {/* Anchor ring + lanyard strap */}
      <div aria-hidden className="relative z-10 flex flex-col items-center">
        <div className="h-3 w-3 rounded-full border-2 border-accent/60 bg-bg shadow-sm" />
        <m.div
          style={{ rotate: swingRotate, transformOrigin: 'top center' }}
          className="flex flex-col items-center"
        >
          {/* Woven strap */}
          <div className="h-14 w-3.5 rounded-sm bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-800 border-x border-white/10 shadow-md relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 bottom-0 opacity-25 [background-image:repeating-linear-gradient(45deg,rgba(16,185,129,0.5)_0px,rgba(16,185,129,0.5)_2px,transparent_2px,transparent_6px)]" />
          </div>
          {/* Metallic swivel clip */}
          <div className="h-3.5 w-6 -mt-0.5 rounded-sm border border-white/25 bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 shadow-sm" />
          <div className="h-3 w-2.5 rounded-b-sm border border-white/20 bg-gradient-to-b from-zinc-400 to-zinc-700" />
        </m.div>
      </div>

      {/* Draggable / swinging badge wrapper */}
      <m.div
        onPointerDown={handleDragStart}
        onPointerMove={handlePointerMove}
        onPointerUp={handleDragEnd}
        onPointerCancel={handleDragEnd}
        style={{
          x,
          y,
          rotate: swingRotate,
          perspective: '1200px',
          transformOrigin: 'top center',
        }}
        className="-mt-1.5 w-full cursor-grab active:cursor-grabbing touch-none"
      >
        <m.div
          ref={cardRef}
          onPointerLeave={handlePointerLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full will-change-transform"
        >
          {/* Flip container */}
          <m.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full"
          >
            {/* FRONT FACE */}
            <aside
              aria-label="Profile ID badge"
              style={{ backfaceVisibility: 'hidden' }}
              className="glass relative overflow-hidden rounded-3xl border border-white/15 bg-bg/85 p-6 pt-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55),0_0_40px_-12px_rgba(16,185,129,0.25)] backdrop-blur-xl"
            >
              {/* Punched lanyard slot */}
              <div
                aria-hidden
                className="mx-auto mb-4 h-2.5 w-14 rounded-full border border-white/15 bg-black/50 shadow-inner"
              />

              {/* Ambient glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-accent/20 blur-3xl"
              />

              {/* Top metadata bar */}
              <div className="relative flex items-center justify-between border-b border-line/70 pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  ID · 001
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified
                </span>
              </div>

              {/* Avatar + identity */}
              <div className="relative mt-5 flex flex-col items-center text-center">
                {avatar ? (
                  <Image
                    src={avatar}
                    alt={`${profile.name} profile photo`}
                    width={112}
                    height={112}
                    priority
                    draggable={false}
                    className="h-28 w-28 rounded-2xl object-cover ring-2 ring-accent/40 ring-offset-2 ring-offset-bg shadow-lg"
                  />
                ) : (
                  <span
                    aria-hidden
                    className="grid h-28 w-28 place-items-center rounded-2xl bg-accent font-mono text-3xl font-bold text-accent-fg ring-2 ring-accent/40 ring-offset-2 ring-offset-bg shadow-lg"
                  >
                    {initials}
                  </span>
                )}
                <p className="mt-4 text-xl font-bold tracking-tight text-fg">{profile.name}</p>
                <p className="mt-0.5 text-sm font-medium text-accent">{profile.role}</p>

                {profile.bio ? (
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {renderFormattedInline(profile.bio)}
                  </p>
                ) : null}
              </div>

              {/* Focus box */}
              <div className="relative mt-5 rounded-xl border border-line/80 bg-fg/[0.03] px-3.5 py-2.5 text-left">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Current Focus
                </span>
                <p className="mt-0.5 text-xs font-medium text-fg/90">
                  {renderFormattedInline(currentFocus)}
                </p>
              </div>

              {/* Bottom socials + flip */}
              <div className="relative mt-5 flex items-center justify-between border-t border-line/70 pt-4">
                <SocialLinks socials={socials} />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFlipped(true);
                  }}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted transition hover:border-accent/50 hover:text-accent cursor-pointer"
                >
                  Flip ↻
                </button>
              </div>

              {/* Cursor specular glare */}
              <m.div
                aria-hidden
                style={{ background: glareBg, opacity: glareOpacity }}
                className="pointer-events-none absolute inset-0 z-20 rounded-3xl mix-blend-overlay"
              />
            </aside>

            {/* BACK FACE */}
            <aside
              aria-label="Profile ID badge back"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="glass absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-bg/90 p-6 pt-5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55),0_0_40px_-12px_rgba(16,185,129,0.2)] backdrop-blur-xl"
            >
              <div
                aria-hidden
                className="mx-auto mb-2 h-2.5 w-14 rounded-full border border-white/15 bg-black/50 shadow-inner"
              />

              <div className="my-auto space-y-4 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  Access · Portfolio
                </p>
                <p className="text-lg font-bold text-fg">{profile.name}</p>
                <p className="text-xs leading-relaxed text-muted">
                  Building production-grade backends, cloud infrastructure, and modern web applications with Next.js, NestJS & TypeScript.
                </p>

                {/* Minimal decorative barcode */}
                <div
                  aria-hidden
                  className="mx-auto flex h-10 w-44 items-end justify-center gap-[3px] pt-2 opacity-60"
                >
                  {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2].map((w, idx) => (
                    <span
                      key={idx}
                      style={{ width: `${w}px` }}
                      className="h-full rounded-[1px] bg-fg"
                    />
                  ))}
                </div>
                <p className="font-mono text-[10px] tracking-[0.28em] text-muted">
                  IDEATEGUDY · 2026
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-line/70 pt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Drag to swing
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFlipped(false);
                  }}
                  className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted transition hover:border-accent/50 hover:text-accent cursor-pointer"
                >
                  Front ↻
                </button>
              </div>
            </aside>
          </m.div>
        </m.div>
      </m.div>
    </div>
  );
}
