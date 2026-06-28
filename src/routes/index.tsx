import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Wrench,
  Building2,
  Headphones,
  FileSearch,
  ShoppingBag,
  Cog,
  ShieldCheck,
  MapPin,
  Award,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Quote,
  Star,
  Landmark,
  FileCheck2,
  Truck,
  PackageCheck,
  BookOpen,
  FileText,
  Sparkles,
  Armchair,
} from "lucide-react";
import logo from "@/assets/logo-promatden.png";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL, INSTAGRAM_URL, FACEBOOK_URL } from "@/lib/constants";
import { MarqueeGallery } from "@/components/MarqueeGallery";
import { VideoShowcase } from "@/components/VideoShowcase";

import heroClinic from "@/assets/hero-clinic.jpg";
import pA200 from "@/assets/product-a200.png";
import a300HeroAsset from "@/assets/a300-hero.jpeg.asset.json";
import a300ConsoleAsset from "@/assets/a300-console.png.asset.json";
const pA300 = a300HeroAsset.url;
const a300Console = a300ConsoleAsset.url;
import pA400 from "@/assets/product-a400.png";
import a400ColibriHero from "@/assets/a400-colibri-hero.png.asset.json";
const pA400Colibri = a400ColibriHero.url;

import pS500 from "@/assets/product-s500.png";
import pAutoclave from "@/assets/product-autoclave.png";
import pCompressor from "@/assets/product-compressor.png";
import pRvg from "@/assets/product-rvg.png";
import pXray from "@/assets/product-xray.png";
import a200d1 from "@/assets/a200-detail-1.png";
import a200d2 from "@/assets/a200-detail-2.png";

import a200d4 from "@/assets/a200-detail-4.png";
import a200d5 from "@/assets/a200-detail-5.png";
import a200d6 from "@/assets/a200-detail-6.png";

import a400d1 from "@/assets/a400-detail-1.png";
import a400d2 from "@/assets/a400-detail-2.png";
import a400d3 from "@/assets/a400-detail-3.png";
import a400d4 from "@/assets/a400-detail-4.png";
import a400d5 from "@/assets/a400-detail-5.png";
import a400d6 from "@/assets/a400-detail-6.png";
import a400d7 from "@/assets/a400-detail-7.png";
import s500d1 from "@/assets/s500-detail-1.png";
import s500d2 from "@/assets/s500-detail-2.png";
import s500d3 from "@/assets/s500-detail-3.png";
import s500d4 from "@/assets/s500-detail-4.png";
import s500d5 from "@/assets/s500-detail-5.png";
import s500d6 from "@/assets/s500-detail-6.png";
import s500d7 from "@/assets/s500-detail-7.png";
import s500d8 from "@/assets/s500-detail-8.png";
import s500d9 from "@/assets/s500-detail-9.png";
import { ProductGallery } from "@/components/ProductGallery";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";

import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Promatden SAC — Equipamiento Dental Profesional en Perú" },
      {
        name: "description",
        content:
          "Especialistas en unidades dentales, instalación, mantenimiento y equipamiento odontológico en todo el Perú. Más de 500 unidades instaladas.",
      },
      { property: "og:title", content: "Promatden SAC — Equipamiento Dental Profesional" },
      {
        property: "og:description",
        content:
          "Unidades dentales, autoclaves, compresoras y equipamiento médico de alta gama. Cotiza por WhatsApp.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

const services = [
  { icon: ShoppingBag, title: "Venta de Unidades Dentales", desc: "Equipos JOINCHAMP de alta gama con respaldo y garantía oficial." },
  { icon: Building2, title: "Implementación de Clínicas", desc: "Proyectos llave en mano para clínicas modernas en todo el Perú." },
  { icon: Cog, title: "Instalación Profesional", desc: "Técnicos capacitados por la marca JoinChamp." },
  { icon: Wrench, title: "Mantenimiento Técnico", desc: "Servicio preventivo y correctivo que prolonga la vida útil de tu equipo." },
  { icon: Headphones, title: "Soporte Especializado", desc: "Asesoría continua post-venta con tiempos de respuesta inmediatos." },
  { icon: FileSearch, title: "Cotizaciones Personalizadas", desc: "Diseñamos una propuesta a la medida de tu clínica y presupuesto." },
];

const products = [
  {
    img: pA200,
    images: [pA200, a200d1, a200d2, a200d4, a200d5, a200d6],
    name: "Unidad Dental A200",
    tag: "Línea esencial",
    catalog: "/catalogs/CATALOGO_A200.pdf",
    desc: "Unidad dental moderna diseñada para clínicas odontológicas que buscan funcionalidad, comodidad y eficiencia operativa. Reflector LED dual de 8 focos, escupidera giratoria, pedal multifuncional y sistema ergonómico premium.",
    highlights: [
      "Reflector LED dual con sensor",
      "Diseño ergonómico",
      "Escupidera cerámica giratoria",
      "Pedal multifuncional",
      "Amplia bandeja de trabajo",
      "Sistema moderno y elegante",
    ],
  },
  {
    img: pA300,
    images: [pA300, a300Console],
    name: "Unidad Dental ZC-S330",
    tag: "Línea avanzada",
    catalog: "/catalogs/CATALOGO_A300.pdf",
    desc: "Sillón dental eléctrico con tapizado azul y base blanca. Posición ultra-baja de 380 mm, posición más alta de 760 mm y capacidad de carga ≥180 kg. Diseño slim con soporte de cabezal de acero inoxidable patentado y respaldo metálico, pensado para brindar comodidad al paciente y facilitar la operación del odontólogo.",
    highlights: [
      "Posición de silla ultra-baja 380 mm (máx. 760 mm)",
      "Capacidad de carga ≥180 kg",
      "Soporte de cabezal de acero inoxidable ultra-delgado (Patente ZL 202120622830.3)",
      "Respaldo metálico estampado con cojín removible",
      "3 grupos de 9 memorias de posición",
      "Mesa colgante tipo air-locked de 63×30 cm con pad de silicona autoclavable a 135°C",
      "Pantalla HD de 4.3 pulgadas con lectura de presión de aire y temporizador",
      "Mesa de doctor touch sin pegatinas",
      "Soporte rotatorio de 5 posiciones para instrumentos",
      "Lámpara LED de 3 modos y 10 bombillas con sensor (2000–5000 K, Ra ≥ 90, 7000–70000 Lux)",
      "Brazo de lámpara con rotación 300° y cabezal 270°",
      "Control de asistenta touch sin pegatinas (Patente ZL 2019 3 0302351.1)",
      "Apagado con retardo de 10 s para succión fuerte y eyector de saliva",
      "Escupidera removible y giratoria 90°",
      "Filtros de succión inclinados, fáciles de retirar y limpiar",
      "Doble botella de agua destilada semi-oculta",
      "Kit 3 en 1: caja de pañuelos, portavasos y bandeja",
      "2 motores DC",
      "Jeringa 3 vías frío/caliente",
      "Pedal multifuncional",
      "Banqueta para odontólogo ZC-03 incluida",
    ],
  },
  {
    img: pA400,
    images: [pA400, a400d1, a400d2, a400d3, a400d4, a400d5, a400d6, a400d7],
    name: "Unidad Dental A400",
    tag: "Línea premium",
    catalog: "/catalogs/CATALOGO_A400.pdf",
    desc: "Unidad dental premium con control táctil en plexiglass, sistema de desinfección automática y múltiples funciones inteligentes. Tecnología, comodidad y estética moderna en un solo equipo.",
    highlights: [
      "Control táctil inteligente",
      "Sistema de desinfección automática",
      "Reflector LED dual de 8 focos",
      "Cargador inalámbrico",
      "Pantalla digital",
      "Escupidera giratoria desmontable",
    ],
  },
  {
    img: pA400Colibri,
    images: [pA400Colibri],
    name: "Unidad Dental A400 Colibrí",
    tag: "Línea premium",
    catalog: "/catalogs/CATALOGO_A400_COLIBRI.pdf",
    desc: "Unidad dental premium diseñada para clínicas odontológicas que buscan máxima tecnología, ergonomía y eficiencia operativa. Su principal diferenciador es el control inteligente mediante Tablet integrada, permitiendo gestionar funciones clínicas, posiciones del sillón y configuraciones avanzadas desde una interfaz moderna e intuitiva.",
    featured: {
      title: "Control total mediante Tablet",
      text: "Tablet integrada para control inteligente de funciones clínicas y configuraciones avanzadas.",
      icon: Sparkles,
    },
    highlights: [
      "Control inteligente mediante Tablet",
      "Reflector LED de alta potencia",
      "Múltiples memorias de posición",
      "Sistema ergonómico premium",
      "Bandeja odontológica de acero inoxidable",
      "Escupidera cerámica giratoria",
      "Pedal multifuncional avanzado",
      "Tecnología de última generación",
      "Diseño premium para clínicas modernas",
    ],
  },
  {
    img: pS500,
    images: [pS500, s500d1, s500d2, s500d3, s500d4, s500d5, s500d6, s500d7, s500d8, s500d9],
    name: "Unidad Dental S500 Alta Gama",
    tag: "Alta gama",
    catalog: "/catalogs/CATALOGO_S500.pdf",
    desc: "Línea premium de equipamiento odontológico con acabados modernos, control táctil y máxima comodidad para clínicas de alta exigencia.",
    featured: {
      title: "Máximo confort para jornadas prolongadas",
      text: "Sillón odontológico de alta gama con acolchado premium de alta densidad y tapizado en cuero de calidad superior, diseñado para brindar mayor comodidad al paciente durante tratamientos prolongados y una experiencia más elegante para clínicas modernas.",
      icon: Armchair,
    },
    highlights: [
      "Línea alta gama",
      "Movimiento sincronizado suave",
      "Cargador inalámbrico",
      "Escupidera de porcelana",
      "Luz ambiental integrada",
      "Control táctil moderno",
    ],
  },
  {
    img: pAutoclave,
    name: "Autoclave Clase B",
    tag: "Esterilización",
    desc: "Equipo de esterilización profesional diseñado para procesos seguros y eficientes. Pantalla táctil HD, almacenamiento de información y múltiples programas de esterilización.",
    highlights: [
      "Esterilización Clase B Europea",
      "Pantalla táctil HD",
      "5 programas de esterilización",
      "Cámara de acero quirúrgico",
      "Impresora incorporada",
      "Capacidad de 22 litros",
    ],
  },
  {
    img: pCompressor,
    name: "Compresoras Romaqui",
    tag: "Soporte clínico",
    desc: "Compresoras odontológicas diseñadas para brindar rendimiento confiable, bajo mantenimiento y funcionamiento eficiente para clínicas dentales modernas.",
    highlights: [
      "Modelos de 42L, 50L y 60L",
      "Motores de alto rendimiento",
      "Filtro para impurezas",
      "Válvula de seguridad",
      "Fácil transporte",
      "1 año de garantía",
    ],
  },
  {
    img: pRvg,
    name: "Sensor Digital RVG",
    tag: "Imagenología",
    desc: "Sensor intraoral digital con tecnología CMOS APS diseñado para capturas rápidas, precisas y de alta calidad en radiología dental.",
    highlights: [
      "Tecnología CMOS APS",
      "Diseño ergonómico",
      "Compatible con múltiples rayos X",
      "Conexión USB 2.0",
      "Alta durabilidad IP68",
      "Imágenes digitales de alta precisión",
    ],
  },
  {
    img: pXray,
    name: "Rayos X Portátil RV-210RG",
    tag: "Diagnóstico",
    desc: "Equipo portátil de rayos X diseñado para brindar movilidad, facilidad de uso y capturas rápidas de imágenes dentales con excelente calidad y baja exposición a radiación.",
    highlights: [
      "Diseño portátil y compacto",
      "Baja dosis de radiación",
      "Captura rápida y eficiente",
      "Fácil operación",
      "Ajuste flexible de ángulos",
      "Ideal para distintas necesidades odontológicas",
    ],
  },
];

const gallery = [
  { img: g2, title: "Unidad Dental A400 — Instalación completa", location: "Lima" },
  { img: g3, title: "Centro Odontológico Premium", location: "Arequipa" },
  { img: g4, title: "Implementación Clínica Moderna", location: "Trujillo" },
  { img: g5, title: "Unidad Dental S500 — Alta gama", location: "Lima" },
  { img: g1, title: "Instalación Unidad Dental A300", location: "Cusco" },
  { img: g8, title: "Proyecto Integral de Clínica", location: "Chiclayo" },
  { img: g7, title: "Equipamiento Odontológico Completo", location: "Piura" },
  
];

const reasons = [
  { icon: PackageCheck, title: "Repuestos originales de la marca", desc: "Stock permanente de repuestos originales JOINCHAMP que garantizan rendimiento y vida útil del equipo." },
  { icon: MapPin, title: "Atención a nivel nacional", desc: "Cobertura en todo el Perú con equipos técnicos en las principales regiones." },
  { icon: ShieldCheck, title: "Garantía y respaldo oficial", desc: "Respaldo directo de fábrica y trazabilidad completa de cada equipo instalado." },
  { icon: Headphones, title: "Soporte técnico especializado", desc: "Equipo certificado con tiempos de respuesta líderes del sector." },
  { icon: Cog, title: "Instalación profesional", desc: "Procesos auditados y entrega lista para operar desde el día uno." },
  { icon: Landmark, title: "Participación en licitaciones", desc: "Experiencia comprobada en proyectos del sector público y privado a nivel nacional." },
];

const trustBadges = [
  { icon: PackageCheck, label: "Repuestos originales" },
  { icon: Headphones, label: "Soporte técnico especializado" },
  { icon: MapPin, label: "Atención a nivel nacional" },
  { icon: Award, label: "+500 instalaciones" },
  { icon: Landmark, label: "Licitaciones públicas y privadas" },
];

const testimonials = [
  { name: "Dra. Carla Mendoza", role: "Clínica Sonrisa Dental, Lima", text: "El equipo de Promatden hizo toda la implementación en tiempo récord. La unidad A400 es impresionante." },
  { name: "Dr. Luis Cárdenas", role: "Centro Odontológico, Arequipa", text: "Soporte técnico inmediato y profesional. Llevamos años trabajando con ellos sin un solo inconveniente." },
  { name: "Dra. María Quispe", role: "Odontoclínica, Cusco", text: "El nivel de detalle en la instalación y capacitación es propio de una marca premium. 100% recomendados." },
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const rate = scrollY * 0.15;
      heroRef.current.style.setProperty("--hero-parallax", `${rate}px`);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppFloat />

      {/* HERO */}
      <section
        id="inicio"
        className="relative min-h-[100svh] flex items-center overflow-hidden"
      >
        {/* Background image with parallax scroll */}
        <div ref={heroRef} className="absolute inset-0 overflow-hidden">
          <img
            src={heroClinic}
            alt="Clínica dental moderna con equipamiento Promatden"
            className="w-full h-[120%] object-cover object-center opacity-70 scale-105"
            style={{ transform: "translateY(var(--hero-parallax, 0px))" }}
            width={1920}
            height={1280}
          />
          {/* Cinematic layered gradient overlay */}
          {/* Bottom-to-top fade for immersion */}
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.08_260)]/70 via-transparent to-[oklch(0.12_0.08_260)]/20" />
          {/* Left side text-safe darkening */}
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.12_0.08_260)]/65 via-[oklch(0.12_0.08_260)]/25 to-transparent" />
          {/* Soft vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(ellipse at 65% 45%, transparent 0%, transparent 40%, rgba(2, 8, 30, 0.45) 100%)",
            }}
          />
          {/* Subtle blur transition at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
          {/* Grid pattern for texture — very subtle */}
          <div className="absolute inset-0 grid-pattern opacity-[0.08]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-32 pb-20 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.82_0.15_207)]" />
                Distribuidor oficial JOINCHAMP — Perú
              </div>
            </Reveal>
            <Reveal delay={120}>
              <h1
                className="mt-7 font-display font-bold text-white text-5xl md:text-7xl leading-[1.02] tracking-tight"
                style={{ textShadow: "0 4px 30px rgba(2, 8, 30, 0.45)" }}
              >
                Equipamiento Dental{" "}
                <span className="bg-gradient-to-r from-white to-[oklch(0.82_0.15_207)] bg-clip-text text-transparent">
                  para Clínicas
                </span>{" "}
                Modernas
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p
                className="mt-7 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed"
                style={{ textShadow: "0 2px 16px rgba(2, 8, 30, 0.4)" }}
              >
                Especialistas en unidades dentales, instalación, mantenimiento y equipamiento
                odontológico en todo el Perú.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-primary font-medium shadow-elegant hover:shadow-glow transition-smooth hover:-translate-y-0.5"
                >
                  Solicitar Cotización
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/30 text-white backdrop-blur-md bg-white/5 hover:bg-white/10 transition-smooth"
                >
                  Hablar por WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={500}>
              <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl">
                {[
                  { k: "+500", v: "Unidades instaladas", sub: "En los últimos 3 años" },
                  { k: "+20", v: "Años de experiencia" },
                  { k: "", v: "Atención en todo el Perú" },
                ].map((s, i) => (
                  <div key={i}>
                    {s.k && (
                      <div
                        className="text-3xl md:text-4xl font-display font-bold text-white"
                        style={{ textShadow: "0 2px 16px rgba(2, 8, 30, 0.5)" }}
                      >
                        {s.k}
                      </div>
                    )}
                    <div className={`text-xs uppercase tracking-widest text-white/85 ${s.k ? "mt-1" : "text-base md:text-lg normal-case tracking-tight font-display font-semibold text-white"}`}>
                      {s.v}
                    </div>
                    {s.sub && (
                      <div className="text-sm md:text-base uppercase tracking-wider text-white/90 font-semibold mt-1.5">
                        {s.sub}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>

          </div>
        </div>
      </section>


      {/* TRUST BADGES STRIP */}
      <section className="border-y border-border bg-white/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustBadges.map((b) => (
              <div key={b.label} className="flex items-center gap-2.5 text-sm text-foreground/75">
                <b.icon size={18} className="text-[oklch(0.62_0.18_220)]" />
                <span className="font-medium tracking-tight">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-28 md:py-36 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-6 bg-gradient-cyan opacity-20 blur-3xl rounded-full" />
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant">
                  <img
                    src={g1}
                    alt="Clínica equipada por Promatden"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    width={1024}
                    height={1280}
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-elegant p-6 max-w-[260px]">
                  <div className="text-4xl font-display font-bold text-gradient">+500</div>
                  <div className="text-base md:text-lg font-display font-semibold text-primary mt-2 leading-snug">
                    Unidades dentales instaladas en los últimos 3 años
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div>
                <div className="text-xs tracking-[0.22em] uppercase text-primary font-medium">
                  Sobre Promatden
                </div>
                <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
                  Más de 500 unidades instaladas en el Perú
                </h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  Desde 2005, en <strong className="text-foreground">Inversiones Promatden SAC</strong> somos
                  importadores y distribuidores oficiales de la línea JOINCHAMP en el Perú.
                  Especialistas en implementación de clínicas, instalación y soporte técnico
                  odontológico de alto nivel.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Acompañamos a profesionales y centros médicos en cada etapa: desde la selección
                  del equipo ideal hasta la operación diaria de la clínica, con un estándar premium
                  que se siente en cada detalle.
                </p>
                <ul className="mt-8 space-y-3">
                  {[
                    "Fundada en 2005 — más de dos décadas de trayectoria",
                    "Importadores y distribuidores directos",
                    "Línea oficial JOINCHAMP",
                    "Implementación integral de clínicas dentales",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-foreground/80">
                      <CheckCircle2 size={20} className="text-[oklch(0.62_0.18_220)] mt-0.5 shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-28 md:py-36 bg-gradient-soft">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs tracking-[0.22em] uppercase text-primary font-medium">
                Nuestros Servicios
              </div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
                Soluciones integrales para tu clínica dental
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Equipamos, instalamos y damos soporte a clínicas en todo el Perú con un estándar
                médico de alta gama.
              </p>
              <div className="mt-7 inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white border border-border shadow-card">
                <PackageCheck size={18} className="text-[oklch(0.62_0.18_220)]" />
                <span className="text-sm font-medium text-foreground">
                  Contamos con <strong className="text-primary">repuestos originales</strong> de la marca
                </span>
              </div>
            </div>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="group h-full bg-white rounded-3xl p-8 border border-border/60 hover:border-transparent hover:shadow-elegant transition-smooth hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-primary grid place-items-center text-white shadow-card group-hover:shadow-glow transition-smooth">
                    <s.icon size={22} />
                  </div>
                  <h3 className="mt-6 text-xl font-display font-semibold">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-smooth"
                  >
                    Conocer más <ArrowRight size={14} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="py-28 md:py-36 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="text-xs tracking-[0.22em] uppercase text-primary font-medium">
                  Catálogo
                </div>
                <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
                  Equipos dentales de alta gama
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">
                  Una selección curada de las mejores unidades dentales y equipamiento clínico.
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-foreground hover:bg-secondary transition-smooth"
              >
                Solicitar Cotización <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 80}>
                <div className="group rounded-3xl overflow-hidden bg-white border border-border/60 hover:shadow-elegant transition-smooth hover:-translate-y-1 h-full flex flex-col">
                  <div className="relative aspect-[4/3] bg-white overflow-hidden">
                    <ProductGallery images={(p as any).images ?? [p.img]} alt={p.name} />
                    <img
                      src={logo}
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute bottom-3 right-3 h-7 md:h-8 w-auto opacity-20 mix-blend-multiply select-none z-10"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="text-[10px] tracking-[0.2em] uppercase text-[oklch(0.62_0.18_220)] font-medium">
                      {p.tag}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className="text-xl font-display font-semibold">{p.name}</h3>
                      {(p as any).catalog && (
                        <a
                          href={(p as any).catalog}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/25 bg-primary/5 text-primary text-[11px] font-medium tracking-wide hover:bg-primary hover:text-primary-foreground hover:border-primary hover:shadow-[0_0_20px_-4px_oklch(0.62_0.18_220_/_0.5)] transition-all duration-300"
                        >
                          <FileText size={12} className="opacity-80" />
                          Conoce más aquí
                          <ArrowRight size={11} className="transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                        </a>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {p.desc}
                    </p>
                    {(p as any).featured && (
                      <div className="mt-4 rounded-2xl p-4 bg-gradient-to-br from-[oklch(0.62_0.18_220_/_0.08)] to-[oklch(0.62_0.18_220_/_0.02)] border border-[oklch(0.62_0.18_220_/_0.25)] shadow-[0_0_24px_-12px_oklch(0.62_0.18_220_/_0.6)]">
                        <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-[oklch(0.62_0.18_220)]">
                          {(() => {
                            const IconComponent = (p as any).featured.icon || Sparkles;
                            return <IconComponent size={12} />;
                          })()}
                          Diferenciador premium
                        </div>
                        <div className="mt-1.5 text-sm font-display font-semibold text-foreground">
                          {(p as any).featured.title}
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                          {(p as any).featured.text}
                        </p>
                      </div>
                    )}
                    <ul className="mt-5 space-y-2 flex-1">
                      {p.highlights.slice(0, (p as any).featured ? 6 : 4).map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-foreground/80">
                          <CheckCircle2 size={15} className="text-[oklch(0.62_0.18_220)] mt-0.5 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:shadow-elegant transition-smooth"
                    >
                      Solicitar Cotización
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MarqueeGallery images={gallery} />

      <VideoShowcase />

      {/* LICITACIONES */}
      <section id="licitaciones" className="py-28 md:py-36 bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/5 border border-primary/15 text-primary text-[11px] tracking-[0.22em] uppercase font-medium">
                  <Landmark size={14} /> Sector Público & Privado
                </div>
                <h2 className="mt-5 text-4xl md:text-5xl font-display font-bold tracking-tight">
                  Participamos en{" "}
                  <span className="text-gradient">licitaciones</span> y proyectos para el sector público y privado.
                </h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                  Acompañamos a hospitales, postas, universidades, fuerzas armadas y centros de salud
                  con equipamiento dental certificado, instalaciones profesionales y soporte técnico
                  continuo a nivel nacional.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-medium shadow-card hover:shadow-elegant transition-smooth hover:-translate-y-0.5"
                >
                  Solicitar propuesta institucional
                  <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { icon: FileCheck2, title: "Proyectos institucionales", desc: "Experiencia comprobada en procesos de adjudicación y ejecución para entidades del Estado." },
                  { icon: Cog, title: "Instalaciones profesionales", desc: "Equipos técnicos certificados y procesos auditados de implementación llave en mano." },
                  { icon: Headphones, title: "Soporte técnico continuo", desc: "Mantenimiento preventivo, correctivo y disponibilidad de repuestos originales." },
                  { icon: Truck, title: "Cobertura nacional", desc: "Logística y servicio en todas las regiones del Perú, incluyendo zonas alejadas." },
                ].map((b) => (
                  <div
                    key={b.title}
                    className="group bg-white rounded-2xl p-6 border border-border/70 hover:border-transparent hover:shadow-elegant transition-smooth hover:-translate-y-1"
                  >
                    <div className="w-11 h-11 rounded-xl bg-gradient-primary text-white grid place-items-center shadow-card">
                      <b.icon size={20} />
                    </div>
                    <h3 className="mt-5 font-display font-semibold text-lg">{b.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-28 md:py-36 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs tracking-[0.22em] uppercase text-primary font-medium">
                ¿Por qué Promatden?
              </div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
                Calidad médica que se siente desde la primera consulta
              </h2>
            </div>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden border border-border">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 70}>
                <div className="bg-background p-10 h-full hover:bg-gradient-soft transition-smooth group">
                  <r.icon size={28} className="text-[oklch(0.62_0.18_220)] group-hover:scale-110 transition-smooth" />
                  <h3 className="mt-5 text-lg font-display font-semibold">{r.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 md:py-36 bg-gradient-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs tracking-[0.22em] uppercase text-[oklch(0.82_0.15_207)] font-medium">
                Testimonios
              </div>
              <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
                Clínicas que confían en nosotros
              </h2>
            </div>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <div className="h-full bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-smooth">
                  <Quote size={28} className="text-[oklch(0.82_0.15_207)]" />
                  <p className="mt-5 text-white/85 leading-relaxed">"{t.text}"</p>
                  <div className="mt-6 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={14} className="fill-[oklch(0.82_0.15_207)] text-[oklch(0.82_0.15_207)]" />
                    ))}
                  </div>
                  <div className="mt-4">
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-white/60">{t.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="py-28 md:py-36 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <Reveal>
              <div>
                <div className="text-xs tracking-[0.22em] uppercase text-primary font-medium">
                  Contacto
                </div>
                <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
                  Conversemos sobre tu próxima clínica
                </h2>
                <p className="mt-5 text-lg text-muted-foreground">
                  Nuestro equipo te responde por WhatsApp en minutos con una asesoría personalizada.
                </p>

                <div className="mt-10 space-y-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl border border-border hover:border-primary hover:shadow-card transition-smooth group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[oklch(0.68_0.17_145)] text-white grid place-items-center">
                      <Phone size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">WhatsApp</div>
                      <div className="font-semibold">Escríbenos ahora</div>
                    </div>
                    <ArrowRight className="text-muted-foreground group-hover:translate-x-1 transition-transform" size={18} />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl border border-border hover:border-primary hover:shadow-card transition-smooth"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[oklch(0.6_0.22_30)] to-[oklch(0.5_0.22_320)] text-white grid place-items-center">
                      <Instagram size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Instagram</div>
                      <div className="font-semibold">@promatden1</div>
                    </div>
                  </a>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-5 rounded-2xl border border-border hover:border-primary hover:shadow-card transition-smooth"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[oklch(0.5_0.2_258)] text-white grid place-items-center">
                      <Facebook size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Facebook</div>
                      <div className="font-semibold">/promatdensac</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 p-5 rounded-2xl border border-border">
                    <div className="w-12 h-12 rounded-xl bg-secondary text-primary grid place-items-center">
                      <MapPin size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground">Cobertura</div>
                      <div className="font-semibold">Atención en todo el Perú</div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <ContactForm />
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-20 rounded-3xl overflow-hidden border border-border h-80 bg-gradient-soft grid place-items-center">
              <iframe
                title="Ubicación Promatden"
                className="w-full h-full"
                src="https://www.google.com/maps?q=Lima+Peru&output=embed"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* LIBRO DE RECLAMACIONES */}
      <section id="reclamaciones" className="relative py-28 md:py-32 overflow-hidden bg-[oklch(0.97_0.01_240)]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-gradient-cyan opacity-20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-[420px] h-[420px] rounded-full bg-gradient-cyan opacity-15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-primary text-xs tracking-[0.22em] uppercase font-medium shadow-card">
                <BookOpen size={14} />
                Atención al Consumidor
              </div>
              <h2 className="mt-6 text-4xl md:text-5xl font-display font-bold tracking-tight">
                Libro de Reclamaciones
              </h2>
              <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
                Si deseas registrar una queja o reclamo, completa el siguiente formulario y nos pondremos en contacto contigo.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-12">
              <ReclamoForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[oklch(0.13_0.04_260)] text-white/80 pt-20 pb-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-4">
                <div className="bg-white rounded-2xl p-3 shadow-card">
                  <img
                    src={logo}
                    alt="Inversiones Promatden SAC"
                    className="h-12 w-auto object-contain"
                    width={240}
                    height={72}
                  />
                </div>
                <div>
                  <div className="text-white font-display font-bold leading-tight">
                    Inversiones Promatden SAC
                  </div>
                  <div className="text-xs uppercase tracking-[0.18em] text-white/50 mt-1">
                    Dental Technology · Perú
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-md text-white/60 leading-relaxed">
                Importadores y distribuidores oficiales JOINCHAMP. Equipamiento dental, instalación y
                soporte técnico premium en todo el Perú.
              </p>
              <div className="mt-6 flex gap-3">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                   className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-white/10 transition-smooth">
                  <Instagram size={16} />
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                   className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-white/10 transition-smooth">
                  <Facebook size={16} />
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                   className="w-10 h-10 rounded-full border border-white/15 grid place-items-center hover:bg-white/10 transition-smooth">
                  <Phone size={16} />
                </a>
              </div>
            </div>

            <div>
              <div className="text-white font-semibold mb-4">Navegación</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#nosotros" className="hover:text-white transition-smooth">Nosotros</a></li>
                <li><a href="#servicios" className="hover:text-white transition-smooth">Servicios</a></li>
                <li><a href="#productos" className="hover:text-white transition-smooth">Productos</a></li>
                <li><a href="#galeria" className="hover:text-white transition-smooth">Galería</a></li>
                <li><a href="#contacto" className="hover:text-white transition-smooth">Contacto</a></li>
                <li><a href="#reclamaciones" className="hover:text-white transition-smooth">Libro de Reclamaciones</a></li>
              </ul>
            </div>

            <div>
              <div className="text-white font-semibold mb-4">Productos</div>
              <ul className="space-y-2 text-sm">
                <li>Unidades dentales</li>
                <li>Autoclaves Clase B</li>
                <li>Compresoras</li>
                <li>Imagenología digital</li>
                <li>Implementación de clínicas</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
            <div>© {new Date().getFullYear()} Inversiones Promatden SAC. Todos los derechos reservados.</div>
            <div>Diseñado con estándares premium · Hecho en Perú</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      nombre: String(fd.get("nombre") || "").trim(),
      telefono: String(fd.get("telefono") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      interes: String(fd.get("interes") || "").trim(),
      proyecto: String(fd.get("proyecto") || "").trim(),
      website: String(fd.get("website") || ""),
    };
    if (!payload.nombre || !payload.telefono || !payload.email || !payload.proyecto) {
      setErrorMsg("Completa los campos requeridos.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "No se pudo enviar el formulario.");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Error inesperado.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        className="bg-gradient-soft rounded-3xl p-10 md:p-12 border border-border/60 shadow-card text-center animate-in fade-in zoom-in-95 duration-700"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 grid place-items-center mb-6">
          <CheckCircle2 className="text-primary" size={32} />
        </div>
        <h3 className="text-2xl font-display font-semibold tracking-tight">
          Enviado correctamente
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed max-w-md mx-auto">
          Nos pondremos en contacto contigo pronto. Estamos emocionados de trabajar contigo.
        </p>
      </div>
    );
  }

  const sending = status === "sending";
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-gradient-soft rounded-3xl p-8 md:p-10 border border-border/60 shadow-card"
    >
      <h3 className="text-2xl font-display font-semibold">Solicita tu cotización</h3>
      <p className="mt-2 text-muted-foreground text-sm">
        Completa el formulario y nuestro equipo te contactará a la brevedad.
      </p>
      <div className="mt-7 grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            name="nombre"
            required
            maxLength={100}
            placeholder="Nombre completo"
            disabled={sending}
            className="px-5 py-3.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
          />
          <input
            name="telefono"
            required
            maxLength={30}
            placeholder="Teléfono"
            disabled={sending}
            className="px-5 py-3.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
          />
        </div>
        <input
          name="email"
          type="email"
          required
          maxLength={150}
          placeholder="Correo electrónico"
          disabled={sending}
          className="px-5 py-3.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
        />
        <input
          name="interes"
          maxLength={150}
          placeholder="Producto o servicio de interés"
          disabled={sending}
          className="px-5 py-3.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
        />
        <textarea
          name="proyecto"
          required
          rows={4}
          maxLength={1000}
          placeholder="Cuéntanos sobre tu proyecto"
          disabled={sending}
          className="px-5 py-3.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none disabled:opacity-60"
        />
        {/* Honeypot field (hidden from users) */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
        {status === "error" && errorMsg && (
          <p className="text-sm text-destructive text-center">{errorMsg}</p>
        )}
        <button
          type="submit"
          disabled={sending}
          className="mt-2 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-card hover:shadow-elegant transition-smooth disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {sending ? (
            <>
              <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              Enviar <ArrowRight size={16} />
            </>
          )}
        </button>
        <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1.5">
          <Mail size={12} /> Respuesta promedio: menos de 1 hora
        </p>
      </div>
    </form>
  );
}

function ReclamoForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [tipo, setTipo] = useState<"Reclamo" | "Queja">("Reclamo");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      nombre: String(fd.get("nombre") || "").trim(),
      dni: String(fd.get("dni") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      telefono: String(fd.get("telefono") || "").trim(),
      tipo,
      producto: String(fd.get("producto") || "").trim(),
      detalle: String(fd.get("detalle") || "").trim(),
      website: String(fd.get("website") || ""),
    };
    if (
      !payload.nombre ||
      !payload.dni ||
      !payload.email ||
      !payload.telefono ||
      !payload.producto ||
      !payload.detalle
    ) {
      setErrorMsg("Completa todos los campos requeridos.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/public/reclamo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "No se pudo enviar el reclamo.");
      }
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Error inesperado.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        className="relative rounded-3xl p-10 md:p-12 border border-white/60 bg-white/70 backdrop-blur-xl shadow-elegant text-center animate-in fade-in zoom-in-95 duration-700"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 grid place-items-center mb-6">
          <CheckCircle2 className="text-primary" size={32} />
        </div>
        <h3 className="text-2xl font-display font-semibold tracking-tight">
          Solicitud enviada
        </h3>
        <p className="mt-3 text-muted-foreground leading-relaxed max-w-md mx-auto">
          Tu solicitud fue enviada correctamente. Nuestro equipo revisará tu caso y se pondrá en contacto contigo a la brevedad.
        </p>
      </div>
    );
  }

  const sending = status === "sending";
  const inputCls =
    "px-5 py-3.5 rounded-xl border border-white/70 bg-white/80 backdrop-blur focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-smooth disabled:opacity-60";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-3xl p-8 md:p-10 border border-white/60 bg-white/60 backdrop-blur-xl shadow-elegant"
    >
      <div className="grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <input name="nombre" required maxLength={100} placeholder="Nombre completo" disabled={sending} className={inputCls} />
          <input name="dni" required maxLength={20} placeholder="DNI / Documento" disabled={sending} className={inputCls} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <input name="email" type="email" required maxLength={150} placeholder="Correo electrónico" disabled={sending} className={inputCls} />
          <input name="telefono" required maxLength={30} placeholder="Teléfono" disabled={sending} className={inputCls} />
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2 ml-1">Tipo de solicitud</div>
          <div className="inline-flex p-1 rounded-full border border-white/70 bg-white/70 backdrop-blur">
            {(["Reclamo", "Queja"] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setTipo(opt)}
                disabled={sending}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-smooth ${
                  tipo === opt
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <input name="producto" required maxLength={200} placeholder="Producto o servicio relacionado" disabled={sending} className={inputCls} />
        <textarea
          name="detalle"
          required
          rows={5}
          maxLength={3000}
          placeholder="Detalle del reclamo o queja"
          disabled={sending}
          className={`${inputCls} resize-none`}
        />

        {/* Honeypot */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {status === "error" && errorMsg && (
          <p className="text-sm text-destructive text-center">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="mt-2 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-card hover:shadow-elegant transition-smooth disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {sending ? (
            <>
              <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/40 border-t-primary-foreground animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              Enviar Reclamo <ArrowRight size={16} />
            </>
          )}
        </button>

        <p className="text-xs text-muted-foreground text-center mt-1">
          Conforme al Código de Protección y Defensa del Consumidor.
        </p>
      </div>
    </form>
  );
}

