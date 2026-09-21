"use client";

import Image from "next/image";
import { useState } from "react";
import { workSection } from "@/data/data.texts";
import SequentialFadeUp from "@/components/Animation/SequentialFadeUp";

export default function Works() {
  const { title, subtitle, buttonText, projects } = workSection;
  const [activeCardId, setActiveCardId] = useState<number | null>(null);

  return (
    <section id="portfolio" className="page-section overflow-hidden">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Projetos selecionados</p>
            <h2 className="section-title">{title}</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-brand-muted lg:col-span-4 lg:pb-2 sm:text-lg">{subtitle}</p>
        </div>

        <SequentialFadeUp className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2" staggerDelay={0.14}>
          {projects.map((project, index) => {
            const isActive = activeCardId === project.id;
            return (
              <article key={project.id} className="group relative overflow-hidden rounded-[2rem] border-2 border-brand-cream/20 bg-brand-navy" onClick={() => setActiveCardId(isActive ? null : project.id)}>
                <div className="relative aspect-[16/11]">
                  <Image src={project.image} alt={project.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-brand-navy/25 transition group-hover:bg-brand-navy/65" />
                </div>

                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
                  <span className="rounded-full bg-brand-gold px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-brand-navy">0{index + 1}</span>
                  <span className="code-mark text-3xl text-brand-cream">&lt;/&gt;</span>
                </div>

                <div className={`absolute inset-x-0 bottom-0 p-5 text-brand-cream transition duration-300 sm:p-6 ${isActive ? "bg-brand-navy/95" : "bg-linear-to-t from-brand-navy via-brand-navy/60 to-transparent md:translate-y-7 md:group-hover:translate-y-0"}`}>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-teal">{project.category}</p>
                  <h3 className="display-type text-3xl">{project.title}</h3>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className={`brand-button brand-button--light mt-5 ${isActive ? "" : "md:opacity-0 md:group-hover:opacity-100"}`}>
                    {buttonText}
                  </a>
                </div>
              </article>
            );
          })}
        </SequentialFadeUp>
      </div>
    </section>
  );
}
