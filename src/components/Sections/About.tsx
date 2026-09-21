import Image from "next/image";
import { aboutSection } from "@/data/data.texts";
import AboutImageAnimation from "../Animation/AboutImageAnimation";
import AboutContentAnimation from "../Animation/AboutContentAnimation";
import AboutIconsAnimation from "../Animation/AboutIconsAnimation";

export default function About() {
  return (
    <section id="about" className="page-section overflow-hidden">
      <div className="site-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <AboutImageAnimation className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-2 border-brand-orange shadow-[8px_8px_0_0_var(--color-brand-gold)]">
            <Image src={aboutSection.image.src} alt={aboutSection.image.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            <div className="absolute inset-0 bg-brand-navy/20" />
            <span aria-hidden="true" className="code-mark absolute right-6 top-5 text-5xl text-brand-cream">&lt;/&gt;</span>
          </div>

          <div className="absolute -bottom-5 -right-3 flex max-w-[85%] flex-wrap gap-2 rounded-2xl border-2 border-brand-navy bg-brand-teal p-3 text-brand-navy shadow-[4px_4px_0_0_var(--color-brand-orange)] sm:-right-5 sm:p-4">
            {aboutSection.techIcons.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <AboutIconsAnimation key={tech.name} index={index}>
                  <Icon title={tech.name} className="size-6 sm:size-7" />
                </AboutIconsAnimation>
              );
            })}
          </div>
        </AboutImageAnimation>

        <AboutContentAnimation className="lg:col-span-7">
          <p className="eyebrow">Design + desenvolvimento</p>
          <h2 className="section-title">{aboutSection.title}</h2>
          <p className="section-intro max-w-3xl">{aboutSection.description}</p>
          <a href={aboutSection.button.link} className="brand-button brand-button--outline mt-8" download>
            {aboutSection.button.text}
          </a>
        </AboutContentAnimation>
      </div>
    </section>
  );
}
