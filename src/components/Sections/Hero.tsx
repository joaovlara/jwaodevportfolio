"use client";

import HeroAnimation from "../Animation/HeroAnimation";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-brand-dark">
      <div
        aria-hidden="true"
        className="absolute right-[-0.05em] top-12 select-none text-[clamp(12rem,30vw,32rem)] font-black leading-none tracking-[-0.15em] text-brand-light/[0.035]"
      >
        &lt;/&gt;
      </div>
      <HeroAnimation className="site-container section-space relative grid min-h-[calc(100svh-5rem)] content-center gap-12">
        <div className="flex items-center justify-between border-b border-brand-light/20 pb-4">
          <p className="eyebrow">Web dev · Web design</p>
          <p className="ui-label text-brand-gray">Curitiba, BR</p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
          <div>
            <h1 className="display-title">
              Sites modernos
              <br />
              para marcas
              <br />
              <span className="text-brand-yellow">modernas.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-brand-gray sm:text-lg">
              Desenvolvo websites que unem design, tecnologia e estratégia para
              transformar sua presença digital.
            </p>
          </div>
          <div className="rounded-panel border border-brand-light/20 p-5 lg:mb-2">
            <p className="ui-label text-brand-teal">Presença digital</p>
            <p className="mt-8 text-sm leading-relaxed text-brand-gray">
              Alta performance, interfaces com personalidade e resultados que
              dão para medir.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-6 border-t border-brand-light/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="#contact" className="brand-button w-fit">
            Me conte sua ideia <span aria-hidden="true">→</span>
          </a>
          <p className="ui-label text-brand-light/50">
            Scroll para explorar <span className="ml-2 text-brand-teal">↓</span>
          </p>
        </div>
      </HeroAnimation>
    </section>
  );
}
