# McLaren 750S — Interactive Editorial Landing Page

<p align="center">
  <a href="#-español"><strong>🇪🇸 Español</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#-english"><strong>🇬🇧 English</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=070606" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=ffffff" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=ffffff" alt="Vite 8" />
  <img src="https://img.shields.io/badge/GSAP-3%20%2B%20ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=070606" alt="GSAP 3" />
  <img src="https://img.shields.io/badge/i18n-ES%20%7C%20EN-FF6A00?style=flat-square" alt="Bilingual ES / EN" />
</p>

![McLaren 750S Landing Page](./screeshoot.png)

---

<a id="-español"></a>

## 🇪🇸 Español

### Descripción general

Landing page promocional interactiva de estética **editorial dark/luxury** dedicada al **McLaren 750S**, desarrollada como pieza de portafolio front-end con **React 19**, **TypeScript**, **Vite 8** y **GSAP 3 (`@gsap/react` + `ScrollTrigger`)**.

El proyecto combina composición **2.5D por capas**, coreografías cinematográficas de texto e interfaz, transiciones aceleradas por GPU a **60 fps**, modales nativos con glassmorphism, enrutamiento SPA para páginas de confirmación y textos legales, internacionalización completa (**Español / Inglés**) y medidas de endurecimiento de privacidad y protección de activos multimedia.

> **Aviso de portafolio:** Este proyecto es una demostración técnica y de diseño UI/UX creada únicamente con fines de portafolio personal. No tiene afiliación comercial ni oficial con McLaren Automotive Limited y no procesa ventas ni almacena datos personales.

---

### Secciones y experiencia visual

1. **Navegación (`Navbar`) y Menú Responsive Full-Screen**
   - Cabecera fija que se compacta en una barra *sticky* delgada con acabado oscuro traslúcido al hacer scroll y se oculta suavemente hacia arriba al llegar a la sección final (`#finale-section`), donde se replican las mismas opciones en el footer.
   - Microtransiciones *hover* con iluminación naranja McLaren y texto en blanco puro.
   - Botón *toggle* de 3 líneas (sin círculo) que se transforma en `X` y despliega un menú de pantalla completa (`100vw × 100dvh`) con el emblema naranja de McLaren en el fondo con opacidad.
   - Coreografía simétrica con GSAP: al abrir, el panel se despliega y las opciones entran de arriba hacia abajo (de derecha a izquierda) junto al CTA; al cerrar, las opciones salen de abajo hacia arriba (de izquierda a derecha) antes de recoger el panel.

2. **Hero (`#hero-section`)**
   - Fondo de video en bucle a pantalla completa (`/webm/loop-hero.webm`) con pausa automática fuera de viewport para eficiencia energética.
   - Coreografía de entrada en 5 fases:
     1. Apertura de escena de oscuro a claro.
     2. Descenso secuencial de los elementos del header y trazado animado de la línea divisora `<hr>`.
     3. Decodificación de titulares letra por letra (`A → Z`) con estructura *zero-CLS* y aparición de párrafo estilo máquina de escribir con cursor naranja.
     4. Entrada rápida del CTA principal de izquierda a derecha.
     5. Aparición escalonada de abajo hacia arriba de las métricas (`750 PS`, `2.8 s`, `332 km/h`) y el indicador de scroll.

3. **Diseño Icónico (`#design-section`)**
   - Escena 2.5D compuesta por 4 capas WebP registradas al píxel (`background`, `shadow-smoke`, `reflex` y `car`) con velocidades de *parallax* diferenciadas mediante `ScrollTrigger` (`scrub`) y coreografía editorial sincronizada.

4. **Tecnología Avanzada (`#tech-section`)**
   - Banda panorámica esbelta del habitáculo (`section-tech.webp`) con efecto de profundidad en scroll y coreografía tipográfica y de CTA coherente con el Hero.

5. **Galería Fotográfica (`#gallery-section`)**
   - Carrusel fotográfico a pantalla completa integrado directamente como fondo, alternando automáticamente entre 6 fotografías en alta resolución (`picture-1.webp` a `picture-6.webp`) con efecto de barrido horizontal impulsado por GSAP.
   - Flechas de navegación e indicadores tipo píldora en la zona inferior izquierda, y titular destacado `<h2>` + contador dinámico por fotografía en la zona inferior derecha.
   - Aparición exclusiva en estilo *fade-in* para su cabecera editorial.

6. **En Nuestro Concesionario (`#dealership-section`)**
   - Escena arquitectónica nocturna de perfil estilizado con 3 capas sincronizadas (`original`, `reflex`, `shadow`), coreografía editorial completa y CTA que despliega el modal para agendar una cita.

7. **Sección Final + Footer Integrado (`#finale-section`)**
   - El CTA final y el `Footer` comparten un mismo escenario de 6 capas de profundidad (`mask-1.webp` a `mask-6.webp`).
   - Efecto **3D interactivo al mover el cursor** (`gsap.quickTo` con perspectiva `1200px` en ejes `x`, `y`, `rotationX` y `rotationY` por capa; desactivado automáticamente en punteros táctiles).
   - Footer con navegación sincronizada con el header, redes sociales, enlaces a páginas legales y selector de idioma en vivo (`ES / EN`).

---

### Modales, Subpáginas e Internacionalización

- **Modales de Reserva (`BookingModal`)**:
  - Construidos sobre el elemento nativo `<dialog>` con acabado *glassmorphism*, borde naranja claro de `3px` y el emblema de McLaren centrado con opacidad en el fondo.
  - Dos flujos diferenciados: **Agendar una cita** (desde Concesionario) y **Solicitar Prueba de Manejo** (desde el CTA final y Navbar).
  - Posicionamiento fijo sin saltos de scroll (`overscroll-behavior: contain` y preservación de posición) y cierre accesible mediante `Esc`, clic exterior o botón de cierre.
- **Página de Agradecimiento (`/gracias`)**:
  - Incluye el header, una sección central con fondo negro de profundidad y el emblema naranja de McLaren iluminado en el centro, resumen efímero de la solicitud y el footer.
- **Páginas Legales (`/terminos` y `/privacidad`)**:
  - Documentación estándar de portafolio que aclara la naturaleza demostrativa del proyecto y la ausencia de recolección de datos.
- **Idioma en vivo (`ES` por defecto / `EN`)**:
  - Traducción instantánea de toda la interfaz (secciones, navegación, modales, Thank You Page, páginas legales, `<html lang>` y `document.title`) gestionada en memoria mediante React Context sin cookies ni `localStorage`.

---

### Rendimiento, Accesibilidad y Seguridad

- **60 fps y arquitectura React + GSAP**: Registro centralizado en `src/lib/gsap.ts`, uso estricto del hook oficial `useGSAP()` con `scope` y limpieza automática (compatible con React StrictMode), animando únicamente `transform` y `opacity`/`autoAlpha`.
- **Movimiento reducido**: Soporte para `prefers-reduced-motion: reduce` en animaciones de scroll, decodificación, carrusel, efecto 3D y menú móvil.
- **Protección de medios y privacidad de formularios**:
  - `src/lib/security.ts` bloquea menú contextual en contenedores multimedia, arrastre de imágenes/video y atajos `Ctrl/Cmd + S/U`; el video usa `controlsList="nodownload"` y `disablePictureInPicture`.
  - Formularios con `autoComplete="off"`, `data-lpignore="true"` y limpieza inmediata de memoria al cerrar, enviar, desmontar o abandonar la página (`pagehide`) sin persistencia local ni envío de PII.
  - Cabeceras HTTP de seguridad en `vite.config.ts` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy` y `Cross-Origin-Resource-Policy: same-origin`).

---

### Stack Tecnológico

| Tecnología | Uso principal |
| --- | --- |
| **React 19** (`19.3.1`) | Arquitectura de componentes, estado e internacionalización |
| **TypeScript** (`~6.0.3`) | Tipado estricto en componentes, traducciones y rutas |
| **Vite 8** (`8.4.5`) | Entorno de desarrollo rápido, build de producción y cabeceras de seguridad |
| **GSAP 3** (`3.15.1`) + **`@gsap/react`** (`2.1.2`) | Coreografías, `ScrollTrigger`, `gsap.quickTo` y limpieza automática |
| **CSS Modular + Custom Properties** | Tokens de diseño (`tokens.css`), tipografía fluida `clamp()`, Grid y glassmorphism |
| **ESLint 10** (`10.17.0`) | Linting estricto con reglas de TypeScript y React Hooks |

---

### Estructura del Proyecto

```text
mclaren-landing-page/
├── index.html                          # SEO, Open Graph, JSON-LD, fuentes y favicon SVG
├── vite.config.ts                      # Configuración de Vite y cabeceras HTTP de seguridad
├── screeshoot.png                      # Captura principal de la landing page
├── public/
│   ├── favicon.svg                     # Speedmark naranja de McLaren
│   ├── webm/loop-hero.webm             # Video loop del Hero
│   ├── section-diseno/                 # 4 capas WebP (Diseño Icónico)
│   ├── section-tech/                   # Escena WebP del habitáculo (Tecnología)
│   ├── galery/                         # 6 fotografías WebP del carrusel de fondo
│   ├── section-concesionario/          # Capas WebP del concesionario
│   └── section-footer/                 # 6 capas WebP compartidas (CTA Final + Footer)
└── src/
    ├── App.tsx                         # Orquestador de vistas (/, /gracias, /terminos, /privacidad) y modales
    ├── main.tsx                        # Punto de entrada + protección de medios + LanguageProvider
    ├── index.css                       # Estilos globales, CTA unificado .pill-cta y protección visual
    ├── styles/tokens.css               # Paleta dark/luxury, escalas fluidas clamp() y espaciado
    ├── lib/
    │   ├── gsap.ts                     # Registro único de GSAP, useGSAP y ScrollTrigger
    │   └── security.ts                 # Protección frente a extracción directa de medios
    ├── i18n/
    │   ├── translations.ts             # Diccionario completo ES / EN
    │   ├── languageContext.ts          # Contexto y hook useLanguage()
    │   └── LanguageProvider.tsx        # Proveedor de idioma y sincronización de <html lang> / <title>
    ├── data/navigation.ts              # Metadatos de anclas de sección
    ├── components/
    │   ├── McLarenLogo/                # Logotipo oficial SVG (wordmark + speedmark)
    │   ├── Navbar/                     # Cabecera sticky, auto-hide y menú responsive full-screen
    │   ├── Footer/                     # Footer integrado con selector de idioma ES / EN
    │   └── BookingModal/               # Modal nativo <dialog> glassmorphism (Cita / Prueba de manejo)
    ├── sections/
    │   ├── HeroSection/                # Hero con video loop y coreografía en 5 etapas
    │   ├── DesignSection/              # Diseño Icónico 2.5D de 4 capas
    │   ├── TechSection/                # Tecnología Avanzada panorámica
    │   ├── GallerySection/             # Carrusel fotográfico de fondo (6 fotos + h2 por foto)
    │   ├── DealershipSection/          # Concesionario 2.5D de 3 capas
    │   └── FinalCtaSection/            # Escena final de 6 capas con parallax 3D al cursor + Footer
    └── pages/
        ├── ThankYouPage/               # Página /gracias con emblema naranja McLaren
        └── LegalPage/                  # Páginas /terminos y /privacidad de portafolio
```

---

### Instalación y Comandos

Requiere **Node.js 20+** y **npm**.

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd mclaren-landing-page

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

| Script | Descripción |
| --- | --- |
| `npm run dev` | Levanta el servidor local de desarrollo con Vite HMR |
| `npm run build` | Ejecuta la verificación de tipos (`tsc -b`) y genera el bundle de producción en `dist/` |
| `npm run preview` | Previsualiza localmente el build de producción con las cabeceras de seguridad activas |
| `npm run lint` | Ejecuta ESLint sobre todo el proyecto |

---

<a id="-english"></a>

## 🇬🇧 English

### Overview

An interactive **dark/luxury editorial** promotional landing page dedicated to the **McLaren 750S**, crafted as a front-end portfolio showcase with **React 19**, **TypeScript**, **Vite 8**, and **GSAP 3 (`@gsap/react` + `ScrollTrigger`)**.

The project combines **2.5D multi-layer compositing**, cinematic text and UI choreography, **60 fps** GPU-accelerated motion, native glassmorphism modals, SPA routing for confirmation and legal pages, full live internationalization (**Spanish / English**), and privacy/media protection hardening.

> **Portfolio Disclaimer:** This project is an independent front-end engineering and UI/UX showcase created strictly for portfolio demonstration. It is not affiliated with or endorsed by McLaren Automotive Limited, does not process commercial sales, and does not store personal user data.

---

### Sections & Visual Experience

1. **Navigation (`Navbar`) & Full-Screen Responsive Drawer**
   - Fixed header that slims down into a translucent dark sticky bar on scroll and smoothly retracts upward upon reaching the final section (`#finale-section`), where the exact same links appear inside the Footer.
   - Orange-glow hover micro-transitions with crisp white typography.
   - Clean 3-line toggle button (no circle) that morphs into an `X` and unfolds a `100vw × 100dvh` full-screen drawer featuring a translucent Papaya Orange McLaren emblem watermark in the background.
   - Symmetric GSAP choreography: on open, the drawer expands and navigation links cascade top-to-bottom (right-to-left) with the CTA below; on close, items glide out bottom-to-top (left-to-right) before the panel retracts.

2. **Hero (`#hero-section`)**
   - Full-bleed looping WebM background video (`/webm/loop-hero.webm`) with automatic off-screen pause to conserve resources.
   - 5-stage launch choreography:
     1. Dark-to-light stage curtain reveal.
     2. Sequential top-to-bottom Navbar entrance followed by a left-to-right animated `<hr>` rule.
     3. Letter-by-letter (`A → Z`) zero-CLS headline decode and typewriter paragraph reveal with an orange caret.
     4. Fast left-to-right entrance for the primary CTA.
     5. Staggered bottom-to-top reveal for key performance metrics (`750 PS`, `2.8 s`, `332 km/h`) and scroll cue.

3. **Iconic Design (`#design-section`)**
   - 2.5D wind-tunnel scene built from 4 pixel-registered WebP layers (`background`, `shadow-smoke`, `reflex`, `car`) with differentiated `ScrollTrigger` (`scrub`) parallax speeds and synchronized editorial choreography.

4. **Advanced Technology (`#tech-section`)**
   - Slim panoramic cockpit band (`section-tech.webp`) with scroll-driven depth parallax and matching editorial headline/CTA choreography.

5. **Photography Gallery (`#gallery-section`)**
   - Full-bleed background photography carousel automatically cycling through 6 high-resolution WebP frames (`picture-1.webp` through `picture-6.webp`) with GSAP horizontal slide-pass transitions.
   - Bottom-left navigation arrows and pill progress markers, paired with a bottom-right highlight `<h2>` title and frame counter for each photograph.
   - Dedicated fade-in editorial header reveal.

6. **At Our Dealership (`#dealership-section`)**
   - Slim twilight architectural showroom composed of 3 synchronized depth layers (`original`, `reflex`, `shadow`), full editorial choreography, and a CTA that opens the Appointment booking modal.

7. **Final CTA + Integrated Footer (`#finale-section`)**
   - The final CTA section and `Footer` share a unified 6-layer depth stage (`mask-1.webp` through `mask-6.webp`).
   - Interactive **3D cursor parallax** (`gsap.quickTo` with `1200px` perspective across `x`, `y`, `rotationX`, and `rotationY` per layer; automatically disabled for touch pointers).
   - Footer featuring the exact same navigation links as the header, social links, legal page routes, and a live `ES / EN` language switcher.

---

### Modals, Subpages & Internationalization

- **Booking Modals (`BookingModal`)**:
  - Built on the native `<dialog>` element with a glassmorphism surface, `3px` light-orange border, and a centered translucent McLaren speedmark emblem watermark.
  - Supports two flows: **Schedule an Appointment** (from Dealership) and **Book a Test Drive** (from Final CTA and Navbar).
  - Fixed viewport centering with zero page-scroll jump (`overscroll-behavior: contain` + scroll position preservation) and accessible dismissal via `Esc`, backdrop click, or close button.
- **Thank You Page (`/gracias`)**:
  - Features the Navbar, a deep-black central stage with a centered glowing Papaya Orange McLaren emblem, an ephemeral request summary, and the Footer.
- **Legal Pages (`/terminos` & `/privacidad`)**:
  - Standard portfolio Terms & Conditions and Privacy Policy clearly stating the non-commercial showcase nature of the site.
- **Live Bilingual Switcher (`ES` default / `EN`)**:
  - Instant translation across every section, navigation item, modal, Thank You page, legal page, `<html lang>`, and `document.title`, kept strictly in memory via React Context with zero cookies or `localStorage`.

---

### Performance, Accessibility & Security

- **60 fps React + GSAP Architecture**: Single plugin registration in `src/lib/gsap.ts`, official `useGSAP()` hook with scoped cleanup (React StrictMode safe), animating only GPU-composited properties (`transform`, `opacity`/`autoAlpha`).
- **Reduced Motion**: Honors `prefers-reduced-motion: reduce` across scroll parallax, text decode, carousel transitions, 3D cursor depth, and mobile menu choreography.
- **Media Protection & Zero-Persistence Forms**:
  - `src/lib/security.ts` blocks context menus on media containers, image/video dragging, and `Ctrl/Cmd + S/U` shortcuts; the Hero video enforces `controlsList="nodownload"` and `disablePictureInPicture`.
  - Forms enforce `autoComplete="off"`, `data-lpignore="true"`, and immediate state wipe on close, submit, unmount, or `pagehide`, ensuring no personal data is persisted locally or transmitted.
  - Security HTTP headers configured in `vite.config.ts` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, `Cross-Origin-Resource-Policy: same-origin`).

---

### Tech Stack

| Technology | Role |
| --- | --- |
| **React 19** (`19.3.1`) | Component architecture, state management, and i18n context |
| **TypeScript** (`~6.0.3`) | Strict typing across components, translations, and SPA routes |
| **Vite 8** (`8.4.5`) | Fast dev server, production bundling, and HTTP security headers |
| **GSAP 3** (`3.15.1`) + **`@gsap/react`** (`2.1.2`) | Motion choreography, `ScrollTrigger`, `gsap.quickTo`, and scoped cleanup |
| **Modular CSS + Custom Properties** | Design tokens (`tokens.css`), fluid `clamp()` scale, CSS Grid, and glassmorphism |
| **ESLint 10** (`10.17.0`) | Strict TypeScript & React Hooks linting |

---

### Project Structure

```text
mclaren-landing-page/
├── index.html                          # SEO metadata, Open Graph, JSON-LD, fonts, SVG favicon
├── vite.config.ts                      # Vite config & HTTP security headers
├── screeshoot.png                      # Main landing page screenshot
├── public/
│   ├── favicon.svg                     # Papaya Orange McLaren speedmark
│   ├── webm/loop-hero.webm             # Hero looping background video
│   ├── section-diseno/                 # 4 WebP layers (Iconic Design)
│   ├── section-tech/                   # Panoramic cockpit WebP (Technology)
│   ├── galery/                         # 6 high-res WebP photos (Background Gallery)
│   ├── section-concesionario/          # Dealership showroom WebP layers
│   └── section-footer/                 # 6 shared WebP layers (Final CTA + Footer)
└── src/
    ├── App.tsx                         # SPA view router (/, /gracias, /terminos, /privacidad) & modal controller
    ├── main.tsx                        # Entry point + media protection + LanguageProvider
    ├── index.css                       # Global styles, unified .pill-cta, media guard CSS
    ├── styles/tokens.css               # Dark/luxury color tokens, fluid clamp() scale & spacing
    ├── lib/
    │   ├── gsap.ts                     # Centralized GSAP, useGSAP & ScrollTrigger registration
    │   └── security.ts                 # Client-side media extraction deterrents
    ├── i18n/
    │   ├── translations.ts             # Complete ES / EN dictionary
    │   ├── languageContext.ts          # Context & useLanguage() hook
    │   └── LanguageProvider.tsx        # Language state & <html lang> / <title> sync
    ├── data/navigation.ts              # Section anchor metadata
    ├── components/
    │   ├── McLarenLogo/                # Official vector SVG wordmark + speedmark
    │   ├── Navbar/                     # Sticky auto-hiding header & full-screen responsive drawer
    │   ├── Footer/                     # Integrated footer with ES / EN language selector
    │   └── BookingModal/               # Native glassmorphism <dialog> (Appointment / Test Drive)
    ├── sections/
    │   ├── HeroSection/                # Looping video Hero with 5-stage choreography
    │   ├── DesignSection/              # 4-layer 2.5D Iconic Design band
    │   ├── TechSection/                # Slim panoramic Technology band
    │   ├── GallerySection/             # Full-bleed 6-photo background carousel with per-photo h2
    │   ├── DealershipSection/          # 3-layer 2.5D Dealership showroom
    │   └── FinalCtaSection/            # 6-layer Finale with 3D cursor parallax + integrated Footer
    └── pages/
        ├── ThankYouPage/               # /gracias confirmation page with orange McLaren emblem
        └── LegalPage/                  # Portfolio /terminos & /privacidad pages
```

---

### Getting Started & Scripts

Requires **Node.js 20+** and **npm**.

```bash
# 1. Clone the repository
git clone <repository-url>
cd mclaren-landing-page

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the local Vite development server with HMR |
| `npm run build` | Runs TypeScript project checks (`tsc -b`) and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production build locally with security headers enabled |
| `npm run lint` | Runs ESLint across the codebase |
