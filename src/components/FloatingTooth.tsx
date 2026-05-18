import { useEffect, useRef } from "react";
import toothImg from "@/assets/tooth-3d.png";

/**
 * FloatingTooth — premium cinematic 3D tooth element.
 * Rotates with scroll, floats idly, drifts with mouse.
 * Apple-style medical technology aesthetic.
 */
export function FloatingTooth() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    const trail = trailRef.current;
    if (!wrapper || !inner || !trail) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;

    let scrollY = window.scrollY;
    let targetScroll = scrollY;
    let mx = 0,
      my = 0;
    let tmx = 0,
      tmy = 0;
    let opacity = 0.55;
    let targetOpacity = 0.55;
    let raf = 0;
    const start = performance.now();

    const onScroll = () => {
      targetScroll = window.scrollY;
    };

    const onMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      tmx = ((e.clientX - cx) / cx) * 12;
      tmy = ((e.clientY - cy) / cy) * 12;
    };

    // Fade out near contact form and footer
    const fadeTargets = document.querySelectorAll<HTMLElement>(
      "#contacto, footer, [data-tooth-hide]"
    );
    const io = new IntersectionObserver(
      (entries) => {
        const anyVisible = entries.some((e) => e.isIntersecting);
        targetOpacity = anyVisible ? 0.15 : 0.55;
      },
      { threshold: 0.1 }
    );
    fadeTargets.forEach((t) => io.observe(t));

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;

      scrollY = lerp(scrollY, targetScroll, 0.07);
      mx = lerp(mx, tmx, 0.05);
      my = lerp(my, tmy, 0.05);
      opacity = lerp(opacity, targetOpacity, 0.05);

      // Idle float
      const floatY = Math.sin(elapsed * 0.7) * 12;
      const floatX = Math.cos(elapsed * 0.5) * 4;

      // Scroll parallax: moves opposite to scroll for depth
      const parallaxY = scrollY * 0.04;

      // Scroll-driven 360° rotation — smoother, cinematic
      const scrollRot = (scrollY / 1200) * 360;
      const idleRot = Math.sin(elapsed * 0.35) * 5;
      const totalRot = scrollRot + idleRot;

      // Trail lags slightly behind for motion blur feel
      const trailRot = totalRot - 8;
      const trailOpacity = Math.max(0, opacity * 0.25 - Math.abs(scrollRot % 360) / 2000);

      wrapper.style.transform = `translate3d(${floatX + mx}px, ${floatY - parallaxY + my}px, 0)`;
      wrapper.style.opacity = String(opacity);

      inner.style.transform = `rotate(${totalRot}deg)`;

      trail.style.transform = `rotate(${trailRot}deg) scale(0.92)`;
      trail.style.opacity = String(trailOpacity);

      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      wrapper.style.opacity = "0.35";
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
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed bottom-8 right-4 z-40 will-change-[transform,opacity] md:bottom-10 md:right-8 lg:bottom-14 lg:right-10"
      style={{ opacity: 0.55 }}
    >
      {/* Glassmorphism backdrop container */}
      <div className="relative flex items-center justify-center">
        {/* Ambient glow */}
        <div
          className="absolute -inset-8 -z-20 rounded-full blur-[60px] md:blur-[80px]"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--cyan) 35%, transparent) 0%, transparent 65%)",
          }}
        />

        {/* Blur trail — lags behind for motion feel */}
        <div
          ref={trailRef}
          className="absolute inset-0 -z-10 will-change-transform"
          style={{ transformOrigin: "50% 50%" }}
        >
          <img
            src={toothImg}
            alt=""
            draggable={false}
            className="h-[70px] w-[70px] select-none opacity-40 blur-[3px] md:h-[100px] md:w-[100px] lg:h-[130px] lg:w-[130px]"
          />
        </div>

        {/* Main tooth */}
        <div
          ref={innerRef}
          className="will-change-transform"
          style={{ transformOrigin: "50% 50%" }}
        >
          <img
            src={toothImg}
            alt=""
            draggable={false}
            className="h-[70px] w-[70px] select-none md:h-[100px] md:w-[100px] lg:h-[130px] lg:w-[130px]"
            style={{
              filter:
                "drop-shadow(0 20px 32px rgba(34,140,210,0.22)) drop-shadow(0 4px 10px rgba(255,255,255,0.35))",
            }}
          />
        </div>
      </div>
    </div>
  );
}
