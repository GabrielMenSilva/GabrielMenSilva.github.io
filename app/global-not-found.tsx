import "./globals.css";

import type { Metadata } from "next";
import Link from "next/link";

import { ThemeScript } from "@/components/theme-script";
import { monaSans } from "@/lib/fonts";
import { localePath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "404 | Gabriel Men Silva",
  description: "Página não encontrada. Page not found.",
};

/** 404 bilíngue para qualquer URL que não exista (vira out/404.html no GitHub Pages). */
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={monaSans.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="grid min-h-dvh place-items-center bg-background px-4">
        <main className="relative max-w-copy py-16 text-left">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-16 -z-10 rounded-full blur-2xl bg-nebula"
          />
          <p className="text-title font-bold text-brand">404</p>
          <h1 className="mt-2 text-3xl font-bold">Página não encontrada</h1>
          <p className="mt-3 text-muted-foreground" lang="en">
            Page not found.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localePath("pt")}
              className="inline-flex h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              Ir para o início
            </Link>
            <Link
              href={localePath("en")}
              lang="en"
              hrefLang="en"
              className="inline-flex h-11 items-center rounded-md border border-border px-5 font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Go to the home page
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
