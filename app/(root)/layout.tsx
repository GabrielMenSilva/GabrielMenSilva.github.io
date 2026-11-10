import "../globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ThemeScript } from "@/components/theme-script";
import { monaSans } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Gabriel Men Silva",
  robots: { index: false, follow: true },
};

/** Root layout só da rota "/", que redireciona para o idioma padrão. */
export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={monaSans.variable} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
