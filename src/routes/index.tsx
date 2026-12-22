import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Ambulance,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Dumbbell,
  Facebook,
  HeartHandshake,
  House,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Phone,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { portal } from "@/lib/medicus-content";
import logoSrc from "@/assets/medicus24h-logo.png";
import heroBannerSrc from "@/assets/banner1.jpg";
import heroVideoSrc from "@/assets/loopmedicus24h.mp4";
import ambulanceSrc from "@/assets/ambulancia.jpg";
import protectedSrc from "@/assets/area-protegida.jpg";
import careSrc from "@/assets/assistencia-domiciliar.jpg";
import atendimentoMedicoSrc from "@/assets/Atendimento-medico.jpg";
import clinicaMedicaSrc from "@/assets/clinica-medica.jpg";
import cuidadoHumanizadoSrc from "@/assets/cuidado-humanizado.jpg";
import enfermagemDomiciliarSrc from "@/assets/enfermagem-domiciliar.jpg";
import fisioterapiaDomiciliarSrc from "@/assets/fisioterapia-domiciliar.jpg";
import telemedicinaSrc from "@/assets/Telemedicina.jpg";

const whatsapp = "https://wa.me/5583994064312";
const phone = "tel:+558332400425";

const serviceCards = [
  {
    index: "01",
    title: "Área Protegida",
    text: "Assistência médica contínua para empresas, escolas, condomínios e eventos.",
    image: protectedSrc,
    objectPosition: "object-[40%_22%]",
    icon: ShieldCheck,
    href: "/servicos/area-protegida",
  },
  {
    index: "02",
    title: "Remoções Médicas",
    text: "Transporte seguro e humanizado, com equipe e equipamentos adequados.",
    image: ambulanceSrc,
    objectPosition: "object-[52%_48%]",
    icon: Ambulance,
    href: "/servicos/remocao-medica",
  },
  {
    index: "03",
    title: "Telemedicina",
    text: "Atendimento médico online, com praticidade, conforto e segurança.",
    image: telemedicinaSrc,
    objectPosition: "object-[52%_28%]",
    icon: Monitor,
    href: "/telemedicina",
  },
  {
    index: "04",
    title: "Atendimento Médico",
    text: "Consultas e acompanhamento médico em diversas especialidades.",
    image: atendimentoMedicoSrc,
    objectPosition: "object-[58%_22%]",
    icon: Stethoscope,
    href: "/servicos",
  },
  {
    index: "05",
    title: "Clínica Médica",
    text: "Consultas médicas, avaliação clínica completa e acompanhamento contínuo com equipe qualificada.",
    image: clinicaMedicaSrc,
    objectPosition: "object-[45%_22%]",
    icon: Stethoscope,
    href: "/servicos/clinica-medica",
  },
  {
    index: "06",
    title: "Pronto Atendimento a Domicílio",
    text: "Cuidados médicos ágeis no conforto da sua casa, sem necessidade de deslocamento.",
    image: heroBannerSrc,
    objectPosition: "object-[28%_18%]",
    icon: House,
    href: "/servicos/pronto-atendimento-domiciliar",
  },
  {
    index: "07",
    title: "Cuidadores de Pacientes",
    text: "Acompanhamento dedicado para idosos e pacientes em recuperação nas rotinas diárias.",
    image: careSrc,
    objectPosition: "object-[55%_16%]",
    icon: HeartHandshake,
    href: "/servicos/cuidadores-de-pacientes",
  },
  {
    index: "08",
    title: "Enfermagem Domiciliar",
    text: "Procedimentos e cuidados técnicos de enfermagem em casa, seguindo protocolos de segurança.",
    image: enfermagemDomiciliarSrc,
    objectPosition: "object-[52%_35%]",
    icon: Syringe,
    href: "/servicos/enfermagem-domiciliar",
  },
  {
    index: "09",
    title: "Fisioterapia em Domicílio e Hospitais",
    text: "Reabilitação motora e respiratória personalizada no conforto do lar ou em ambiente hospitalar.",
    image: fisioterapiaDomiciliarSrc,
    objectPosition: "object-[50%_48%]",
    icon: Dumbbell,
    href: "/servicos/fisioterapia-domiciliar",
  },
] as const;

const heroPillars = [
  {
    icon: ShieldCheck,
    title: "Segurança e Agilidade",
    subtitle: "Protocolos ágeis de resposta",
  },
  {
    icon: Users,
    title: "Equipe Especializada",
    subtitle: "Profissionais qualificados",
  },
  {
    icon: Clock3,
    title: "Suporte Contínuo",
    subtitle: "Prontidão 24 horas por dia",
  },
] as const;

const differentiators = [
  {
    icon: HeartHandshake,
    title: "Atendimento Humanizado",
    description: "Acolhimento próximo, escuta ativa e cuidado centrado em cada paciente.",
  },
  {
    icon: Clock3,
    title: "Agilidade na Resposta",
    description: "Atuação coordenada para reduzir o tempo de atendimento em momentos decisivos.",
  },
  {
    icon: CheckCircle2,
    title: "Qualidade e Segurança",
    description: "Estrutura moderna, frota equipada e rigor técnico em todos os procedimentos.",
  },
  {
    icon: MapPin,
    title: "Cobertura em João Pessoa e Região",
    description: "Presença local consolidada para atender pessoas, empresas e eventos.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Médicus24h | Soluções completas em saúde" },
      {
        name: "description",
        content:
          "Atendimento médico, remoções, telemedicina e Área Protegida em João Pessoa e região. Fale com a equipe Médicus24h.",
      },
      { property: "og:title", content: "Médicus24h | Soluções completas em saúde" },
      {
        property: "og:description",
        content:
          "Soluções em saúde para pessoas e empresas, com agilidade, segurança e equipe qualificada.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ssr" | "hidden" | "visible">("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("visible");
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setState("visible");
      return;
    }
    setState("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setState("visible");
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state === "ssr" ? undefined : state}
      className={`reveal-section ${className}`}
    >
      {children}
    </div>
  );
}

function HomeHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/92 shadow-[0_8px_30px_-12px_rgba(15,43,54,0.12)] backdrop-blur-md"
          : "border-b border-slate-200/50 bg-white"
      }`}
    >
      {/* Top utility bar */}
      <div className="hidden bg-brand-deep text-white/90 md:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-2 text-[12px] font-medium tracking-[0.01em]">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={phone}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 text-primary" />
              <span>(83) 3240-0425</span>
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 text-primary" />
              <span>(83) 99406-4312</span>
            </a>
            <span className="inline-flex items-center gap-2 text-white/75">
              <MapPin className="size-3.5 text-primary" />
              <span>João Pessoa – PB e Região</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/medicus24h_/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            >
              <Instagram className="size-3.5" />
              <span>medicus24h_</span>
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-white"
            >
              <Facebook className="size-3.5" />
              <span>Médicus 24 horas</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "py-2.5" : "py-3.5"
        }`}
      >
        <Link to="/" aria-label="Médicus24h - início" className="shrink-0">
          <img
            src={logoSrc}
            alt="Médicus24h — Soluções em Saúde"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? "h-11 sm:h-12" : "h-12 sm:h-14"
            }`}
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Menu principal">
          <Link
            to="/"
            className="relative py-2 text-sm font-bold text-brand-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-coral"
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setServicesOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen(!servicesOpen)}
              className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
            >
              Serviços
              <ChevronDown
                className={`size-4 text-slate-400 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-brand-deep" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 top-full z-30 w-[34rem] -translate-x-1/2 pt-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-[0_20px_50px_-15px_rgba(15,43,54,0.18)] animate-enter-up">
                  <Link
                    to="/servicos"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-brand-deep transition-colors hover:bg-brand-soft"
                  >
                    <span>Todas as soluções</span>
                    <ArrowRight className="size-4 text-primary" />
                  </Link>
                  <div className="my-1.5 h-px bg-slate-100" />
                  <div className="grid grid-cols-2 gap-1">
                    {serviceCards.map((s) => {
                      const Icon = s.icon;
                      return (
                        <Link
                          key={s.title}
                          to={s.href}
                          onClick={() => setServicesOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-soft/70 hover:text-brand-deep"
                        >
                          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-soft text-primary">
                            <Icon className="size-3.5" />
                          </span>
                          <span className="leading-snug">{s.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/servicos/area-protegida"
            className="py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
          >
            Área Protegida
          </Link>
          <Link
            to="/sobre"
            className="py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
          >
            Sobre
          </Link>
          <Link
            to="/contato"
            className="py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
          >
            Contato
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={portal}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-brand-deep transition-colors hover:bg-brand-soft xl:inline-flex"
          >
            <span>Portal</span>
            <ArrowUpRight className="size-3.5 text-primary" />
          </a>
          <Button
            asChild
            className="h-10 rounded-full bg-brand-coral px-5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-coral/92 hover:shadow-md"
          >
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <Phone className="size-4" />
              <span>Solicitar Orçamento</span>
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={phone}
            aria-label="Ligar para a Médicus24h"
            className="grid size-10 place-items-center rounded-full bg-brand-soft text-brand-deep transition-colors hover:bg-brand-soft/80"
          >
            <Phone className="size-4" />
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="size-10 rounded-full text-brand-deep"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="border-t border-slate-200/80 bg-white px-5 pb-6 pt-4 shadow-xl lg:hidden animate-enter-up"
          aria-label="Menu móvel"
        >
          <div className="grid gap-1">
            {(
              [
                ["Home", "/"],
                ["Serviços", "/servicos"],
                ["Área Protegida", "/servicos/area-protegida"],
                ["Sobre", "/sobre"],
                ["Contato", "/contato"],
              ] as const
            ).map(([label, to]) => (
              <Link
                key={to}
                onClick={() => setOpen(false)}
                to={to}
                className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold text-slate-800 transition-colors hover:bg-brand-soft hover:text-brand-deep"
              >
                <span>{label}</span>
                <ArrowRight className="size-4 text-slate-400" />
              </Link>
            ))}
            <div className="my-1 rounded-2xl bg-slate-50 p-2">
              <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                Nossas Soluções
              </p>
              <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                {serviceCards.map((s) => (
                  <Link
                    key={s.title}
                    to={s.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-white hover:text-brand-deep"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            <a
              href={portal}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold text-primary transition-colors hover:bg-brand-soft"
            >
              <span>Portal Médicus24h</span>
              <ArrowUpRight className="size-4" />
            </a>
          </div>

          <div className="mt-4 grid gap-2.5 border-t border-slate-100 pt-4">
            <Button
              asChild
              size="lg"
              className="w-full rounded-full bg-brand-coral font-bold text-white shadow-sm hover:bg-brand-coral/90"
            >
              <a href={whatsapp} target="_blank" rel="noreferrer">
                <Phone className="size-4" />
                <span>Solicitar Orçamento</span>
              </a>
            </Button>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1 text-xs font-medium text-slate-500">
              <a href={phone} className="inline-flex items-center gap-1.5 hover:text-brand-deep">
                <Phone className="size-3.5 text-primary" /> (83) 3240-0425
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-primary" /> João Pessoa – PB
              </span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function HomePage() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  const ensureVideoPlays = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    if (video.paused) {
      void video.play().catch(() => {});
    }
  };

  useEffect(() => {
    ensureVideoPlays();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <HomeHeader />

      <main>
        {/* HERO — Cinematic Native Video Background */}
        <section
          id="inicio"
          className="relative isolate flex min-h-[580px] items-center overflow-hidden bg-brand-deep lg:min-h-[660px]"
        >
          {/* Seamless native HTML5 looping background video (no controls or spinner) */}
          <video
            ref={heroVideoRef}
            src={heroVideoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={heroBannerSrc}
            onLoadedData={ensureVideoPlays}
            onCanPlay={ensureVideoPlays}
            aria-hidden="true"
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Cinematic brand-deep scrim for legibility over video */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[oklch(0.20_0.06_205_/_0.90)] via-[oklch(0.24_0.065_205_/_0.72)] to-[oklch(0.20_0.06_205_/_0.38)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[oklch(0.18_0.055_205_/_0.70)] via-transparent to-[oklch(0.18_0.055_205_/_0.35)]"
          />

          <div className="relative mx-auto flex w-full max-w-7xl flex-col justify-between gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-end lg:py-24">
            {/* Hero Copy */}
            <div className="max-w-2xl animate-enter-up">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/12 px-4 py-1.5 text-xs font-bold tracking-[0.08em] text-white shadow-xs backdrop-blur-md">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brand-coral opacity-80 animate-pulse-ring" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand-coral" />
                </span>
                <span className="uppercase">Médicus24h · Soluções em Saúde</span>
              </div>

              <h1 className="mt-6 text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]">
                Soluções completas em saúde para{" "}
                <span className="text-[oklch(0.76_0.16_25)]">pessoas e empresas</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.72] text-white/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.25)] sm:text-lg">
                Atendimento médico, remoções, telemedicina e Área Protegida, com agilidade,
                segurança e equipe qualificada.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="group h-13 rounded-full bg-brand-coral px-7 text-base font-bold text-white shadow-[0_14px_34px_-8px_oklch(0.56_0.19_25_/_0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-coral/92 hover:shadow-[0_18px_40px_-8px_oklch(0.56_0.19_25_/_0.75)]"
                >
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    <Phone className="size-4.5" />
                    <span>Fale com a nossa equipe</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-13 rounded-full border-white/35 bg-white/12 px-6 text-base font-bold text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-brand-deep"
                >
                  <a href="#servicos">Conhecer soluções</a>
                </Button>
              </div>
            </div>

            {/* Subtle glass status badge on desktop */}
            <div className="inline-flex w-fit items-center gap-3.5 self-start rounded-2xl border border-white/20 bg-brand-deep/65 px-5 py-3.5 text-white shadow-xl backdrop-blur-md lg:self-end">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15 text-white">
                <Ambulance className="size-5" />
              </span>
              <div>
                <p className="text-sm font-extrabold leading-tight text-white">
                  Atendimento 24 horas
                </p>
                <p className="mt-0.5 text-xs font-medium text-white/80">
                  João Pessoa – PB e Região
                </p>
              </div>
              <a
                href={phone}
                className="ml-2 hidden items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-brand-coral sm:inline-flex"
              >
                <Phone className="size-3.5" />
                <span>(83) 3240-0425</span>
              </a>
            </div>
          </div>
        </section>

        {/* TRUST PILLARS — Spaced Horizontal Strip Below Hero */}
        <section
          aria-label="Diferenciais de atendimento"
          className="border-b border-slate-200/80 bg-white px-4 py-7 sm:px-6 sm:py-9"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-slate-200/80">
            {heroPillars.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="flex items-center gap-4 md:justify-center md:px-8 first:md:justify-start first:md:pl-0 last:md:justify-end last:md:pr-0"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand-deep ring-1 ring-primary/15">
                  <Icon className="size-5.5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="text-base font-extrabold leading-snug text-brand-deep">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SOLUTIONS SECTION */}
        <section id="servicos" className="bg-slate-50/75 px-4 py-20 sm:px-6 lg:py-28">
          <Reveal className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                  Nossas Soluções
                </p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-brand-deep sm:text-4xl lg:text-[2.6rem]">
                  Nossas Soluções em Saúde
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
                  Estrutura, tecnologia e equipe preparada para um atendimento de excelência.
                </p>
              </div>
              <Link
                to="/servicos"
                className="group inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-brand-deep shadow-xs transition-all duration-200 hover:border-brand-deep/30 hover:bg-brand-soft/60 md:self-auto"
              >
                <span>Ver todas as soluções</span>
                <ArrowRight className="size-4 text-brand-coral transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {serviceCards.map(
                ({ index, title, text, image, objectPosition, icon: Icon, href }) => (
                  <article
                    key={title}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_28px_-12px_rgba(15,43,54,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_48px_-16px_rgba(15,43,54,0.16)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${objectPosition}`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/35 via-transparent to-transparent"
                      />
                    </div>

                    {/* Non-clipped icon badge overlapping image & content cleanly */}
                    <div className="relative z-10 -mt-7 flex items-end justify-between px-6">
                      <span className="grid size-13 place-items-center rounded-2xl border-4 border-white bg-brand-coral text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                        <Icon className="size-5.5" />
                      </span>
                      <span className="pb-1 text-xs font-extrabold tracking-widest text-slate-300">
                        {index}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                      <h3 className="text-xl font-extrabold leading-snug text-brand-deep">
                        {title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-slate-600">{text}</p>
                      <div className="mt-6 border-t border-slate-100 pt-4">
                        <Link
                          to={href}
                          className="inline-flex w-full items-center justify-between text-sm font-extrabold text-brand-deep transition-colors group-hover:text-brand-coral"
                        >
                          <span>Saiba mais</span>
                          <span className="grid size-8 place-items-center rounded-full bg-brand-soft text-brand-deep transition-all duration-200 group-hover:bg-brand-coral group-hover:text-white">
                            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>
          </Reveal>
        </section>

        {/* WHY CHOOSE US — Deep Executive Teal Panel */}
        <section className="relative isolate overflow-hidden bg-brand-deep px-4 py-20 text-white sm:px-6 lg:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.58_0.11_205_/_0.32),_transparent_58%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full bg-brand-coral/15 blur-3xl"
          />

          <Reveal className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Art-directed portrait */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/15">
                <div className="aspect-[4/3] w-full lg:aspect-[4/4.6]">
                  <img
                    src={cuidadoHumanizadoSrc}
                    alt="Profissional de saúde Médicus24h em atendimento humanizado"
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-brand-deep/80 px-4 py-3 backdrop-blur-md">
                  <span className="h-8 w-1 rounded-full bg-brand-coral" />
                  <div>
                    <p className="text-sm font-bold text-white">Cuidado próximo e humanizado</p>
                    <p className="text-xs text-white/75">
                      Assistência dedicada em cada etapa do atendimento
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Differentiators Grid */}
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                Diferenciais Médicus24h
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.5rem]">
                Por que escolher a Médicus24h?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                Unimos rigor clínico, estrutura pronta para responder rápido e atendimento acolhedor
                para cuidar de vidas com excelência.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {differentiators.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="group rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-xs transition-all duration-300 hover:border-white/25 hover:bg-white/[0.1]"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-white/12 text-white ring-1 ring-white/15 transition-colors duration-200 group-hover:bg-brand-coral">
                      <Icon className="size-5.5" />
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold leading-snug text-white">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ABOUT SECTION */}
        <section id="sobre" className="px-4 py-20 sm:px-6 lg:py-28">
          <Reveal className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                Sobre nós
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-brand-deep sm:text-4xl lg:text-[2.5rem]">
                A Médicus24h
              </h2>
              <div className="mt-4 h-1 w-14 rounded-full bg-brand-coral" />

              <p className="mt-6 text-base leading-[1.78] text-slate-600 sm:text-[1.0625rem]">
                Somos uma empresa de soluções em saúde, com foco em atendimento médico de qualidade,
                segurança e agilidade. Atuamos na assistência à saúde de pessoas e empresas, com uma
                estrutura moderna, equipe qualificada e compromisso com a vida.
              </p>

              <ul className="mt-6 space-y-3 text-sm font-semibold text-brand-deep">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span>Estrutura moderna e frota equipada para pronto atendimento</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 shrink-0 text-primary" />
                  <span>Equipe médica e assistencial comprometida com a vida</span>
                </li>
              </ul>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="group mt-8 h-12 rounded-full border-brand-coral/80 px-7 text-sm font-extrabold text-brand-coral transition-all duration-200 hover:border-brand-coral hover:bg-brand-coral hover:text-white"
              >
                <Link to="/sobre">
                  <span>Conheça nossa história</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-[2rem] bg-slate-100 shadow-[0_24px_60px_-20px_rgba(15,43,54,0.2)] ring-1 ring-slate-900/6">
                <div className="aspect-[16/10] w-full">
                  <img
                    src={ambulanceSrc}
                    alt="Ambulância equipada Médicus24h em João Pessoa"
                    loading="lazy"
                    className="h-full w-full object-cover object-[52%_48%]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-deep/70 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white/95 sm:bottom-5 sm:left-6 sm:right-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-brand-deep/75 px-3.5 py-1.5 backdrop-blur-md">
                    <Ambulance className="size-3.5 text-primary" />
                    <span>Frota própria equipada</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-deep/75 px-3.5 py-1.5 backdrop-blur-md">
                    <MapPin className="size-3.5 text-primary" />
                    <span>João Pessoa – PB e Região</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* SCULPTED CTA BANNER */}
        <section className="px-4 pb-20 sm:px-6 lg:pb-24">
          <Reveal className="mx-auto max-w-7xl">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-coral via-brand-coral to-[oklch(0.46_0.19_22)] px-6 py-10 text-white shadow-[0_28px_64px_-22px_oklch(0.56_0.19_25_/_0.5)] sm:px-12 sm:py-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full border border-white/15 bg-white/[0.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 right-24 size-64 rounded-full bg-white/[0.05] blur-2xl"
              />

              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white/95 backdrop-blur-xs">
                    <CalendarDays className="size-3.5" />
                    <span>Atendimento Corporativo &amp; Eventos</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-[2.15rem]">
                    Precisa de uma solução em saúde para sua empresa ou evento?
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    Fale com a nossa equipe e receba uma proposta personalizada para a sua demanda.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="group h-13 rounded-full bg-white px-7 text-base font-extrabold text-brand-coral shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95"
                  >
                    <a href={whatsapp} target="_blank" rel="noreferrer">
                      <Phone className="size-4.5" />
                      <span>Solicitar Orçamento</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* PRE-FOOTER CONTACT STRIP */}
        <section id="contato" className="border-t border-slate-200/80 bg-slate-50/70 px-4 py-12 sm:px-6">
          <div className="mx-auto grid max-w-7xl items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-base font-extrabold text-brand-deep">
                Médicus24h — Soluções em Saúde
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="size-4 text-primary" />
                <span>João Pessoa – PB e Região</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end">
              <a
                href={phone}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-primary/40 hover:text-brand-deep"
              >
                <Phone className="size-4 text-primary" />
                <span>(83) 3240-0425</span>
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-primary/40 hover:text-brand-deep"
              >
                <Phone className="size-4 text-primary" />
                <span>(83) 99406-4312</span>
              </a>
              <a
                href="mailto:contato@medicus24h.com.br"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:border-primary/40 hover:text-brand-deep"
              >
                <Mail className="size-4 text-primary" />
                <span>contato@medicus24h.com.br</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* EXECUTIVE FOOTER */}
      <footer className="bg-brand-deep px-4 pb-10 pt-16 text-white/80 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="inline-flex rounded-xl bg-white px-4 py-2.5 shadow-sm">
              <img src={logoSrc} alt="Médicus24h" className="h-11 w-auto object-contain" />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Soluções completas em saúde para pessoas, famílias, empresas e eventos em João Pessoa
              e região.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/medicus24h_/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Médicus24h"
                className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/8 text-white/85 transition-colors hover:bg-white hover:text-brand-deep"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook Médicus24h"
                className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/8 text-white/85 transition-colors hover:bg-white hover:text-brand-deep"
              >
                <Facebook className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/servicos" className="transition-colors hover:text-white">
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="transition-colors hover:text-white">
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link to="/contato" className="transition-colors hover:text-white">
                  Contato
                </Link>
              </li>
              <li>
                <a
                  href={portal}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>Portal Médicus24h</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Soluções
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {serviceCards.map((s) => (
                <li key={s.title}>
                  <Link to={s.href} className="transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
              Atendimento
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <a href={phone} className="transition-colors hover:text-white">
                  (83) 3240-0425
                </a>
              </li>
              <li>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-white"
                >
                  (83) 99406-4312 (WhatsApp)
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@medicus24h.com.br"
                  className="transition-colors hover:text-white"
                >
                  contato@medicus24h.com.br
                </a>
              </li>
              <li className="text-white/60">João Pessoa – PB e Região</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row">
          <p>© 2026 Médicus24h. Todos os direitos reservados.</p>
          <p>Cuidado, segurança e proximidade.</p>
        </div>
      </footer>

      {/* Floating WhatsApp CTA with subtle pulse */}
      <a
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Fale com a Médicus24h pelo WhatsApp"
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-brand-coral p-3.5 text-white shadow-[0_14px_34px_-8px_oklch(0.56_0.19_25_/_0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-coral/95 sm:px-5 sm:py-3.5"
      >
        <span className="relative flex size-6 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-white/40 animate-pulse-ring"
          />
          <Phone className="relative size-5" />
        </span>
        <span className="hidden pr-0.5 text-sm font-bold sm:inline">Fale conosco</span>
      </a>
    </div>
  );
}
