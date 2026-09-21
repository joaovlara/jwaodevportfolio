import type { Metadata } from "next";

const siteUrl = "https://jwaodev.com.br";
const previewImage = `${siteUrl}/preview.png`;

export const seoConfig: Metadata = {
  title: "code.JOTA | Desenvolvimento Web & Design",
  description:
    "code.JOTA cria websites, landing pages e experiências digitais que unem design, tecnologia e resultado.",
  keywords: [
    "Desenvolvimento Web",
    "Web Design",
    "Criação de Websites Comerciais",
    "Landing Pages Responsivas",
    "Sites Institucionais",
    "Next.js",
    "React",
    "Desenvolvedor Front-End",
    "Freelancer Curitiba",
    "code.JOTA",
  ],
  openGraph: {
    title: "code.JOTA | Desenvolvimento Web & Design",
    description: "Websites, landing pages e experiências digitais com design, tecnologia e resultado.",
    url: siteUrl,
    siteName: "code.JOTA",
    images: [{ url: previewImage, width: 1200, height: 630, alt: "code.JOTA - Desenvolvimento Web & Design" }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "code.JOTA | Desenvolvimento Web & Design",
    description: "Websites, landing pages e experiências digitais com design, tecnologia e resultado.",
    images: [previewImage],
  },
};
