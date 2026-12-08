import "@testing-library/jest-dom";

import { mockMatchMedia } from "./test-utils/match-media";

// Padrão dos testes: nenhuma media query casa (sem prefers-reduced-motion).
beforeEach(() => {
  mockMatchMedia();
});
