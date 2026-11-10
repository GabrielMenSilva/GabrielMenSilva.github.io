/**
 * jsdom não implementa matchMedia. Define uma versão em que só as queries listadas casam.
 * Ex.: mockMatchMedia(["(prefers-reduced-motion: reduce)"]).
 */
export function mockMatchMedia(matchingQueries: string[] = []): void {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string): MediaQueryList => ({
      matches: matchingQueries.includes(query),
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }),
  });
}

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
