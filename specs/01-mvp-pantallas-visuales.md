# SPEC 01 — MVP visual: pantallas de Arcade Vault

> **Estado:** Aprobado
> **Depende de:** —
> **Fecha:** 2026-12-06
> **Objetivo:** Portar a Next.js App Router las cinco pantallas de `references/templates/` (Biblioteca, Detalle, Reproductor, Acceso y Salón de la Fama) como MVP solo visual con datos mock y sin juegos reales.

## Por qué existe este spec

Las plantillas son un prototipo SPA (React UMD + Babel en el navegador, navegación por hash, `window.*` globales).
El tema (`styles.css`) ya está portado a `app/globals.css` y las fuentes a `next/font` en `app/layout.tsx`.
Falta convertir los componentes `.jsx` en rutas y componentes TypeScript reales del App Router.

## Alcance

**Dentro:**

- Rutas reales del App Router:
  - `/` → Biblioteca (hero, buscador, chips de categoría, grilla de tarjetas con efecto tilt, estado "NO HAY RESULTADOS").
  - `/juegos/[id]` → Detalle (portada, tags, descripción, stat-strip, acciones, leaderboard de 10 filas).
  - `/juegos/[id]/jugar` → Reproductor (HUD, CRT con arena decorativa animada, PAUSA/FIN/SALIR, modal de fin de juego).
  - `/acceso` → Acceso (pestañas INICIAR SESIÓN / CREAR CUENTA, formulario, invitado, botones sociales).
  - `/salon` → Salón de la Fama (pestañas por juego, podio top 3, tabla de 12 filas, fila "TU MEJOR MARCA" si hay sesión).
- `app/not-found.tsx` con estética arcade y botón VOLVER AL VAULT; `/juegos/[id]` y `/juegos/[id]/jugar` llaman `notFound()` si el id no existe.
- Nav global (logo, links con estado activo, contador CRÉDITOS · 03, botón de sesión, menú hamburguesa móvil con panel lateral) y footer global.
- Datos mock tipados portados de `data.jsx` (8 juegos, categorías, jugadores, `seededScores` determinista) en `app/data/`, expuestos mediante funciones asíncronas que simulan una futura base de datos.
- Sesión mock en `localStorage` (clave `av_user`) vía Context de cliente: login con cualquier dato, invitado, cerrar sesión al pulsar el nombre en el nav.
- Simulación del reproductor igual que la plantilla: puntuación sube sola cada 220 ms, nivel sube, pausa, fin, guardar puntuación en `localStorage` (clave `av_scores`), jugar de nuevo.
- Elementos decorativos copiados sin función: CRÉDITOS · 03, botones GOOGLE/GITHUB, texto de términos.
- Estilos: las clases ya migradas en `app/globals.css` se reutilizan (y se revisan/corrigen si hace falta). Todo estilo nuevo, incluidos los `style={{…}}` inline de la plantilla, se escribe con utilidades Tailwind. No se añaden clases CSS nuevas a `globals.css`.

**Fuera de alcance (specs futuros):**

- Cualquier juego real o lógica de juego (canvas, controles, colisiones).
- Autenticación real, validación de formularios, OAuth Google/GitHub.
- Backend, base de datos, API de puntuaciones reales.
- Leer `av_scores` para mostrar puntuaciones guardadas en Detalle o Salón.
- Sistema de créditos/monedas funcional.
- Menú desplegable de cuenta (el `▾` del nav).
- Pestaña del Salón sincronizada con la URL (`?juego=`).
- Tests automatizados (no hay framework de tests instalado).

## Modelo de datos

```ts
// app/data/games.ts — datos ficticios; en un spec futuro vendrán de una base de datos
export type GameCategory = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";
export type GameColor = "cyan" | "magenta" | "yellow" | "green";

export type Game = {
  id: string;          // slug, p.ej. "bloque-buster"
  title: string;
  short: string;
  long: string;
  cat: GameCategory;
  cover: string;       // clase CSS existente, p.ej. "cover-bricks"
  color: GameColor;
  best: number;
  plays: string;       // "12.4K"
};

export type ScoreRow = { rank: number; name: string; score: number; date: string }; // date "DD/MM/2026"

// Internos (no exportados): GAMES (8 juegos de data.jsx, mismo orden y textos), PLAYERS, seededScores()
export const CATS: ("TODOS" | GameCategory)[];    // ["TODOS","ARCADE","PUZZLE","SHOOTER","VERSUS"]

// API de acceso: async para que cambiar a BD no toque a los consumidores
export async function getGames(): Promise<Game[]>;
export async function getGame(id: string): Promise<Game | undefined>;
export async function getGameIds(): Promise<string[]>;                           // para generateStaticParams
export async function getLeaderboard(gameId: string, count: number): Promise<ScoreRow[]>; // seededScores con el seed de cada pantalla
```

```ts
// lib/session.tsx ("use client")
export type User = { name: string };                     // name: mayúsculas, máx 10 chars
export type SavedScore = { game: string; score: number; name: string; at: number };

// localStorage
// "av_user"   → User | null (JSON)
// "av_scores" → SavedScore[] (JSON, append)

type SessionContext = {
  user: User | null;
  login(user: User | null): void;   // null = invitado
  signOut(): void;
  saveScore(entry: Omit<SavedScore, "at">): void;
};
export function SessionProvider(props: { children: React.ReactNode }): JSX.Element;
export function useSession(): SessionContext;
```

Convenciones:

- Seeds idénticos a la plantilla: Detalle `id.length * 17 + 3` (10 filas), Salón `id.length * 23 + 7` (12 filas). `getLeaderboard` elige el seed según `count` (10 → Detalle, 12 → Salón).
- Solo los Server Components (páginas) llaman a `app/data/`. Los Client Components reciben los datos por props (p.ej. la Biblioteca recibe `games`, el Salón recibe `games` y un `Record<string, ScoreRow[]>`).
- `app/data/` no contiene `page.tsx`, así que no genera ruta.
- Números formateados con `toLocaleString("es-ES")`.
- En servidor y en el primer render de cliente `user` es `null`; se hidrata desde `localStorage` tras montar.

## Archivos

Nuevos:

- `app/data/games.ts`
- `lib/session.tsx`
- `components/nav.tsx` (cliente: `usePathname`, menú móvil, sesión)
- `components/site-footer.tsx`
- `components/game-card.tsx` (cliente: tilt con ratón)
- `components/library.tsx` (cliente: búsqueda + chips)
- `components/leaderboard.tsx` (servidor)
- `components/game-detail.tsx` (servidor: `GameDetail` + `GameDetailSkeleton`)
- `components/game-player.tsx` (cliente: `GamePlayer` + `GamePlayerSkeleton`)
- `components/auth-form.tsx` (cliente)
- `components/hall-of-fame.tsx` (cliente)
- `app/juegos/[id]/page.tsx`
- `app/juegos/[id]/jugar/page.tsx`
- `app/acceso/page.tsx`
- `app/salon/page.tsx`
- `app/not-found.tsx`

Modificados:

- `app/layout.tsx` → envuelve con `SessionProvider`, añade `Nav`, `<main className="av-main">` y `SiteFooter`.
- `app/page.tsx` → renderiza Biblioteca (quita su propio `<main>`).
- `eslint.config.mjs` → añade `references/**` a `globalIgnores` (las plantillas usan globals de React UMD y rompen `npm run lint`).
- `app/globals.css` → solo correcciones a clases ya migradas si difieren de `references/templates/styles.css`; sin clases nuevas.

## Plan de implementación

1. Leer `node_modules/next/dist/docs/` sobre `params` asíncronos, `generateStaticParams`, `notFound` y Cache Components antes de escribir rutas.
2. Crear `app/data/games.ts` con tipos, datos, `seededScores` interno y las funciones async. Verificar: `npm run lint` y `npx tsc --noEmit` sin errores.
3. Crear `lib/session.tsx` y `components/site-footer.tsx`; integrar `SessionProvider`, `<main className="av-main">` y footer en `app/layout.tsx`. Verificar: `/` sigue renderizando el hero.
4. Crear `components/nav.tsx` (escritorio + panel móvil, activo según `usePathname`: Biblioteca activo en `/` y `/juegos/*`). Añadirlo al layout. Verificar: links navegan, hamburguesa abre/cierra.
5. Crear `components/game-card.tsx` y `components/library.tsx`; `app/page.tsx` renderiza la Biblioteca completa. Verificar: buscar "caí" deja solo CAÍDA; chip PUZZLE filtra; búsqueda sin resultados muestra "NO HAY RESULTADOS".
6. Crear `components/leaderboard.tsx` y `app/juegos/[id]/page.tsx` con `generateStaticParams` para los 8 ids y `notFound()` si no existe. Verificar: clic en tarjeta abre detalle; VOLVER AL VAULT vuelve a `/`.
7. Crear `app/not-found.tsx`. Verificar: `/juegos/foo` muestra la 404 arcade.
8. Crear `components/game-player.tsx` y `app/juegos/[id]/jugar/page.tsx` (mismos `generateStaticParams`/`notFound`). Verificar: puntuación sube, PAUSA congela y muestra overlay, FIN abre modal, GUARDAR añade entrada a `av_scores` y muestra toast, JUGAR DE NUEVO reinicia, SALIR vuelve al detalle.
9. Crear `components/auth-form.tsx` y `app/acceso/page.tsx`. Verificar: login guarda `av_user` y redirige a `/`; nav muestra el nombre; JUGAR COMO INVITADO deja `user` en `null`; pulsar el nombre cierra sesión.
10. Crear `components/hall-of-fame.tsx` y `app/salon/page.tsx`. Verificar: cambiar de pestaña cambia podio y tabla; con sesión aparece la fila "TU MEJOR MARCA EN …".
11. Ejecutar `npm run build` y corregir errores de prerender/Cache Components.

## Criterios de aceptación

- [ ] `npm run lint` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] Las rutas `/`, `/juegos/bloque-buster`, `/juegos/bloque-buster/jugar`, `/acceso` y `/salon` responden 200.
- [ ] `/juegos/no-existe` y `/juegos/no-existe/jugar` muestran la página 404 arcade.
- [ ] La Biblioteca muestra 8 tarjetas con portada, categoría, descripción, mejor puntuación y botón JUGAR.
- [ ] Escribir "serp" en el buscador deja solo SERPENTINA.
- [ ] El chip SHOOTER deja solo INVASORES y ROCAS.
- [ ] Una búsqueda sin coincidencias muestra "NO HAY RESULTADOS".
- [ ] Clic en una tarjeta navega a `/juegos/[id]` del juego correcto.
- [ ] El Detalle muestra 10 filas de leaderboard; las 3 primeras con estilo top1/top2/top3.
- [ ] ▶ JUGAR AHORA navega a `/juegos/[id]/jugar`.
- [ ] En el Reproductor la puntuación aumenta sola; PAUSA la detiene y muestra "EN PAUSA"; REANUDAR la continúa.
- [ ] FIN abre el modal "FIN DEL JUEGO" con la puntuación final.
- [ ] GUARDAR PUNTUACIÓN añade un objeto `{ game, score, name, at }` a `localStorage["av_scores"]` y muestra "▸ PUNTUACIÓN GUARDADA_".
- [ ] JUGAR DE NUEVO reinicia puntuación a 0, vidas a 3 y nivel a 01.
- [ ] Enviar el formulario de `/acceso` con usuario "kai" guarda `{"name":"KAI"}` en `av_user`, redirige a `/` y el nav muestra "KAI ▾".
- [ ] Recargar la página mantiene la sesión.
- [ ] Pulsar "KAI ▾" borra `av_user` y el nav vuelve a mostrar "Iniciar Sesión".
- [ ] La pestaña CREAR CUENTA muestra el campo "Correo electrónico"; INICIAR SESIÓN lo oculta.
- [ ] El Salón muestra podio (02 · 01 · 03) y 12 filas; cambiar de pestaña cambia los datos.
- [ ] Con sesión iniciada el Salón muestra la fila "▸ TU MEJOR MARCA EN {TÍTULO}"; sin sesión no aparece.
- [ ] El link activo del nav corresponde a la ruta actual (Biblioteca en `/` y `/juegos/*`, Salón en `/salon`).
- [ ] A 375 px de ancho aparece el botón ≡ y abre el panel lateral; clic en el fondo lo cierra.
- [ ] No hay errores de hidratación en la consola del navegador en ninguna ruta.
- [ ] Comparación lado a lado con `references/templates/Arcade Vault.html`: mismos textos, colores y disposición en cada pantalla.

## Decisiones

- **Sí:** rutas reales del App Router (`/juegos/[id]`, `/acceso`, `/salon`). URLs compartibles y SSR.
- **No:** SPA con hash como la plantilla. Desaprovecha Next y no encaja con Cache Components.
- **Sí:** rutas en español. Coherente con la UI y la plantilla.
- **Sí:** sesión mock en `localStorage` (`av_user`) con Context de cliente. Fiel a la plantilla y suficiente para el MVP.
- **No:** estado de sesión solo visual. Impediría verificar nav con usuario y la fila "tu mejor marca".
- **Sí:** simulación del reproductor con guardado en `av_scores`. Demuestra el flujo completo sin implementar juegos.
- **No:** pantalla estática "PRÓXIMAMENTE". Pierde HUD dinámico y modal de fin de juego.
- **Sí:** reutilizar las clases ya migradas en `app/globals.css`, revisándolas si hace falta. Ya están hechas y dan fidelidad 1:1.
- **Sí:** todo estilo nuevo o inline en utilidades Tailwind. Es el estándar del proyecto a partir de aquí.
- **No:** añadir clases CSS nuevas a `globals.css`. Haría crecer el CSS global en paralelo a Tailwind.
- **No:** reescribir las clases migradas en Tailwind. Mucho trabajo y riesgo de diferencias visuales.
- **Sí:** datos ficticios en `app/data/games.ts` con funciones async. Cuando llegue la base de datos solo cambia la implementación interna.
- **No:** exportar los arrays (`GAMES`) directamente. Los consumidores quedarían acoplados a datos en memoria.
- **Sí:** `notFound()` + `app/not-found.tsx` arcade y `generateStaticParams` para los 8 juegos.
- **Sí:** pestaña del Salón en estado local. Evita Suspense por `searchParams`.
- **No:** `?juego=` en la URL. Queda para otro spec si hace falta compartir.
- **Sí:** decorativos copiados sin función (créditos, GOOGLE/GITHUB). El nombre de usuario en el nav cierra sesión como en la plantilla.
- **Sí:** `user` es `null` en el render de servidor y se lee de `localStorage` tras montar. Evita errores de hidratación.
- **Sí:** en `/juegos/[id]` y `/juegos/[id]/jugar` la página no hace `await params`; un componente async dentro de `<Suspense>` con esqueleto lo lee. Next 16.3+ (Instant Navigations) marca error si `params` se lee fuera de Suspense, aunque haya `generateStaticParams`.
- **No:** `export const instant = false`. Más simple, pero la navegación deja de ser instantánea.
- **Sí:** ignorar `references/**` en ESLint. Son prototipos de diseño, no código de la app; sin esto `npm run lint` nunca pasa.
- **Nota:** el prompt inicial dice "Arcade Bot"; se interpreta como Arcade Vault (nombre del proyecto y de las plantillas).

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Hidratación: `localStorage` no existe en servidor | Leer sesión en `useEffect`/`useSyncExternalStore` con snapshot de servidor `null`. |
| Cache Components exige Suspense para datos dinámicos en rutas `[id]` | `generateStaticParams` con los 8 ids; datos mock son estáticos. Consultar docs locales de Next 16.5. |
| `toLocaleString("es-ES")` distinto entre servidor y cliente | Node incluye ICU completo; si hay mismatch, formatear con `Intl.NumberFormat("es-ES")` compartido. |
| `notFound()` dentro de `<Suspense>` responde HTTP 200 (el 404 se decide antes del streaming) | Aceptado: la UI 404 se muestra igual e incluye `noindex`. El criterio de aceptación verifica la UI, no el código HTTP. |
| `localStorage` bloqueado (modo privado) | `try/catch` en lecturas/escrituras; la app sigue funcionando sin persistir. |
| Clases de `styles.css` faltantes o distintas en `globals.css` | Verificación visual contra la plantilla; corregir la clase migrada o resolver con Tailwind. |
| Un Client Component importa `app/data/` directamente | Convención: solo páginas (servidor) llaman a `app/data/`; revisar imports en code review. |

## Lo que **no** está en este spec

- Juegos reales y su lógica.
- Autenticación real y login social.
- Backend y puntuaciones reales; lectura de `av_scores` en Detalle/Salón.
- Créditos funcionales y menú de cuenta.
- Tests automatizados.

Cada uno, si llega, va en su propio spec.
