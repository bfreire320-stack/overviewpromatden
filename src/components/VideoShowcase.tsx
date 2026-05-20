import { motion } from "framer-motion";

const videos = [
  { src: "/videos/showcase-1.mp4", label: "Unidad dental en operación" },
  { src: "/videos/showcase-2.mp4", label: "Equipamiento odontológico premium" },
];

export function VideoShowcase() {
  return (
    <section id="showcase" className="py-28 md:py-36 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-[1.05]"
          >
            La nueva generación en{" "}
            <span className="text-gradient">equipamiento dental</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          >
            Equipos modernos creados para clínicas que buscan tecnología, diseño y eficiencia.
          </motion.p>
        </div>

        {/* Videos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {videos.map((v, i) => (
            <motion.div
              key={v.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[9/16] md:aspect-[4/5] overflow-hidden rounded-[2rem] md:rounded-[2.5rem] shadow-card bg-[oklch(0.96_0.005_240)]"
            >
              <video
                src={v.src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              {/* Subtle gradient overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-700" />
              {/* Caption */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <span className="text-white/95 text-sm md:text-base font-medium tracking-tight drop-shadow-sm">
                  {v.label}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[10px] tracking-[0.2em] uppercase font-medium">
                  <span className="size-1.5 rounded-full bg-white animate-pulse" /> Live
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
