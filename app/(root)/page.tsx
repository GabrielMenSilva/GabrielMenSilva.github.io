import { DEFAULT_LOCALE } from "@/lib/i18n";
import { absoluteUrl, localePath, withBasePath } from "@/lib/paths";

/**
 * "/" → "/pt/". GitHub Pages não tem servidor, então o redirecionamento é um
 * <meta http-equiv="refresh"> (funciona sem JavaScript) com link visível de fallback.
 * O React 19 move <meta>/<link> para o <head>.
 */
export default function RootPage() {
  const target = withBasePath(localePath(DEFAULT_LOCALE));

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <link rel="canonical" href={absoluteUrl(localePath(DEFAULT_LOCALE))} />
      <main className="grid min-h-dvh place-items-center px-4">
        <p className="text-muted-foreground">
          Redirecionando para{" "}
          <a href={target} className="font-semibold text-brand underline underline-offset-4">
            a versão em português
          </a>
          …
        </p>
      </main>
    </>
  );
}
