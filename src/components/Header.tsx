"use client";

import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { navigation, socialLinks } from "@/data/data.texts";
import type { NavigationItem, SocialLink } from "@/types/type";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSmoothScroll = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    document.getElementById(href.replace("#", ""))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-cream/10 bg-brand-navy/95 backdrop-blur-md">
      <nav aria-label="Navegação principal" className="site-container flex h-20 items-center justify-between gap-6 sm:h-24">
        <a
          href="#hero"
          onClick={(event) => handleSmoothScroll(event, "#hero")}
          className="brand-wordmark shrink-0"
          aria-label="code.JOTA, início"
        >
          code.<strong>JOTA</strong>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item: NavigationItem) => (
            <a key={item.name} href={item.href} onClick={(event) => handleSmoothScroll(event, item.href)} className="nav-link">
              {item.name}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <span aria-hidden="true" className="code-mark text-2xl">&lt;/&gt;</span>
          <a href="#contact" onClick={(event) => handleSmoothScroll(event, "#contact")} className="brand-button text-xs">
            Vamos conversar
          </a>
        </div>

        <button type="button" onClick={() => setMobileMenuOpen(true)} className="inline-flex rounded-full border border-brand-cream/20 p-2 text-brand-cream lg:hidden" aria-label="Abrir menu">
          <Bars3Icon aria-hidden="true" className="size-6" />
        </button>
      </nav>

      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50 bg-brand-navy/75 backdrop-blur-sm" aria-hidden="true" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-brand-gold p-6 text-brand-navy shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="brand-wordmark text-brand-navy">code.<strong className="text-brand-orange">JOTA</strong></span>
            <button type="button" onClick={() => setMobileMenuOpen(false)} className="rounded-full border-2 border-brand-navy p-2" aria-label="Fechar menu">
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="mt-16 flex flex-col gap-6">
            {navigation.map((item: NavigationItem, index) => (
              <a key={item.name} href={item.href} onClick={(event) => handleSmoothScroll(event, item.href)} className="display-type border-b border-brand-navy/20 pb-4 text-4xl text-brand-navy">
                <span className="mr-3 align-top font-sans text-xs tracking-normal text-brand-orange">0{index + 1}</span>
                {item.name}
              </a>
            ))}
          </div>

          <div className="mt-auto border-t-2 border-brand-navy pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em]">Encontre a code.JOTA</p>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social: SocialLink) => {
                const Icon = social.icon;
                return (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold hover:text-brand-orange">
                    <Icon className="size-5" /> {social.name}
                  </a>
                );
              })}
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
