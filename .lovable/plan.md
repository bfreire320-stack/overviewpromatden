# Diente flotante cinemático con scroll

Agregar un elemento decorativo de diente premium que acompaña al usuario mientras hace scroll por toda la página, con estética Apple/médico de alta gama.

## Resultado visual

- Ilustración minimalista de un diente con apariencia glassmorphism: tonos blancos y azul muy claro, gradiente sutil, sombra suave y leve transparencia.
- Glow tenue cian detrás del diente para profundidad.
- Posición fija en pantalla, esquina derecha-media (desktop) / esquina inferior derecha pequeña (mobile), nunca tapando texto ni CTAs.
- Tamaño contenido: ~140px desktop, ~70px mobile, opacidad ~0.55.

```text
┌──────────────────────────────┐
│  contenido                   │
│                              │
│                       ░▓░   │ ← diente flotante
│  contenido                   │
└──────────────────────────────┘
```

## Comportamiento de animación

- Float idle: oscilación vertical lenta (~6s loop, ±10px) + rotación sutil (±4°).
- Parallax de scroll: traslación vertical adicional proporcional al scrollY con `transform: translate3d` y easing por `lerp` en `requestAnimationFrame` (suavizado, no salta).
- Parallax de mouse (solo desktop, fine pointer): leve desplazamiento (±8px) hacia el cursor con lerp.
- Opacidad por sección: fade a 0 sobre el formulario de contacto y el footer (via IntersectionObserver) para no estorbar.
- `prefers-reduced-motion`: desactiva parallax/float, deja el diente estático con opacidad reducida.
- `pointer-events: none` para que nunca bloquee interacción.

## Cambios en código

- `src/components/FloatingTooth.tsx` (nuevo): componente cliente que renderiza un SVG inline de un diente estilizado con gradientes (white → light blue), filtro `backdrop-blur` y `drop-shadow`. Maneja scroll/mouse/IO con un solo `requestAnimationFrame` loop.
- `src/routes/__root.tsx`: montar `<FloatingTooth />` dentro de `RootComponent`, fuera del `<Outlet />`, para que persista globalmente.
- `src/styles.css`: agregar keyframes `tooth-float` y utilidad opcional `.glass-tooth` (background blur + border sutil) si hace falta.

## Detalles técnicos

- SVG vectorial inline (sin assets externos) para nitidez y peso mínimo.
- Un único `rAF` loop combina scroll offset + mouse offset + float idle.
- `will-change: transform, opacity`; `z-index: 40` (debajo del FAB de WhatsApp que usa z-50).
- Responsive: tamaño y posición vía clases Tailwind con breakpoint `md:`.
- Tokens semánticos del design system (`--cyan`, `--primary`) para el gradiente y glow.
