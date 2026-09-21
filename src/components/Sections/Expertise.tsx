import { expertiseTexts } from "@/data/data.texts";
import type { EducationItem, ExperienceItem, SkillCategory } from "@/types/type";
import FadeUpAnimation from "@/components/Animation/FadeUpAnimation";
import SequentialFadeUp from "@/components/Animation/SequentialFadeUp";

export default function Expertise() {
  const { title, subtitle, experience, education, skills } = expertiseTexts;

  return (
    <section id="expertise" className="page-section bg-brand-orange-deep text-brand-cream">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
        <span className="display-type absolute -left-12 -top-5 text-[18vw] text-brand-gold">code.JOTA</span>
      </div>
      <div className="site-container relative">
        <FadeUpAnimation>
          <p className="eyebrow !text-brand-navy before:!bg-brand-navy">Estratégia e execução</p>
          <h2 className="section-title max-w-5xl !text-brand-navy">{title}</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-cream">{subtitle}</p>
        </FadeUpAnimation>

        <SequentialFadeUp className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3" staggerDelay={0.16}>
          <article className="rounded-[2rem] border-2 border-brand-navy bg-brand-gold p-6 text-brand-navy sm:p-8">
            <p className="mb-8 text-sm font-extrabold uppercase tracking-[0.12em]">{experience.title}</p>
            <div className="space-y-9">
              {experience.items.map((item: ExperienceItem) => (
                <div key={`${item.company}-${item.position}`} className="border-t-2 border-brand-navy/20 pt-5 first:border-t-0 first:pt-0">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-orange">{item.period}</p>
                  <h3 className="mt-2 text-xl font-black">{item.position}</h3>
                  <p className="font-bold">{item.company}</p>
                  <p className="mt-3 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border-2 border-brand-navy bg-brand-cream p-6 text-brand-navy sm:p-8">
            <p className="mb-8 text-sm font-extrabold uppercase tracking-[0.12em]">{education.title}</p>
            <div className="space-y-9">
              {education.items.map((item: EducationItem) => (
                <div key={`${item.institution}-${item.period}`} className="border-t-2 border-brand-navy/15 pt-5 first:border-t-0 first:pt-0">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-orange">{item.period}</p>
                  <h3 className="mt-2 text-xl font-black">{item.institution}</h3>
                  <p className="mt-1 font-bold">{item.degree}</p>
                  <p className="mt-3 text-sm leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border-2 border-brand-navy bg-brand-teal p-6 text-brand-navy sm:p-8">
            <p className="mb-8 text-sm font-extrabold uppercase tracking-[0.12em]">{skills.title}</p>
            <div className="space-y-8">
              {skills.categories.map((category: SkillCategory) => (
                <div key={category.title}>
                  <h3 className="mb-3 text-lg font-black">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => <span key={skill} className="rounded-full border-2 border-brand-navy px-3 py-1.5 text-sm font-bold">{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </SequentialFadeUp>
      </div>
    </section>
  );
}
