import { useEffect, useRef } from "react";
import toothImg from "@/assets/tooth-3d.png";

/**
 * FloatingTooth — premium 3D glass tooth that rotates with scroll
 * and drifts with mouse/idle motion. Apple-style, non-interactive.
 */
export function FloatingTooth() {
  const ref = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let scrollY = window.scrollY;
    let targetScroll = scrollY;
    let mx = 0, my = 0;
    let tmx = 0, tmy = 0;
    let opacity = 0.7;
    let targetOpacity = 0.7;
    let raf = 0;
    const start = performance.now();

    const onScroll = () => { targetScroll = window.scrollY; };
    const onMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      tmx = ((e.clientX - cx) / cx) * 10;
      tmy = ((e.clientY - cy) / cy) * 10;
    };

    const fadeTargets = document.querySelectorAll<HTMLElement>(
      "#contacto, footer, [data-tooth-hide]"
    );
    const io = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        targetOpacity = anyVisible ? 0 : 0.7;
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
      const floatY = Math.sin(t * 0.9) * 10;
      const parallax = scrollY * 0.05;
      // Scroll-driven 360° rotation: ~one full turn per 1400px
      const scrollRot = (scrollY / 1400) * 360;
      // Subtle idle drift on rotation
      const idleRot = Math.sin(t * 0.4) * 6;

      el.style.transform = `translate3d(${mx}px, ${floatY - parallax + my}px, 0)`;
      el.style.opacity = String(opacity);
      inner.style.transform = `rotate(${scrollRot + idleRot}deg)`;

      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      el.style.opacity = "0.45";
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
      className="pointer-events-none fixed right-2 top-1/2 z-40 hidden -translate-y-1/2 will-change-[transform,opacity] sm:block md:right-6"
      style={{ opacity: 0.7 }}
    >
      <div className="relative">
        {/* Soft cyan glow */}
        <div
          className="absolute inset-0 -z-10 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--cyan) 60%, transparent) 0%, transparent 70%)",
          }}
        />
        <div
          ref={innerRef}
          className="will-change-transform"
          style={{ transformOrigin: "50% 50%" }}
        >
          <img
            src={toothImg}
            alt=""
            draggable={false}
            className="h-[120px] w-[120px] select-none md:h-[170px] md:w-[170px]"
            style={{
              filter:
                "drop-shadow(0 24px 36px rgba(34,140,210,0.28)) drop-shadow(0 4px 12px rgba(255,255,255,0.4))",
            }}
          />
        </div>
      </div>
    </div>
  );
}
