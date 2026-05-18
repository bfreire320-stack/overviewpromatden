import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useAnimation, useMotionValue, PanInfo } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";
import { INSTAGRAM_URL, FACEBOOK_URL } from "@/lib/constants";

interface GalleryItem {
  img: string;
  title: string;
  location: string;
}

export function MarqueeGallery({ images }: { images: GalleryItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const x = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);
  const autoPlayRef = useRef<number | null>(null);
  const xRef = useRef(0);
  const isDraggingRef = useRef(false);

  // Duplicate for seamless infinite loop
  const items = [...images, ...images, ...images];

  const getWidths = useCallback(() => {
    if (containerRef.current && trackRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
      // The track contains 3 sets of images, so single set width is /3
      setTrackWidth(trackRef.current.scrollWidth / 3);
    }
  }, []);

  useEffect(() => {
    getWidths();
    window.addEventListener("resize", getWidths);
    return () => window.removeEventListener("resize", getWidths);
  }, [getWidths]);

  // Auto-play animation
  useEffect(() => {
    if (trackWidth === 0) return;
    const speed = 55; // pixels per second
    let lastTime = performance.now();

    const animate = (time: number) => {
      if (!isDraggingRef.current && !isHovered) {
        const dt = (time - lastTime) / 1000;
        xRef.current -= speed * dt;

        // Seamless loop: reset when we've scrolled one full set
        if (Math.abs(xRef.current) >= trackWidth) {
          xRef.current = xRef.current % trackWidth;
        }

        x.set(xRef.current);
      }
      lastTime = time;
      autoPlayRef.current = requestAnimationFrame(animate);
    };

    autoPlayRef.current = requestAnimationFrame(animate);
    return () => {
      if (autoPlayRef.current) cancelAnimationFrame(autoPlayRef.current);
    };
  }, [trackWidth, isHovered, x]);

  const handleDragStart = () => {
    setIsDragging(true);
    isDraggingRef.current = true;
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    isDraggingRef.current = false;
    xRef.current = x.get();
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    xRef.current = info.offset.x + (xRef.current - info.offset.x);
  };

  return (
    <section id="galeria" className="py-24 md:py-32 overflow-hidden">
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/5 border border-primary/15 text-primary text-[11px] tracking-[0.22em] uppercase font-medium"
            >
              Galería
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05]"
            >
              Clínicas e{" "}
              <span className="text-gradient">instalaciones reales</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-xl"
            >
              Conoce algunos de nuestros proyectos, instalaciones y equipamientos
              realizados en diferentes clínicas del Perú.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-3 shrink-0"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white border border-border hover:shadow-card transition-smooth text-sm font-medium"
            >
              <Instagram size={16} className="text-[oklch(0.6_0.22_30)]" /> Instagram
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white border border-border hover:shadow-card transition-smooth text-sm font-medium"
            >
              <Facebook size={16} className="text-[oklch(0.5_0.2_258)]" /> Facebook
            </a>
          </motion.div>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={containerRef}
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left edge fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--color-background), transparent)" }}
        />
        {/* Right edge fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--color-background), transparent)" }}
        />

        <motion.div
          ref={trackRef}
          className="flex gap-5 md:gap-7 will-change-transform cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{
            left: -(trackWidth * 2 - containerWidth),
            right: 0,
          }}
          dragElastic={0.05}
          dragMomentum={true}
          dragTransition={{ bounceStiffness: 200, bounceDamping: 25 }}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDrag={handleDrag}
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="group relative shrink-0 w-[82vw] sm:w-[55vw] md:w-[40vw] lg:w-[32vw] xl:w-[28vw] aspect-[16/10] overflow-hidden rounded-[2rem] md:rounded-[2.5rem] shadow-card select-none"
              whileHover={{ y: -6, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
            >
              <img
                src={item.img}
                alt={item.title}
                draggable={false}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
              />

              {/* Permanent subtle gradient at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" />

              {/* Content — always visible title at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 translate-y-2">
                  <p className="text-white/70 text-xs uppercase tracking-[0.18em] font-medium mb-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {item.location}
                  </p>
                  <h3 className="text-white text-lg md:text-xl font-display font-semibold leading-snug drop-shadow-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
