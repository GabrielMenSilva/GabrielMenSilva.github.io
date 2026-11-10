import "../globals.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import { ThemeScript } from "@/components/theme-script";
import { getDictionary } from "@/content";
import { PROFILE } from "@/content/profile";
import { monaSans } from "@/lib/fonts";
import { HTML_LANG, isLocale, LOCALES, OG_LOCALE } from "@/lib/i18n";
import { absoluteUrl, localePath, SITE_URL } from "@/lib/paths";

/** Só os idiomas listados são gerados; qualquer outro segmento vira 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  /** Permite usar env(safe-area-inset-*) em aparelhos com notch/barra de gestos. */
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafb" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const { meta } = getDictionary(lang);
  const url = absoluteUrl(localePath(lang));

  return {
    metadataBase: new URL(`${SITE_URL}/`),
    title: meta.title,
    description: meta.description,
    authors: [{ name: PROFILE.name, url: PROFILE.links.linkedin }],
    creator: PROFILE.name,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          LOCALES.map((locale) => [HTML_LANG[locale], absoluteUrl(localePath(locale))]),
        ),
        "x-default": absoluteUrl(localePath("pt")),
      },
    },
    openGraph: {
      type: "profile",
      url,
      siteName: PROFILE.name,
      title: meta.title,
      description: meta.description,
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((locale) => locale !== lang).map(
        (locale) => OG_LOCALE[locale],
      ),
      firstName: "Gabriel",
      lastName: "Men Silva",
      images: [
        {
          url: absoluteUrl(PROFILE.ogPhoto),
          width: 630,
          height: 630,
          alt: meta.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: meta.title,
      description: meta.description,
      images: [absoluteUrl(PROFILE.ogPhoto)],
    },
    robots: { index: true, follow: true },
  };
}

/** Root layout por idioma: define <html lang> e aplica o tema antes da pintura. */
export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={HTML_LANG[lang]} className={monaSans.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
