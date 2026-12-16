"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/lib/session";

type Section = "inicio" | "biblioteca" | "salon" | "acerca" | "acceso";

const LINKS: { href: string; section: Section; label: string }[] = [
  { href: "/", section: "inicio", label: "Inicio" },
  { href: "/juegos", section: "biblioteca", label: "Biblioteca" },
  { href: "/salon", section: "salon", label: "Salón de la Fama" },
  { href: "/acerca", section: "acerca", label: "Acerca de" },
];

function sectionOf(pathname: string | null): Section | null {
  if (pathname === null) return null;
  if (pathname === "/") return "inicio";
  if (pathname === "/juegos" || pathname.startsWith("/juegos/")) return "biblioteca";
  if (pathname.startsWith("/salon")) return "salon";
  if (pathname.startsWith("/acerca")) return "acerca";
  if (pathname.startsWith("/acceso")) return "acceso";
  return null;
}

function NavView({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useSession();
  const active = sectionOf(pathname);
  const cls = (s: Section) => (active === s ? "active" : "");
  const close = () => setOpen(false);

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" onClick={close}>
          <div className="logo-mark"></div>
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={cls(l.section)}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className="spacer"></div>
        <div className="coin-counter">
          <span className="coin"></span>
          <span>CRÉDITOS · 03</span>
        </div>
        {user ? (
          <button type="button" className="btn ghost auth-btn" onClick={signOut}>
            {user.name} ▾
          </button>
        ) : (
          // text-center: un <button> centra el texto por defecto, un <a> no (se nota al partirse en 2 líneas en móvil)
          <Link href="/acceso" className="btn auth-btn text-center">Iniciar Sesión</Link>
        )}
        <button type="button" className="btn ghost hamburger" onClick={() => setOpen(true)} aria-label="Menú">
          ≡
        </button>
      </nav>

      <div className={"av-mobile-backdrop" + (open ? " open" : "")} onClick={close}></div>
      <aside className={"av-mobile-panel" + (open ? " open" : "")}>
        <div className="pixel neon-cyan mb-4 text-[11px]">MENÚ</div>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={cls(l.section)} onClick={close}>
            {l.label}
          </Link>
        ))}
        <Link href="/acceso" className={cls("acceso")} onClick={close}>
          {user ? "Cuenta" : "Iniciar Sesión"}
        </Link>
        <div className="flex-1"></div>
        <div className="pixel text-[9px] tracking-[0.16em] text-ink-faint">CRÉDITOS · 03</div>
      </aside>
    </>
  );
}

/** Nav con estado activo según la ruta. Debe ir dentro de <Suspense fallback={<NavFallback />}>. */
export function Nav() {
  const pathname = usePathname();
  return <NavView pathname={pathname} />;
}

/** Mismo nav sin enlace activo, para el static shell mientras se resuelve la ruta. */
export function NavFallback() {
  return <NavView pathname={null} />;
}
