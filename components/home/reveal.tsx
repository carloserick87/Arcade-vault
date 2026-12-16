"use client";

import { useEffect, useRef, useState } from "react";

type RevealState = "idle" | "hidden" | "in";

/**
 * Aparece al entrar en viewport (IntersectionObserver, threshold 0.12, una vez).
 * `idle` en servidor y primer render → visible sin JS. Con reduced-motion se queda en `idle`.
 */
export function Reveal({
  as: Tag = "section",
  className = "",
  children,
}: {
  as?: "section" | "div";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<RevealState>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    // Ocultar en el siguiente frame (tras pintar el estado visible) y luego observar.
    const raf = requestAnimationFrame(() => {
      setState((s) => (s === "idle" ? "hidden" : s));
      io.observe(el);
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement & HTMLDivElement>}
      data-reveal={state}
      className={
        "transition-[opacity,transform] duration-600 ease-[ease] data-[reveal=hidden]:translate-y-6 data-[reveal=hidden]:opacity-0 motion-reduce:transition-none " +
        className
      }
    >
      {children}
    </Tag>
  );
}
