# Galería cinematográfica auto-play

Reemplazar la cuadrícula estática de "Clínicas e instalaciones reales" por un carrusel horizontal premium, auto-reproducido, de movimiento continuo y estilo Apple/Tesla.

## Resultado visual

- Una franja horizontal de imágenes grandes con esquinas redondeadas, sombras suaves y márgenes generosos.
- Movimiento continuo de derecha a izquierda (marquee infinito sin saltos).
- Cards de aspecto consistente (4:3) con hover zoom sutil y leve elevación.
- Watermark del logo Promatden en cada imagen (se mantiene el actual).
- Máscaras de degradado (fade) en los bordes izquierdo y derecho para efecto cinematográfico.
- Pausa al pasar el cursor; arrastre/swipe en móvil; flechas opcionales discretas.
- Encabezado: kicker "Galería" + título "Clínicas e instalaciones reales" + subtítulo solicitado.
- Botones de Instagram y Facebook mantenidos debajo del carrusel, estilo pill elegante.

```text
┌────────────────────────────────────────────────────────────┐
│  ░░░ [img] [img] [img] [img] [img] [img] [img] [img] ░░░  │  ← scroll infinito
└────────────────────────────────────────────────────────────┘
            [ Instagram ]   [ Facebook ]
```

## Cambios en código

- `src/components/MarqueeGallery.tsx` (nuevo): componente cliente que duplica el array de imágenes para loop perfecto, usa `transform: translateX` animado con `requestAnimationFrame` (velocidad constante, pausa en hover, soporte de drag/swipe con inercia ligera), aplica máscaras laterales con `mask-image`, y mantiene el watermark del logo sobre cada slide.
- `src/routes/index.tsx`: reemplazar el bloque actual `gallery.map(...)` (grid `auto-rows-[220px]`) por `<MarqueeGallery images={gallery} />`. Conservar el header (kicker, título, subtítulo) y los CTAs sociales debajo.
- `src/styles.css`: agregar utilidades `.mask-fade-x` (gradiente lateral) y, si hace falta, una animación CSS de respaldo `@keyframes marquee` para fallback sin JS.

## Detalles técnicos

- Velocidad: ~40-60 px/s, ajustable por prop.
- Loop sin salto: render `[...images, ...images]` y reset de offset cuando se cruza el ancho del primer set.
- Accesibilidad: `aria-roledescription="carousel"`, `prefers-reduced-motion` desactiva el autoplay.
- Mobile: cards a ~75vw de ancho, desktop a ~28-32vw, gap 20-28px.
- Watermark idéntico al actual (logo invertido, opacity 40, esquina inferior derecha).
