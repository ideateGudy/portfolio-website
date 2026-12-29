import { Reveal } from '@/components/motion/Reveal';
import { IdBadgeCard } from '@/components/motion/IdBadgeCard';
import { HeroOrb } from '@/components/motion/HeroOrb';
import { ScrollParallax } from '@/components/motion/ScrollParallax';
import { Tag } from '@/components/ui/Tag';
import { ArrowUpRightIcon } from '@/components/ui/icons';
import { cld } from '@/lib/format';
import type { HeroContent, ProfileContent, SocialsContent } from '@/lib/content';

type Props = { hero: HeroContent; profile: ProfileContent; socials: SocialsContent; resumeUrl: string };

/** Editorial cinematic hero with ambient glow, live status pill, display type, and studio profile card. */
export function Hero({ hero, profile, socials, resumeUrl }: Props) {
  const avatar = cld(profile.avatarUrl, 256);
  const showResume = resumeUrl || hero.secondaryCta.href;
  return (
    <section
      id="hero"
      data-cursor="hero"
      aria-label="Introduction"
      className="relative overflow-hidden mx-auto max-w-6xl px-6 pt-24 pb-24 sm:px-8 lg:pt-32 lg:pb-32"
    >
      {/* Subtle architectural ambient glow */}
      <HeroOrb />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-bg/60 px-3.5 py-1.5 backdrop-blur-md">
              <span aria-hidden className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-xs text-fg/90">{hero.availability}</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-6 font-mono text-sm tracking-wide text-accent">{hero.greeting}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-3 text-4xl font-bold tracking-[-0.035em] leading-[1.04] text-fg text-balance sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-4 text-lg font-medium text-fg/80 sm:text-xl">{hero.tagline}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{hero.intro}</p>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href || '#projects'}
                data-analytics="projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-lg shadow-accent/20 transition hover:brightness-[1.08]"
              >
                {hero.primaryCta.label || 'Show my work'}
                <ArrowUpRightIcon size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              {showResume ? (
                <a
                  href={resumeUrl || hero.secondaryCta.href}
                  data-analytics="resume"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center rounded-full border border-line bg-bg/50 px-6 text-sm font-medium text-fg backdrop-blur-sm transition-colors hover:border-accent/40 hover:bg-fg/5"
                >
                  {hero.secondaryCta.label || 'View Resume'}
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <ul aria-label="Core technologies" className="mt-8 flex flex-wrap gap-2">
              {hero.techChips.map((chip) => (
                <li key={chip}>
                  <Tag>{chip}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <ScrollParallax offset={22}>
            <IdBadgeCard
              profile={profile}
              avatar={avatar}
              currentFocus={hero.currentFocus}
              socials={socials}
            />
          </ScrollParallax>
        </Reveal>
      </div>
    </section>
  );
}
