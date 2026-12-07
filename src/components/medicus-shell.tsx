import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Ambulance, ArrowRight, ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoSrc from "@/assets/medicus24h-logo.png";
import { services, whatsapp, portal } from "@/lib/medicus-content";

const logo = { url: logoSrc };
const anchors = [
  ["Início", "/"],
  ["Sobre nós", "/sobre"],
  ["Telemedicina", "/telemedicina"],
  ["Contato", "/contato"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/92 shadow-[0_8px_30px_-12px_rgba(15,43,54,0.12)] backdrop-blur-md"
          : "border-border/70 bg-background/95 backdrop-blur"
      }`}
    >
      <div
        className={`mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 transition-all duration-300 sm:px-6 lg:flex lg:px-8 ${
          scrolled ? "py-2.5" : "py-3.5"
        }`}
      >
        <Link to="/" aria-label="Médicus24h - Início" className="min-w-0 shrink-0 lg:mr-auto">
          <img
            src={logo.url}
            alt="Médicus24h – Soluções em Saúde"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? "h-10 sm:h-11" : "h-12 sm:h-14"
            }`}
          />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {anchors.slice(0, 2).map(([label, href]) => (
            <Link
              key={href}
              to={href}
              className="py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
            >
              {label}
            </Link>
          ))}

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
              aria-controls="service-menu"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
            >
              <span>Serviços</span>
              <ChevronDown
                className={`size-4 text-slate-400 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-brand-deep" : ""
                }`}
              />
            </button>
            {servicesOpen && (
              <div id="service-menu" className="absolute left-1/2 top-full z-30 w-[34rem] -translate-x-1/2 pt-2">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-[0_20px_50px_-15px_rgba(15,43,54,0.18)] animate-enter-up">
                  <div className="grid grid-cols-2 gap-1">
                    {services.map(([Icon, title, , path]) => (
                      <Link
                        to={path}
                        key={title}
                        onClick={() => setServicesOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-soft/75 hover:text-brand-deep"
                      >
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-soft text-primary">
                          <Icon className="size-3.5" />
                        </span>
                        <span className="leading-snug">{title}</span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    to="/servicos"
                    onClick={() => setServicesOpen(false)}
                    className="mt-2 flex items-center justify-between border-t border-slate-100 px-3 py-2.5 text-sm font-bold text-brand-deep transition-colors hover:text-brand-coral"
                  >
                    <span>Todas as soluções</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {anchors.slice(2).map(([label, href]) => (
            <Link
              key={href}
              to={href}
              className="py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
            >
              {label}
            </Link>
          ))}

          <a
            href={portal}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-bold text-primary transition-colors hover:text-brand-deep"
          >
            <span>PortalMédicus24h</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </nav>

        <div className="hidden gap-2.5 xl:flex">
          <Button asChild className="rounded-full px-5 font-bold">
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <Phone className="size-4" />
              <span>Fale Conosco</span>
            </a>
          </Button>
          <Button asChild variant="emergency" className="rounded-full px-5 font-bold">
            <a href="tel:+558333400425">
              <Ambulance className="size-4" />
              <span>Urgência Médica</span>
            </a>
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            asChild
            variant="emergency"
            size="icon"
            className="size-10 rounded-full xl:hidden"
            aria-label="Urgência Médica"
          >
            <a href="tel:+558333400425">
              <Ambulance className="size-4" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-10 rounded-full text-brand-deep lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200/80 bg-white px-5 pb-6 pt-4 shadow-xl lg:hidden animate-enter-up">
          <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Navegação móvel">
            {anchors.map(([l, h]) => (
              <Link
                onClick={() => setOpen(false)}
                key={h}
                to={h}
                className="flex items-center justify-between rounded-xl px-3.5 py-3 font-semibold text-slate-800 transition-colors hover:bg-brand-soft hover:text-brand-deep"
              >
                <span>{l}</span>
                <ArrowRight className="size-4 text-slate-400" />
              </Link>
            ))}
            <Link
              onClick={() => setOpen(false)}
              to="/servicos"
              className="flex items-center justify-between rounded-xl px-3.5 py-3 font-semibold text-slate-800 transition-colors hover:bg-brand-soft hover:text-brand-deep"
            >
              <span>Serviços</span>
              <ArrowRight className="size-4 text-slate-400" />
            </Link>
            <a
              href={portal}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl px-3.5 py-3 font-bold text-primary transition-colors hover:bg-brand-soft"
            >
              <span>PortalMédicus24h</span>
              <ArrowUpRight className="size-4" />
            </a>
            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
              <Button asChild className="rounded-full font-bold">
                <a href={whatsapp}>WhatsApp</a>
              </Button>
              <Button asChild variant="emergency" className="rounded-full font-bold">
                <a href="tel:+558333400425">Urgência</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-deep px-4 pb-10 pt-16 text-primary-foreground sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-flex rounded-xl bg-white px-4 py-2.5 shadow-sm">
            <img src={logo.url} alt="Médicus24h" className="h-11 w-auto object-contain" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
            Médicus24h – Soluções em Saúde
          </p>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em]">Navegação</h3>
          <div className="mt-4 grid gap-2.5 text-sm text-primary-foreground/70">
            {anchors.map(([l, h]) => (
              <Link key={h} to={h} className="transition-colors hover:text-primary-foreground">
                {l}
              </Link>
            ))}
            <a
              href={portal}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-primary-foreground"
            >
              <span>PortalMédicus24h</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em]">Serviços</h3>
          <div className="mt-4 grid gap-2.5 text-sm text-primary-foreground/70">
            {services
              .slice(0, 6)
              .map(([, t, , path]) => (
                <Link
                  to={path}
                  key={t}
                  className="transition-colors hover:text-primary-foreground"
                >
                  {t}
                </Link>
              ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.12em]">Contato</h3>
          <div className="mt-4 grid gap-2.5 text-sm text-primary-foreground/70">
            <a href="tel:+558333400425" className="transition-colors hover:text-primary-foreground">
              (83) 3340-0425
            </a>
            <a href={whatsapp} className="transition-colors hover:text-primary-foreground">
              (83) 99102-2983
            </a>
            <a
              href="mailto:contato@medicus24h.com.br"
              className="transition-colors hover:text-primary-foreground"
            >
              contato@medicus24h.com.br
            </a>
            <p className="text-primary-foreground/60">João Pessoa/PB</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:justify-between">
        <p>© 2026 Médicus24h. Todos os direitos reservados.</p>
        <p>Cuidado, segurança e proximidade.</p>
      </div>
    </footer>
  );
}
