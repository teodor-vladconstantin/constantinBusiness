"use client";

import { useEffect, useRef } from "react";

// A small accent disc that follows the pointer over elements marked data-cursor="Label".
// Desktop with a fine pointer only. Off under reduced motion. The native cursor is hidden
// only after this script has run, so without JS nothing changes.
export function PreviewCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let raf = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let on = false;

    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      const moving = Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4;
      raf = on || moving ? requestAnimationFrame(loop) : 0;
    };

    const show = (label: string, px: number, py: number) => {
      tx = px;
      ty = py;
      if (!on) {
        // Start at the pointer so the disc does not fly in from the corner.
        x = px;
        y = py;
        on = true;
        el.textContent = label;
        el.dataset.on = "true";
        root.dataset.cursorfx = "on";
      }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const hide = () => {
      if (!on) return;
      on = false;
      el.dataset.on = "false";
      delete root.dataset.cursorfx;
    };

    const onMove = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      if (target) show(target.getAttribute("data-cursor") ?? "", e.clientX, e.clientY);
      else hide();
    };

    // Scrolling moves content under a still pointer without a pointermove, so check what is under it now.
    const onScroll = () => {
      if (!on) return;
      if (!document.elementFromPoint(tx, ty)?.closest?.("[data-cursor]")) hide();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      cancelAnimationFrame(raf);
      hide();
    };
  }, []);

  return <div ref={ref} className="cursor-open" data-on="false" aria-hidden />;
}
