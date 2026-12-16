// Iconos pixel del home (SPEC 02), traducidos de references/templates/home-about/home.jsx.

const SILO = "absolute animate-silo-float drop-shadow-[0_0_10px_currentColor] [image-rendering:pixelated] motion-reduce:animate-none";

/** Siluetas pixel decorativas que flotan detrás del hero. */
export function FloatingSilhouettes() {
  return (
    <div className="pointer-events-none absolute inset-0 z-1 opacity-55" aria-hidden="true">
      <svg className={`${SILO} top-[14%] left-[8%] w-20 text-cyan`} viewBox="0 0 40 32">
        <g fill="#00f5ff">
          <rect x="6" y="4" width="4" height="4" /><rect x="30" y="4" width="4" height="4" />
          <rect x="2" y="8" width="36" height="4" />
          <rect x="2" y="12" width="4" height="4" /><rect x="14" y="12" width="4" height="4" /><rect x="22" y="12" width="4" height="4" /><rect x="34" y="12" width="4" height="4" />
          <rect x="2" y="16" width="36" height="4" />
          <rect x="6" y="20" width="4" height="4" /><rect x="30" y="20" width="4" height="4" />
        </g>
      </svg>
      <svg className={`${SILO} top-[22%] right-[10%] w-18 text-magenta [animation-delay:-1.5s]`} viewBox="0 0 32 32">
        <g fill="#ff006e">
          <rect x="8" y="0" width="16" height="4" />
          <rect x="4" y="4" width="24" height="4" />
          <rect x="0" y="8" width="32" height="12" />
          <rect x="0" y="20" width="6" height="6" /><rect x="10" y="20" width="4" height="6" /><rect x="18" y="20" width="4" height="6" /><rect x="26" y="20" width="6" height="6" />
        </g>
      </svg>
      <svg className={`${SILO} bottom-[18%] left-[12%] w-22 text-yellow [animation-delay:-3s]`} viewBox="0 0 32 32">
        <g fill="#f5ff00">
          <rect x="10" y="0" width="12" height="4" />
          <rect x="6" y="4" width="20" height="4" />
          <rect x="4" y="8" width="6" height="6" /><rect x="22" y="8" width="6" height="6" />
          <rect x="2" y="14" width="28" height="10" />
          <rect x="6" y="24" width="4" height="4" /><rect x="14" y="24" width="4" height="4" /><rect x="22" y="24" width="4" height="4" />
        </g>
      </svg>
      <svg className={`${SILO} right-[14%] bottom-[22%] w-15 text-green [animation-delay:-4.5s]`} viewBox="0 0 24 24">
        <g fill="#00ff88">
          <rect x="10" y="0" width="4" height="24" />
          <rect x="0" y="10" width="24" height="4" />
          <rect x="6" y="6" width="12" height="12" fill="none" stroke="#00ff88" strokeWidth="2" />
        </g>
      </svg>
      {/* s5: platillo */}
      <svg className={`${SILO} top-[38%] left-[4%] w-17.5 text-[#aa00ff] [animation-delay:-2s]`} viewBox="0 0 36 24">
        <g fill="#aa00ff">
          <rect x="14" y="2" width="8" height="4" />
          <rect x="10" y="6" width="16" height="4" />
          <rect x="4" y="10" width="28" height="4" />
          <rect x="0" y="14" width="36" height="4" />
          <rect x="6" y="18" width="4" height="2" /><rect x="16" y="18" width="4" height="2" /><rect x="26" y="18" width="4" height="2" />
        </g>
      </svg>
      {/* s6: moneda */}
      <svg className={`${SILO} top-[8%] left-[46%] w-11 text-gold [animation-delay:-3.5s]`} viewBox="0 0 20 20">
        <g fill="#ffcf3a">
          <rect x="6" y="0" width="8" height="2" />
          <rect x="2" y="2" width="16" height="2" />
          <rect x="0" y="4" width="20" height="12" />
          <rect x="2" y="16" width="16" height="2" />
          <rect x="6" y="18" width="8" height="2" />
          <rect x="8" y="4" width="4" height="12" fill="#0a0a0f" />
        </g>
      </svg>
      {/* s7: corazón */}
      <svg className={`${SILO} bottom-[12%] left-[42%] w-13 text-[#ff3060] [animation-delay:-1s]`} viewBox="0 0 24 22">
        <g fill="#ff3060">
          <rect x="2" y="2" width="6" height="2" /><rect x="16" y="2" width="6" height="2" />
          <rect x="0" y="4" width="10" height="4" /><rect x="14" y="4" width="10" height="4" />
          <rect x="0" y="8" width="24" height="4" />
          <rect x="2" y="12" width="20" height="2" />
          <rect x="4" y="14" width="16" height="2" />
          <rect x="6" y="16" width="12" height="2" />
          <rect x="8" y="18" width="8" height="2" />
          <rect x="10" y="20" width="4" height="2" />
        </g>
      </svg>
      {/* s8: cruceta */}
      <svg className={`${SILO} top-1/2 right-[4%] w-15 text-[#00d4ff] [animation-delay:-5s]`} viewBox="0 0 24 24">
        <g fill="#00d4ff">
          <rect x="8" y="2" width="8" height="6" />
          <rect x="2" y="8" width="20" height="8" />
          <rect x="8" y="16" width="8" height="6" />
          <rect x="11" y="6" width="2" height="2" fill="#0a0a0f" />
          <rect x="11" y="16" width="2" height="2" fill="#0a0a0f" />
          <rect x="4" y="11" width="2" height="2" fill="#0a0a0f" />
          <rect x="18" y="11" width="2" height="2" fill="#0a0a0f" />
        </g>
      </svg>
    </div>
  );
}

export type FeatureIconKind = "GAMEPAD" | "FREE" | "TROPHY" | "ROCKET";

const ICON = "size-11 drop-shadow-[0_0_8px_currentColor] [image-rendering:pixelated]";

/** Icono pixel 16×16 de las feature cards; toma el color de `currentColor`. */
export function FeatureIcon({ kind }: { kind: FeatureIconKind }) {
  const C = "currentColor";
  switch (kind) {
    case "GAMEPAD":
      return (
        <svg className={ICON} viewBox="0 0 16 16" aria-hidden="true">
          <g fill={C}>
            <rect x="2" y="6" width="12" height="6" />
            <rect x="0" y="8" width="2" height="4" /><rect x="14" y="8" width="2" height="4" />
            <rect x="3" y="8" width="2" height="2" /><rect x="2" y="9" width="4" height="0.5" />
            <rect x="11" y="7" width="1.5" height="1.5" /><rect x="11" y="10" width="1.5" height="1.5" />
          </g>
        </svg>
      );
    case "FREE":
      return (
        <svg className={ICON} viewBox="0 0 16 16" aria-hidden="true">
          <g fill={C}>
            <rect x="3" y="3" width="10" height="10" fill="none" stroke={C} strokeWidth="1.5" />
            <rect x="5" y="6" width="1.5" height="4" /><rect x="5" y="6" width="4" height="1.5" /><rect x="5" y="8" width="3" height="1" />
            <rect x="10" y="6" width="1.5" height="4" />
          </g>
        </svg>
      );
    case "TROPHY":
      return (
        <svg className={ICON} viewBox="0 0 16 16" aria-hidden="true">
          <g fill={C}>
            <rect x="3" y="2" width="10" height="2" />
            <rect x="3" y="2" width="2" height="6" /><rect x="11" y="2" width="2" height="6" />
            <rect x="5" y="8" width="6" height="2" />
            <rect x="7" y="10" width="2" height="3" />
            <rect x="5" y="13" width="6" height="1.5" />
            <rect x="1" y="3" width="2" height="3" /><rect x="13" y="3" width="2" height="3" />
          </g>
        </svg>
      );
    case "ROCKET":
      return (
        <svg className={ICON} viewBox="0 0 16 16" aria-hidden="true">
          <g fill={C}>
            <rect x="7" y="1" width="2" height="2" />
            <rect x="6" y="3" width="4" height="2" />
            <rect x="5" y="5" width="6" height="6" />
            <rect x="4" y="11" width="2" height="2" /><rect x="10" y="11" width="2" height="2" />
            <rect x="7" y="6" width="2" height="2" fill="#0a0a0f" />
            <rect x="6" y="13" width="1" height="2" /><rect x="9" y="13" width="1" height="2" />
          </g>
        </svg>
      );
  }
}
