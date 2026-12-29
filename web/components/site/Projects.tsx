import { Reveal } from '@/components/motion/Reveal';
import { TiltCard } from '@/components/motion/TiltCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';
import { ArrowUpRightIcon } from '@/components/ui/icons';
import { ZoomableImage } from '@/components/blog/ZoomableImage';
import { cld } from '@/lib/format';
import type { Project } from '@/lib/api';
import type { ProjectsHeader } from '@/lib/content';

/** Project card: cover → index → title → description → tech → links (design §7.4). */
export function Projects({
  header,
  projects,
  index = '02',
}: {
  header: ProjectsHeader;
  projects: Project[];
  index?: string;
}) {
  // Always promote WolePass to the featured spotlight slot when present.
  const orderedProjects = [...projects].sort((a, b) => {
    const aIsWole = /wolepass/i.test(a.title);
    const bIsWole = /wolepass/i.test(b.title);
    if (aIsWole === bIsWole) return 0;
    return aIsWole ? -1 : 1;
  });

  return (
    <section id="projects" data-cursor="projects" aria-label="Projects" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24 sm:px-8 lg:py-32">
      <Reveal>
        <SectionHeader index={index} label={header.subtitle} title={header.sectionTitle} subtitle={header.sectionSubtitle} />
      </Reveal>
      {orderedProjects.length === 0 ? (
        <p className="mt-8 text-muted">Projects are being updated — check back soon.</p>
      ) : (
        <div className="mt-16 space-y-16 lg:space-y-20">
          {/* ── 01 · SPOTLIGHT PROJECT (WolePass) ── */}
          {(() => {
            const p = orderedProjects[0];
            const cover = cld(p.imageUrl, 1400);
            return (
              <Reveal>
                <TiltCard maxTilt={5} className="rounded-[var(--radius-glass,1.25rem)]">
                  <article className="glass glass-hover group overflow-hidden rounded-[var(--radius-glass,1.25rem)] lg:grid lg:grid-cols-[1.2fr_1fr]">
                    {cover ? (
                      <div className="relative aspect-[16/9] overflow-hidden bg-fg/5 lg:aspect-auto lg:min-h-[260px]">
                        <ZoomableImage
                          src={cover}
                          alt={p.imageAlt || `${p.title} preview`}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-md">
                          Spotlight · 01
                        </span>
                      </div>
                    ) : null}
                    <div className="flex flex-col justify-center p-6 sm:p-8">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                        Featured Case Study
                      </p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                        {p.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                        {p.description}
                      </p>
                      {p.tech.length > 0 ? (
                        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
                          {p.tech.map((t) => (
                            <li key={t}><Tag>{t}</Tag></li>
                          ))}
                        </ul>
                      ) : null}
                      <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-xs font-semibold sm:text-sm">
                        {p.liveUrl ? (
                          <a
                            href={p.liveUrl}
                            data-analytics="project"
                            data-project-id={p.id}
                            data-project-title={p.title}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-5 text-accent-fg shadow-md shadow-accent/20 transition hover:brightness-[1.08]"
                          >
                            Live site <ArrowUpRightIcon size={15} />
                          </a>
                        ) : null}
                        {p.repoUrl ? (
                          <a
                            href={p.repoUrl}
                            data-analytics="project"
                            data-project-id={p.id}
                            data-project-title={p.title}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-5 text-fg transition hover:border-accent/40 hover:bg-fg/5"
                          >
                            View code <ArrowUpRightIcon size={15} />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })()}

          {/* ── REMAINING PROJECTS ── */}
          {orderedProjects.length > 1 ? (
            <div>
              <div className="mb-8 flex items-center gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  More Selected Work
                </span>
                <span aria-hidden className="h-px flex-1 bg-line" />
              </div>

              <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {orderedProjects.slice(1).map((p, i) => {
                  const cover = cld(p.imageUrl, 1000);
                  const num = String(i + 2).padStart(2, '0');
                  return (
                    <li key={p.id}>
                      <Reveal delay={Math.min(i * 0.06, 0.24)} className="h-full">
                        <TiltCard maxTilt={6} className="rounded-[var(--radius-glass,1rem)]">
                          <article className="glass glass-hover group flex h-full flex-col overflow-hidden rounded-[var(--radius-glass,1rem)]">
                            {cover ? (
                              <div className="relative aspect-[16/9] overflow-hidden bg-fg/5">
                                <ZoomableImage
                                  src={cover}
                                  alt={p.imageAlt || `${p.title} preview`}
                                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                />
                              </div>
                            ) : null}
                            <div className="flex flex-1 flex-col p-5">
                              <p aria-hidden className="font-mono text-[11px] font-medium text-accent">
                                {num}
                              </p>
                              <h3 className="mt-1.5 text-lg font-bold tracking-tight text-fg">
                                {p.title}
                              </h3>
                              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm">
                                {p.description}
                              </p>
                              {p.tech.length > 0 ? (
                                <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
                                  {p.tech.slice(0, 4).map((t) => (
                                    <li key={t}><Tag>{t}</Tag></li>
                                  ))}
                                </ul>
                              ) : null}
                              <div className="mt-auto flex flex-wrap gap-4 border-t border-line pt-4 mt-5 text-xs font-semibold sm:text-sm">
                                {p.liveUrl ? (
                                  <a
                                    href={p.liveUrl}
                                    data-analytics="project"
                                    data-project-id={p.id}
                                    data-project-title={p.title}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                                  >
                                    Live site <ArrowUpRightIcon size={16} />
                                  </a>
                                ) : null}
                                {p.repoUrl ? (
                                  <a
                                    href={p.repoUrl}
                                    data-analytics="project"
                                    data-project-id={p.id}
                                    data-project-title={p.title}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-fg/80 hover:text-accent hover:underline"
                                  >
                                    Code <ArrowUpRightIcon size={16} />
                                  </a>
                                ) : null}
                              </div>
                            </div>
                          </article>
                        </TiltCard>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}

