"use client";

import HeroAnimation from "../Animation/HeroAnimation";

export default function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute -right-24 top-12 -z-10 hidden size-80 rounded-full border-[3rem] border-brand-orange/25 lg:block" />
      <div className="site-container flex min-h-[calc(100svh-5rem)] items-center py-16 sm:min-h-[calc(100svh-6rem)] sm:py-24">
        <HeroAnimation className="grid w-full gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-8 flex items-center justify-between sm:mb-12">
              <p className="eyebrow">Web Dev <span className="text-brand-cream">Web Design</span></p>
              <span aria-hidden="true" className="code-mark text-4xl sm:text-6xl">&lt;/&gt;</span>
            </div>

            <h1 className="display-type max-w-5xl text-[clamp(3.5rem,10vw,8.5rem)] text-brand-cream">
              Eu sou João,<br />
              Desenvolvedor<br />
              <span className="text-brand-gold">Web &amp; Front-End</span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <div className="brand-panel">
              <p className="text-base font-medium leading-relaxed sm:text-lg">
                Design, Intefaces e aplicações para Web e Mobile
              </p>
              <a href="#contact" className="brand-button mt-7 w-full">
                Me conte a sua ideia!
              </a>
            </div>
          </div>
        </HeroAnimation>
      </div>

      <div className="site-container pb-8 sm:pb-10">
        <div className="editorial-rule">code.JOTA</div>
      </div>
    </section>
  );
}
