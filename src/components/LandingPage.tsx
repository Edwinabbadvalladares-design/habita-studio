"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Menu,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  PROJECTS,
  SERVICES,
} from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/config";
import { useContactConfig } from "@/lib/useContactConfig";
import { HabitaLogo } from "@/components/HabitaLogo";
import { Lightbox } from "@/components/Lightbox";
import { QuoteSection } from "@/components/QuoteSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ContactSettingsModal } from "@/components/ContactSettingsModal";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Consulta y Referencias",
    desc: "Nos cuentas tu idea, el espacio a transformar y compartes fotos de referencia por web o WhatsApp.",
  },
  {
    num: "02",
    title: "Visita y Medición",
    desc: "Coordinamos visita técnica en tu propiedad para tomar medidas exactas y evaluar materiales.",
  },
  {
    num: "03",
    title: "Cotización Detallada",
    desc: "Recibes un presupuesto claro en USD con desglose de materiales, acabados y tiempos de entrega.",
  },
  {
    num: "04",
    title: "Ejecución con Garantía",
    desc: "Instalamos con personal especializado, limpieza en obra y respaldo directo en cada acabado.",
  },
];

export function LandingPage() {
  const config = useContactConfig();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("Todos");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const filteredProjects =
    activeCategory === "Todos"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const waGeneralHref = buildWhatsAppUrl(
    config.whatsappNumber,
    "Hola Habita Studio, quisiera información y cotización para un proyecto de remodelación."
  );

  const handleQuoteService = (serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle) ? prev : [...prev, serviceTitle]
    );
    const el = document.getElementById("cotizar");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-zinc-900">
      {/* Navegación principal */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-stone-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link href="/" aria-label="Inicio Habita Studio">
            <HabitaLogo variant="dark" size="sm" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-700">
            <a href="#servicios" className="hover:text-zinc-950 transition">
              Servicios
            </a>
            <a href="#proyectos" className="hover:text-zinc-950 transition">
              Proyectos
            </a>
            <a href="#proceso" className="hover:text-zinc-950 transition">
              Proceso
            </a>
            <a href="#cotizar" className="hover:text-zinc-950 transition">
              Cotizar
            </a>
            <Link
              href="/clientes"
              className="inline-flex items-center gap-1.5 text-zinc-800 hover:text-[#8C6239] transition"
            >
              <Users className="h-4 w-4" />
              Base de Clientes
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={waGeneralHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-600 hover:text-white transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href="#cotizar"
              className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 transition"
            >
              Solicitar Cotización
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="md:hidden rounded-xl p-2 text-zinc-800 hover:bg-stone-200/70 transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#FAF9F6] px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-zinc-800">
              <a
                href="#servicios"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-stone-200/60"
              >
                Servicios
              </a>
              <a
                href="#proyectos"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-stone-200/60"
              >
                Proyectos
              </a>
              <a
                href="#proceso"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-stone-200/60"
              >
                Proceso
              </a>
              <a
                href="#cotizar"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-stone-200/60"
              >
                Solicitar Cotización
              </a>
              <Link
                href="/clientes"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-stone-200/60 text-zinc-900"
              >
                <Users className="h-4 w-4" />
                Base de Clientes
              </Link>
            </div>
            <a
              href={waGeneralHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#16A34A] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Arquitectónico */}
        <section className="relative overflow-hidden bg-zinc-950 text-white">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Sala moderna remodelada por Habita Studio con piso vinílico SPC y paneles WPC"
              className="h-full w-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/92 via-zinc-950/75 to-zinc-950/35" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs tracking-wider uppercase text-stone-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C89D70]" />
                Estudio de Remodelación y Acabados · El Salvador
              </div>

              <div className="pt-1">
                <HabitaLogo variant="light" size="md" />
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-light tracking-tight leading-[1.08] text-white">
                Espacios renovados con{" "}
                <span className="font-normal text-[#DFC19E]">
                  diseño, precisión y acabados duraderos.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-200/90 leading-relaxed max-w-xl">
                Especialistas en pisos vinílicos SPC, remodelaciones residenciales y comerciales,
                pérgolas, decks, tablaroca, paneles WPC, diseño de jardines y sistemas de riego
                automatizados.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <a
                  href="#cotizar"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A67C52] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#8C6239] transition shadow-lg shadow-black/25"
                >
                  Solicitar Cotización
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={waGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-xs px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            {/* Franja de garantías */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-8">
              <div className="flex items-start gap-3">
                <Ruler className="h-5 w-5 text-[#DFC19E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Visita y medición</p>
                  <p className="text-xs text-stone-300/80">Cobertura en AMSS y alrededores</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-[#DFC19E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Acabados modernos</p>
                  <p className="text-xs text-stone-300/80">Materiales de alto tráfico y durabilidad</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="h-5 w-5 text-[#DFC19E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Cotización en USD</p>
                  <p className="text-xs text-stone-300/80">Presupuesto transparente y detallado</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-[#DFC19E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white">Instalación garantizada</p>
                  <p className="text-xs text-stone-300/80">Respaldo técnico en cada proyecto</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                Nuestros Servicios
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-zinc-900 tracking-tight">
                Soluciones integrales para interiores y exteriores
              </h2>
              <p className="mt-3 text-base text-zinc-600">
                Ejecutamos desde cambios de pisos hasta remodelaciones completas, áreas sociales
                exteriores y paisajismo llave en mano.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group rounded-2xl bg-white border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-zinc-950/75 backdrop-blur-xs px-3 py-1 text-[11px] font-medium text-stone-100">
                      {service.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl font-medium text-zinc-900">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-zinc-700 flex-1">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-[#8C6239] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-4 border-t border-stone-100">
                      <button
                        type="button"
                        onClick={() => handleQuoteService(service.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-900 hover:text-[#8C6239] transition cursor-pointer"
                      >
                        Cotizar este servicio
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Galería de Proyectos / Referencias */}
        <section id="proyectos" className="py-20 sm:py-24 bg-white border-y border-stone-200/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                  Portafolio & Referencias
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-zinc-900 tracking-tight">
                  Proyectos e inspiración para tu remodelación
                </h2>
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar proyectos">
                {GALLERY_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveCategory(cat);
                        setLightboxIdx(null);
                      }}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-zinc-900 text-white"
                          : "bg-[#F3F1EC] text-zinc-700 hover:bg-stone-200"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group text-left rounded-2xl overflow-hidden border border-stone-200 bg-[#FAF9F6] hover:shadow-md transition cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-200">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      {project.area}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6239]">
                      {project.category}
                    </span>
                    <h3 className="mt-1 font-display text-base font-medium text-zinc-900">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">{project.location}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Proceso de Trabajo */}
        <section id="proceso" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                Cómo Trabajamos
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-zinc-900 tracking-tight">
                Un proceso claro, puntual y sin sorpresas
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white border border-stone-200 p-6 space-y-3"
                >
                  <span className="font-display text-3xl font-light text-[#A67C52]">
                    {step.num}
                  </span>
                  <h3 className="font-display text-lg font-medium text-zinc-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de Cotización */}
        <QuoteSection
          selectedServices={selectedServices}
          onSelectedServicesChange={setSelectedServices}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 text-stone-300 border-t border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <HabitaLogo variant="light" size="sm" />
              <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
                Diseño, remodelación, pisos vinílicos, pérgolas, paneles WPC y paisajismo en El
                Salvador. Espacios pensados para durar.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                Navegación
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#servicios" className="hover:text-white transition">
                    Servicios
                  </a>
                </li>
                <li>
                  <a href="#proyectos" className="hover:text-white transition">
                    Proyectos
                  </a>
                </li>
                <li>
                  <a href="#proceso" className="hover:text-white transition">
                    Proceso de trabajo
                  </a>
                </li>
                <li>
                  <a href="#cotizar" className="hover:text-white transition">
                    Solicitar cotización
                  </a>
                </li>
                <li>
                  <Link href="/clientes" className="hover:text-white transition">
                    Base de Clientes (Panel)
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
                Contacto y Redes
              </p>
              <p className="text-stone-300">{config.whatsappDisplay}</p>
              <p className="text-stone-400">{config.email}</p>
              <p className="text-stone-400">{config.location}</p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs">
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 hover:text-white underline underline-offset-4"
                >
                  Instagram
                </a>
                <a
                  href={config.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 hover:text-white underline underline-offset-4"
                >
                  Facebook
                </a>
                <a
                  href={config.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-300 hover:text-white underline underline-offset-4"
                >
                  TikTok
                </a>
                <a
                  href={waGeneralHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
            <p>© {new Date().getFullYear()} Habita Studio. Todos los derechos reservados.</p>
            <p>San Salvador, El Salvador</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />

      {lightboxIdx !== null && (
        <Lightbox
          slides={filteredProjects.map((p) => ({
            src: p.image,
            title: p.title,
            subtitle: `${p.location} · ${p.area} — ${p.description}`,
          }))}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onIndexChange={setLightboxIdx}
          actionLabel="Cotizar proyecto similar"
          onAction={() => {
            const proj = filteredProjects[lightboxIdx];
            setLightboxIdx(null);
            if (proj) {
              const matchingService = SERVICES.find((s) => s.category === proj.category);
              if (matchingService) {
                handleQuoteService(matchingService.title);
              } else {
                const el = document.getElementById("cotizar");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }
            }
          }}
        />
      )}

      <ContactSettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
