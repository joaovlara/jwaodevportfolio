"use client";

import { CtaSection } from "@/data/data.texts";
import SequentialFadeUp from "@/components/Animation/SequentialFadeUp";

export default function CalltoAction() {
  const { title, description, contact, social, button } = CtaSection;

  return (
    <section id="contact" className="page-section">
      <div className="site-container">
        <SequentialFadeUp className="brand-panel overflow-hidden" staggerDelay={0.15} duration={0.55}>
          <div className="flex items-center justify-between gap-6">
            <p className="eyebrow !text-brand-navy before:!bg-brand-navy">Bora criar?</p>
            <span aria-hidden="true" className="code-mark text-4xl !text-brand-navy sm:text-6xl">&lt;/&gt;</span>
          </div>

          <h2 className="display-type mt-10 max-w-4xl text-4xl text-brand-navy sm:text-6xl lg:text-7xl">{title}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-navy sm:text-xl">{description}</p>

          <div className="mt-12 grid gap-8 border-t-2 border-brand-navy/25 pt-8 md:grid-cols-3 md:gap-10">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.13em]">{contact.title}</h3>
              <a href={`mailto:${contact.email}`} className="mt-4 block break-all font-bold hover:text-brand-orange">{contact.email}</a>
              <a href={`tel:${contact.phone}`} className="mt-1 block font-bold hover:text-brand-orange">{contact.phone}</a>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.13em]">{social.title}</h3>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {social.socialLinks.map((socialLink) => (
                  <a key={socialLink.name} href={socialLink.url} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-brand-orange">
                    {socialLink.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-end md:justify-end">
              <a href={button.link} target="_blank" rel="noopener noreferrer" className="brand-button w-full md:w-auto">
                {button.text}
              </a>
            </div>
          </div>
        </SequentialFadeUp>
      </div>
    </section>
  );
}
