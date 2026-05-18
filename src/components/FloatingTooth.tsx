import { useEffect, useRef } from "react";

/**
 * FloatingTooth — premium glassmorphism tooth that drifts with scroll/mouse.
 * Apple-style: subtle, lightweight, non-interactive.
 */
export function FloatingTooth() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let scrollY = window.scrollY;
    let targetScroll = scrollY;
    let mx = 0, my = 0;
    let tmx = 0, tmy = 0;
    let opacity = 0.55;
    let targetOpacity = 0.55;
    let raf = 0;
    const start = performance.now();

    const onScroll = () => { targetScroll = window.scrollY; };
    const onMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      tmx = ((e.clientX - cx) / cx) * 8;
      tmy = ((e.clientY - cy) / cy) * 8;
    };

    // Fade out near footer / contact form
    const fadeTargets = document.querySelectorAll<HTMLElement>(
      "#contacto, footer, [data-tooth-hide]"
    );
    const io = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        targetOpacity = anyVisible ? 0 : 0.55;
      },
      { threshold: 0.15 }
    );
    fadeTargets.forEach((t) => io.observe(t));

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = (now: number) => {
      scrollY = lerp(scrollY, targetScroll, 0.08);
      mx = lerp(mx, tmx, 0.06);
      my = lerp(my, tmy, 0.06);
      opacity = lerp(opacity, targetOpacity, 0.06);

      const t = (now - start) / 1000;
      const floatY = Math.sin(t * 1.0) * 10;
      const floatRot = Math.sin(t * 0.6) * 4;
      const parallax = scrollY * 0.06;

      el.style.transform = `translate3d(${mx}px, ${floatY - parallax + my}px, 0) rotate(${floatRot}deg)`;
      el.style.opacity = String(opacity);

      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      el.style.opacity = "0.35";
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      if (fine) window.addEventListener("mousemove", onMouse, { passive: true });
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 will-change-[transform,opacity] sm:block"
      style={{ opacity: 0.55 }}
    >
      <div className="relative">
        {/* Soft cyan glow */}
        <div
          className="absolute inset-0 -z-10 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--cyan) 55%, transparent) 0%, transparent 70%)",
          }}
        />
        <svg
          width="140"
          height="140"
          viewBox="0 0 200 200"
          className="drop-shadow-[0_20px_40px_rgba(34,140,210,0.25)] md:h-[140px] md:w-[140px]"
          style={{ width: 110, height: 110 }}
        >
          <defs>
            <linearGradient id="toothGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#e6f4fb" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#b8def0" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="toothShine" x1="20%" y1="0%" x2="60%" y2="60%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter id="toothBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0.4" />
            </filter>
          </defs>
          {/* Stylized molar silhouette */}
          <path
            d="M100 22
               C 138 22, 162 46, 162 84
               C 162 108, 154 124, 146 140
               C 140 154, 138 172, 128 180
               C 120 186, 112 178, 108 162
               C 105 150, 102 142, 100 142
               C 98 142, 95 150, 92 162
               C 88 178, 80 186, 72 180
               C 62 172, 60 154, 54 140
               C 46 124, 38 108, 38 84
               C 38 46, 62 22, 100 22 Z"
            fill="url(#toothGrad)"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="1"
            filter="url(#toothBlur)"
          />
          {/* Glass highlight */}
          <path
            d="M70 48
               C 82 38, 100 36, 112 42
               C 104 46, 92 52, 84 62
               C 78 70, 74 78, 72 86
               C 66 74, 64 60, 70 48 Z"
            fill="url(#toothShine)"
          />
        </svg>
      </div>
    </div>
  );
}
