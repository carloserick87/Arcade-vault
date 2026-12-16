# SPEC 02 — Homepage (landing) de Arcade Vault

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-16
> **Objetivo:** Convertir `/` en la landing page de `references/templates/home-about/home.jsx` y mover la Biblioteca actual a `/juegos`.

## Por qué existe este spec

SPEC 01 puso la Biblioteca en `/`. La nueva plantilla `references/templates/home-about/` añade una landing (hero, features, rail de juegos, stats, actividad, precios, CTA final) que pasa a ser la portada, y un nav con cuatro links (Inicio · Biblioteca · Salón de la Fama · Acerca de).
Las clases del home no existen en `app/globals.css`.

## Alcance

**Dentro:**

- `/` → Landing, fiel a `home.jsx`, en este orden:
  1. Hero: silos pixel flotantes (8 SVG), eyebrow "▸ INSERTA UNA MONEDA_", título de 3 líneas, subtítulo, CTAs "▶ EXPLORAR JUEGOS" (→ `/juegos`) y "✦ CREAR CUENTA" (→ `/acceso`), indicador "DESLIZA ▼".
  2. `// 01 ¿POR QUÉ ARCADE VAULT?`: 4 feature cards con iconos pixel (GAMEPAD, FREE, TROPHY, ROCKET).
  3. `// 02 JUEGOS DISPONIBLES AHORA`: rail con los 6 primeros juegos de `getGames()` (cada mini-card enlaza a `/juegos/[id]`) y botón "VER TODOS LOS JUEGOS →" (→ `/juegos`).
  4. Stats: 12+ JUEGOS · MILES DE PARTIDAS · GLOBAL RANKING (textos fijos).
  5. `// 03 ACTIVIDAD EN VIVO`: ticker "ÚLTIMAS PUNTUACIONES" (7 filas fijas) y "TOP JUGADORES · HOY" (5 filas fijas, top1/2/3, barra) con "VER SALÓN →" (→ `/salon`).
  6. `// 04 PRECIOS`: tarjeta JUGADOR VAULT $0 con "EMPEZAR GRATIS →" (→ `/acceso`), sello FREE PLAY y 3 FAQ.
  7. CTA final "¿LISTO PARA JUGAR?" con "INSERTAR MONEDA →" (→ `/juegos`).
- Animación `reveal` al hacer scroll (IntersectionObserver, threshold 0.12, una sola vez por sección).
- `prefers-reduced-motion: reduce`: secciones visibles sin transición, silos, `pulse`, `blink` y ticker sin animar.
- Sin JS el contenido es visible (el estado oculto `data-reveal="hidden"` solo se aplica tras montar el componente cliente).
- Biblioteca movida de `/` a `/juegos` (mismo componente `Library`, sin cambios funcionales).
- Nav (escritorio y panel móvil): links Inicio · Biblioteca · Salón de la Fama · Acerca de. El logo lleva a `/`.
- Link "Acerca de" → `/acerca`, que muestra la 404 arcade hasta su propio spec.
- Enlaces internos que hoy apuntan a `/` como "biblioteca" pasan a `/juegos` (ver Archivos).
- Estilos del home con utilidades Tailwind (regla de SPEC 01): se traducen las reglas de los bloques `HOME PAGE`, `ACTIVITY` y `PRICING` de `references/templates/home-about/styles.css` a clases utilitarias en el JSX. Sin archivos CSS nuevos y sin clases nuevas en `globals.css`.
- Solo se añaden a `@theme inline` de `globals.css` los tokens de animación que Tailwind no trae (`--animate-*` + sus `@keyframes`), que son tokens de tema y no clases.

**Fuera de alcance (specs futuros):**

- Página Acerca de + Contacto (`about.jsx`), incluido formulario y terminal de éxito.
- Abrir `/acceso` directamente en la pestaña CREAR CUENTA.
- Datos reales para ticker, top jugadores y stats (son decorativos).
- Componente gamepad (`gp-*`), variantes de tema (`Theme variants`) y tweaks de `styles.css`.
- Cambios a pantallas de SPEC 01 más allá de rutas/enlaces.
- Tests automatizados.

## Modelo de datos

No introduce datos nuevos en `app/data/`. Usa `getGames()` existente (primeros 6).

Datos fijos, locales al componente del home (no exportados):

```ts
type Feature    = { icon: "GAMEPAD" | "FREE" | "TROPHY" | "ROCKET"; title: string; desc: string; color: "cyan" | "yellow" | "magenta" | "green" };
type Stat       = { n: string; u: string; s: string };
type TickRow    = { player: string; game: string; score: number; ago: string; color: "cyan" | "magenta" | "yellow" | "green" };
type TopPlayer  = { rank: number; player: string; score: number };
type Faq        = { q: string; a: string };
```

Textos y valores idénticos a `home.jsx`. Números con `toLocaleString("es-ES")`.

## Archivos

Nuevos:

- `app/juegos/page.tsx` → Biblioteca (código actual de `app/page.tsx`).
- `components/home/home-icons.tsx` → `FloatingSilhouettes` y `FeatureIcon` (SVG, servidor).
- `components/home/mini-card.tsx` → `MiniCard` como `<Link>` a `/juegos/[id]` (servidor).
- `components/home/reveal.tsx` → cliente: `<Reveal as="section" className=…>{children}</Reveal>`. Estado `"idle" | "hidden" | "in"` expuesto como `data-reveal`; `idle` en servidor y primer render (visible), pasa a `hidden` tras montar y a `in` al cruzar el viewport (IntersectionObserver, threshold 0.12, una vez). Estilos con variantes `data-[reveal=hidden]:opacity-0 data-[reveal=hidden]:translate-y-6` y `motion-reduce:`.
- `components/home/section-head.tsx` → `SectionHead` (kicker `// NN`, título, regla) para no repetir utilidades en 4 secciones.
- `components/home/landing.tsx` → composición de las 7 secciones (servidor, recibe `games` por props).

Modificados:

- `app/page.tsx` → `await getGames()`, renderiza `Landing` con los 6 primeros.
- `app/globals.css` → solo en `@theme inline`: `--animate-silo-float` (6s ease-in-out infinite, keyframes `float` de la plantilla), `--animate-scroll-hint` (1.6s, keyframes `bounce` de la plantilla, con nombre propio para no pisar `animate-bounce` de Tailwind) y `--animate-tick-in` (360ms ease-out forwards, keyframes `tickin`). `pulse`, `blink` y `fadeIn` ya existen y se reutilizan con las clases migradas `.btn.pulse`, `.fade-in`. Sin clases nuevas.
- `components/nav.tsx` → secciones `inicio | biblioteca | salon | acerca | acceso`; activo: Inicio en `/`, Biblioteca en `/juegos` y `/juegos/*`, Salón en `/salon`, Acerca de en `/acerca`; 4 links en escritorio y móvil (+ Iniciar Sesión/Cuenta en móvil).
- `components/game-detail.tsx` → "VOLVER AL VAULT" a `/juegos`.
- `components/game-player.tsx` → "VOLVER AL VAULT" a `/juegos`.
- `components/hall-of-fame.tsx` → "VOLVER A LA BIBLIOTECA" a `/juegos`.
- `components/auth-form.tsx` → tras login / invitado, `router.push("/juegos")` (la plantilla va a biblioteca).
- `app/not-found.tsx` → sin cambios ("VOLVER AL VAULT" sigue a `/`, ahora la landing).

## Plan de implementación

1. Crear `app/juegos/page.tsx` con el contenido actual de `app/page.tsx`; dejar `app/page.tsx` temporalmente igual. Verificar: `/juegos` muestra la Biblioteca y `npm run build` pasa (sin conflicto con `app/juegos/[id]`).
2. Actualizar enlaces de "biblioteca" a `/juegos` (detail, player, hall-of-fame, auth-form). Verificar: cada botón navega a `/juegos`.
3. Actualizar `components/nav.tsx` con los 4 links y la nueva lógica de activo. Verificar: activo correcto en `/`, `/juegos`, `/juegos/bloque-buster`, `/salon`, `/acerca`; panel móvil con los mismos links.
4. Añadir los 3 tokens `--animate-*` y sus `@keyframes` a `@theme inline` en `globals.css`. Verificar: `npm run build` genera `animate-silo-float`, `animate-scroll-hint`, `animate-tick-in`.
5. Crear `components/home/home-icons.tsx`, `components/home/mini-card.tsx` y `components/home/section-head.tsx` con utilidades Tailwind traducidas de la plantilla (breakpoints de la plantilla como `max-[Npx]:` o valores arbitrarios).
6. Crear `components/home/reveal.tsx` y `components/home/landing.tsx` con las 7 secciones en Tailwind; selectores complejos (`li::first-letter`, `:nth-child`, `::before`) con variantes (`[&_li]:first-letter:`, `nth-2:`, `before:`) o pasando la clase por prop. Reemplazar `app/page.tsx`. Verificar: `/` muestra todas las secciones y aparecen al hacer scroll.
7. Comparación visual lado a lado con `references/templates/home-about/arcade-vault-standalone.html` a 1440 px y 375 px; ajustar solo con utilidades Tailwind.
8. `npm run lint` y `npm run build`.

## Criterios de aceptación

- [ ] `npm run lint` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] `/` muestra la landing con las 7 secciones en el orden de `home.jsx`.
- [ ] `/juegos` muestra la Biblioteca (8 tarjetas, buscador y chips funcionan como en SPEC 01).
- [ ] `/juegos/bloque-buster` y `/juegos/bloque-buster/jugar` siguen respondiendo 200.
- [ ] El rail muestra exactamente 6 mini-cards; clic en una navega a `/juegos/[id]` correcto.
- [ ] "▶ EXPLORAR JUEGOS", "VER TODOS LOS JUEGOS →" e "INSERTAR MONEDA →" navegan a `/juegos`.
- [ ] "✦ CREAR CUENTA" y "EMPEZAR GRATIS →" navegan a `/acceso`.
- [ ] "VER SALÓN →" navega a `/salon`.
- [ ] El ticker muestra 7 filas y el top jugadores 5, con las 3 primeras en estilo top1/top2/top3.
- [ ] Las puntuaciones se muestran con separador `es-ES` (p.ej. `184.220`).
- [ ] Las secciones reveal aparecen al entrar en viewport (pasan a `data-reveal="in"`).
- [ ] Con `prefers-reduced-motion: reduce` emulado, todas las secciones son visibles sin scroll y los silos no se mueven.
- [ ] Con JS desactivado, todas las secciones de `/` son visibles.
- [ ] Nav escritorio muestra Inicio · Biblioteca · Salón de la Fama · Acerca de; activo: Inicio en `/`, Biblioteca en `/juegos` y `/juegos/*`, Salón en `/salon`.
- [ ] "Acerca de" lleva a `/acerca` y muestra la 404 arcade.
- [ ] A 375 px el panel móvil muestra los 4 links + Iniciar Sesión/Cuenta.
- [ ] VOLVER AL VAULT (detalle y reproductor), VOLVER A LA BIBLIOTECA (salón) y el login/invitado llevan a `/juegos`.
- [ ] La 404 "VOLVER AL VAULT" lleva a `/` (landing).
- [ ] `app/globals.css` no tiene clases nuevas; su único cambio son 3 tokens `--animate-*` y sus `@keyframes` en `@theme inline`.
- [ ] No existe ningún archivo `.css` nuevo; el home no usa clases de la plantilla que no existieran ya en `globals.css` (las reutilizadas: `btn`, `xl`, `lg`, `pulse`, `magenta`, `pixel`, `neon-*`, `blink`, `fade-in`, `cover-bg`, `cover-*`).
- [ ] No hay errores de hidratación en consola en `/` ni `/juegos`.
- [ ] Comparación lado a lado con `references/templates/home-about/arcade-vault-standalone.html`: mismos textos, colores y disposición del home a 1440 px y 375 px.

## Decisiones

- **Sí:** landing en `/`, Biblioteca en `/juegos`. Listado y detalle comparten prefijo y todo sigue en español.
- **No:** `/games`. Mezclaría idiomas con `/juegos/[id]`, `/salon`, `/acceso`.
- **Sí:** estilos del home en utilidades Tailwind, reutilizando las clases ya migradas (`btn`, `neon-*`, `pixel`, `cover-*`…). Mantiene la regla de SPEC 01 sin excepciones.
- **No:** CSS propio del home (`app/home.css`) con las clases copiadas. Más fiel y rápido, pero rompe la regla de SPEC 01.
- **No:** añadir las clases a `globals.css`. Rompe la decisión de SPEC 01.
- **Sí:** animaciones como tokens `--animate-*` + `@keyframes` en `@theme inline`. Es el mecanismo de Tailwind v4 para animaciones propias; no son clases.
- **Sí:** repetición resuelta con componentes React (`SectionHead`, `MiniCard`, `FeatureIcon`), no con `@apply` ni clases.
- **Sí:** reveal con `data-reveal` + variantes `data-[…]:` en vez de clases `.reveal`/`.in`. Funciona sin JS (estado inicial visible) y sin desajuste de hidratación.
- **Sí:** rail con `getGames()` (6 primeros); ticker, top jugadores y stats fijos. El rail refleja el catálogo real; el resto es decorativo hasta tener backend.
- **No:** nuevas funciones en `app/data` para actividad/top. Sin backend no aportan.
- **Sí:** texto "12+ JUEGOS" literal aunque haya 8 juegos. Copia fiel de la plantilla.
- **Sí:** link "Acerca de" en el nav apuntando a `/acerca` sin página (404 arcade). La página va en su propio spec.
- **Sí:** CTAs de cuenta a `/acceso` tal cual (pestaña INICIAR SESIÓN). Evita `searchParams` + Suspense y tocar `auth-form`.
- **Sí:** respetar `prefers-reduced-motion` y mostrar contenido sin JS. Accesibilidad sin coste relevante.
- **Sí:** landing como Server Component; solo `reveal.tsx` es cliente. Ruta estática, sin Suspense extra.
- **Sí:** mini-cards como `<Link>` (no `div` con `onClick`). Navegación accesible y prefetch.
- **Sí:** enlaces "biblioteca" (detalle, reproductor, salón, login) a `/juegos`; la 404 sigue a `/`. Igual que la plantilla, donde esos destinos son la biblioteca.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Traducción manual a Tailwind pierde detalles (sombras neón, gradientes, `clip-path`, `::before`) | Valores arbitrarios (`shadow-[…]`, `bg-[linear-gradient(…)]`) y variantes `before:`; comparación visual del paso 7 a 1440 y 375 px. |
| JSX muy cargado de utilidades, difícil de mantener | Extraer componentes pequeños por bloque (feature card, tick row, top row, FAQ) dentro de `components/home/`. |
| Nombres de animación chocan con los de Tailwind (`animate-bounce`, `animate-pulse`) | Tokens con nombre propio: `silo-float`, `scroll-hint`, `tick-in`. |
| `styles.css` de home-about difiere de la versión portada en reglas compartidas (nav, btn) | Diferencias en compartidas se corrigen con utilidades Tailwind tras comparación visual. |
| Contenido reveal queda oculto si el observer no corre | Estado inicial `idle` visible; solo se oculta tras montar; `motion-reduce:` fuerza visible sin transición. |
| `app/juegos/page.tsx` junto a `app/juegos/[id]` | Rutas compatibles en App Router; verificado con `npm run build` en paso 1. |
| `toLocaleString("es-ES")` distinto servidor/cliente | Landing es Server Component; el texto se genera solo en servidor. |

## Lo que **no** está en este spec

- Página Acerca de + Contacto.
- Abrir `/acceso` en CREAR CUENTA desde los CTAs.
- Datos reales de actividad, top jugadores y stats.
- Gamepad y variantes de tema de la plantilla.

Cada uno, si llega, va en su propio spec.
