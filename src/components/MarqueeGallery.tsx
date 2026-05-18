import { useEffect, useRef, useState } from "react";
import logo from "@/assets/logo-promatden.png";

export function MarqueeGallery({
  images,
  speed = 50,
}: {
  images: { img: string }[];
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);
  const dragRef = useRef<{ active: boolean; startX: number; startOffset: number }>({
    active: false,
    startX: 0,
    startOffset: 0,
  });

  // Duplicate for seamless loop
  const items = [...images, ...images];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const track = trackRef.current;
    if (!track) return;

    const tick = (ts: number) => {
      if (lastTsRef.current == null) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      if (!paused && !dragRef.current.active) {
        const halfWidth = track.scrollWidth / 2;
        offsetRef.current -= speed * dt;
        if (-offsetRef.current >= halfWidth) {
          offsetRef.current += halfWidth;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTsRef.current = null;
    };
  }, [paused, speed, images.length]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: offsetRef.current,
    };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    offsetRef.current = dragRef.current.startOffset + dx;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (-offsetRef.current >= halfWidth) offsetRef.current += halfWidth;
    if (offsetRef.current > 0) offsetRef.current -= halfWidth;
    trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };
  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      className="relative overflow-hidden mask-fade-x cursor-grab active:cursor-grabbing select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      aria-roledescription="carousel"
      aria-label="Galería de clínicas e instalaciones"
    >
      <div
        ref={trackRef}
        className="flex gap-5 md:gap-7 will-change-transform"
        style={{ width: "max-content" }}
      >
        {items.map((g, i) => (
          <div
            key={i}
            className="group relative shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[30vw] xl:w-[26vw] aspect-[4/3] overflow-hidden rounded-3xl shadow-card bg-muted"
          >
            <img
              src={g.img}
              alt=""
              draggable={false}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img
              src={logo}
              alt=""
              aria-hidden
              draggable={false}
              className="pointer-events-none absolute bottom-4 right-4 h-7 md:h-9 w-auto opacity-40 brightness-0 invert select-none drop-shadow"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
