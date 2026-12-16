"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";

export type User = { name: string }; // mayúsculas, máx 10 chars
export type SavedScore = { game: string; score: number; name: string; at: number };

type SessionContextValue = {
  user: User | null;
  login(user: User | null): void; // null = invitado
  signOut(): void;
  saveScore(entry: Omit<SavedScore, "at">): void;
};

const USER_KEY = "av_user";
const SCORES_KEY = "av_scores";

// ----- store sobre localStorage (try/catch: modo privado puede bloquearlo) -----
const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedUser: User | null = null;

function readRaw(): string | null {
  try {
    return localStorage.getItem(USER_KEY);
  } catch {
    return null;
  }
}

function getSnapshot(): User | null {
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedUser = raw ? (JSON.parse(raw) as User | null) : null;
    } catch {
      cachedUser = null;
    }
  }
  return cachedUser;
}

// En servidor y primer render de cliente no hay sesión: evita errores de hidratación.
function getServerSnapshot(): User | null {
  return null;
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function writeUser(user: User | null) {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  } catch {
    // sin persistencia: la app sigue funcionando
  }
  listeners.forEach((l) => l());
}

type SessionActions = Omit<SessionContextValue, "user">;
const SessionContext = createContext<SessionActions | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const login = useCallback((u: User | null) => writeUser(u), []);
  const signOut = useCallback(() => writeUser(null), []);
  const saveScore = useCallback((entry: Omit<SavedScore, "at">) => {
    try {
      const all = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]") as SavedScore[];
      all.push({ ...entry, at: Date.now() });
      localStorage.setItem(SCORES_KEY, JSON.stringify(all));
    } catch {
      // sin persistencia
    }
  }, []);

  const value = useMemo(() => ({ login, signOut, saveScore }), [login, signOut, saveScore]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession debe usarse dentro de <SessionProvider>");
  // `user` se lee en cada consumidor (no vía contexto): así cada componente hidrata con
  // el snapshot de servidor (null), incluso dentro de un <Suspense> que hidrata más tarde.
  const user = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { user, ...ctx };
}
