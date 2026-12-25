import * as React from "react";

/**
 * The part of the screen not covered by the on-screen keyboard. CSS units do not shrink for the
 * keyboard everywhere (iOS), so a full-screen panel has to be sized from this. Null until `active`.
 */
export function useVisibleArea(active: boolean) {
  const [area, setArea] = React.useState<{ top: number; height: number } | null>(null);

  React.useEffect(() => {
    const viewport = window.visualViewport;
    if (!active || !viewport) return;
    const update = () => setArea({ top: viewport.offsetTop, height: viewport.height });
    const frame = requestAnimationFrame(update);
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, [active]);

  return area;
}
