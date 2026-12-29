"use client";

import { Reveal } from '@/components/motion/Reveal';
import { SocialLinks } from '@/components/site/SocialLinks';
import { CopyIcon, MailIcon } from '@/components/ui/icons';
import { useUIStore } from '@/store/ui';
import type { ContactContent, SocialsContent } from '@/lib/content';

type Props = { contact: ContactContent; socials: SocialsContent; resumeUrl: string; index?: string };

/** Contact block: mailto + copy-email toast, socials, resume (PRD §5.1). */
export function Contact({ contact, socials, resumeUrl, index = '07' }: Props) {
  const toast = useUIStore((s) => s.toast);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      toast('Email copied to clipboard');
    } catch {
      toast('Could not copy email', 'error');
    }
  };

  return (
    <section id="contact" data-cursor="contact" aria-label="Contact" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-24 sm:px-8 lg:py-32">
      <Reveal>
        <div className="glass relative overflow-hidden p-7 sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/15 blur-[90px]" />
          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {index} — {contact.subtitle || 'Reach out'}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-fg text-balance sm:text-4xl">
                {contact.blockHeading || contact.heading}
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                {contact.blockText || contact.sectionSubtitle}
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                {contact.availability}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => useUIStore.getState().openContactModal()}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 font-medium text-accent-fg transition hover:brightness-[1.08] cursor-pointer"
              >
                <MailIcon size={18} />
                Send a Message
              </button>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 text-xs sm:text-sm font-medium text-fg transition-colors hover:bg-fg/5"
                >
                  {contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line px-4 text-xs sm:text-sm font-medium text-fg transition-colors hover:bg-fg/5"
                >
                  <CopyIcon size={16} />
                  Copy
                </button>
                {resumeUrl ? (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-line px-5 text-sm font-medium text-fg transition-colors hover:bg-fg/5"
                  >
                    View Resume
                  </a>
                ) : null}
              </div>
              <div className="mt-1 flex justify-center lg:justify-start">
                <SocialLinks socials={socials} />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
