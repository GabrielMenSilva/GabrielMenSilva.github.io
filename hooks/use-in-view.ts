"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * `true` enquanto o elemento intersecta a viewport (IntersectionObserver).
 * Sem suporte ao observer, assume visível.
 */
export function useInView(ref: RefObject<Element | null>): boolean {
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return isInView;
}
