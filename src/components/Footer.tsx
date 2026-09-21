import { footerTexts, navigation } from "@/data/data.texts";

export default function Footer() {
  return (
    <footer className="border-t border-brand-cream/15 bg-brand-navy py-10 sm:py-12">
      <div className="site-container">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <span className="brand-wordmark">code.<strong>JOTA</strong></span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-muted">Tecnologia, design e presença digital para marcas que querem crescer.</p>
          </div>

          <nav aria-label="Navegação do rodapé" className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-6">
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className="nav-link">
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {footerTexts.socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex size-10 items-center justify-center rounded-full border border-brand-cream/25 text-brand-cream transition hover:border-brand-teal hover:bg-brand-teal hover:text-brand-navy" aria-label={social.name}>
                  <Icon size={19} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="editorial-rule mt-10">code.JOTA</div>
        <p className="mt-5 text-xs text-brand-muted">{footerTexts.copyright}</p>
      </div>
    </footer>
  );
}
