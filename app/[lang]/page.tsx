import { notFound } from "next/navigation";

import { getDictionary } from "@/content";
import { isLocale } from "@/lib/i18n";

import { Content } from "./_components/content";
import { PersonJsonLd } from "./_components/person-json-ld";

/** Página única do portfólio. Os dados vêm de content/ (validados com Zod no build). */
export default async function LocalePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dictionary = getDictionary(lang);

  return (
    <>
      <PersonJsonLd locale={lang} dictionary={dictionary} />
      <Content locale={lang} dictionary={dictionary} />
    </>
  );
}
