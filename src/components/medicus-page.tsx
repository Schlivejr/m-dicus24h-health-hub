import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { Header, Footer } from "@/components/medicus-shell";
import { Button } from "@/components/ui/button";
import { services, whatsapp } from "@/lib/medicus-content";
import cuidadoHumanizadoSrc from "@/assets/cuidado-humanizado.jpg";

export function pageHead(title: string, description: string, path: string) {
  return {
    meta: [
      { title: `${title} | Médicus24h` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Médicus24h` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function MedicusPage({
  title,
  description,
  kind = "service",
  image = cuidadoHumanizadoSrc,
  objectPosition = "object-[50%_20%]",
  highlights,
}: {
  title: string;
  description: string;
  kind?: "service" | "about" | "services" | "contact";
  image?: string;
  objectPosition?: string;
  highlights?: readonly string[];
}) {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] bg-white">
        <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-brand-soft/80 via-brand-soft/40 to-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl animate-enter-up">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep transition-colors hover:text-brand-coral"
            >
              <ArrowLeft className="size-4" />
              <span>Voltar ao início</span>
            </Link>
            <p className="mt-7 text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
              Médicus24h · Soluções em Saúde
            </p>
            <h1 className="mt-3 max-w-4xl text-3xl font-extrabold leading-[1.1] text-brand-deep sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.75] text-slate-600 sm:text-lg">
              {description}
            </p>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            {kind === "services" ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {services.map(([Icon, name, text, path, img, objPos], idx) => (
                  <article
                    key={path}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_8px_28px_-12px_rgba(15,43,54,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_24px_48px_-16px_rgba(15,43,54,0.16)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={img}
                        alt={name}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] ${objPos}`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/35 via-transparent to-transparent"
                      />
                    </div>
                    <div className="relative z-10 -mt-7 flex items-end justify-between px-6">
                      <span className="grid size-13 place-items-center rounded-2xl border-4 border-white bg-brand-coral text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                        <Icon className="size-5.5" />
                      </span>
                      <span className="pb-1 text-xs font-extrabold tracking-widest text-slate-300">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                      <h2 className="text-xl font-extrabold leading-snug text-brand-deep">
                        {name}
                      </h2>
                      <p className="mt-2.5 flex-1 text-sm leading-[1.68] text-slate-600">{text}</p>
                      <div className="mt-6 border-t border-slate-100 pt-4">
                        <Link
                          to={path}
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
                ))}
              </div>
            ) : kind === "contact" ? (
              <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className="space-y-6 rounded-3xl border border-slate-200/80 bg-slate-50/60 p-8">
                  <h2 className="text-2xl font-extrabold text-brand-deep">Unidade João Pessoa</h2>
                  <p className="flex gap-3 text-slate-700 leading-7">
                    <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                    <span>
                      Rua Quintino Bocaiúva, 739
                      <br />
                      Torre · João Pessoa - PB
                    </span>
                  </p>
                  <div className="grid gap-3 pt-1">
                    <a
                      href="tel:+558333400425"
                      className="flex items-center gap-3 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
                    >
                      <Phone className="size-5 text-primary" />
                      <span>(83) 3340-0425</span>
                    </a>
                    <a
                      href={whatsapp}
                      className="flex items-center gap-3 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
                    >
                      <Phone className="size-5 text-primary" />
                      <span>(83) 99102-2983</span>
                    </a>
                    <a
                      href="mailto:contato@medicus24h.com.br"
                      className="flex items-center gap-3 text-sm font-semibold text-slate-700 transition-colors hover:text-brand-deep"
                    >
                      <Mail className="size-5 shrink-0 text-primary" />
                      <span>contato@medicus24h.com.br</span>
                    </a>
                  </div>
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-brand-coral px-7 font-bold text-white hover:bg-brand-coral/90"
                  >
                    <a href={whatsapp} target="_blank" rel="noreferrer">
                      <span>Fale conosco pelo WhatsApp</span>
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </div>
                <iframe
                  title="Localização da Médicus24h em João Pessoa"
                  src="https://maps.google.com/maps?q=Rua%20Quintino%20Bocaiuva%20739%20Torre%20Joao%20Pessoa%20PB&output=embed"
                  loading="lazy"
                  className="min-h-96 w-full rounded-3xl border border-slate-200/80 shadow-md"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-900/6">
                  <img
                    src={image}
                    alt={title}
                    className={`aspect-[4/3] w-full object-cover ${objectPosition}`}
                    loading="lazy"
                  />
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold text-brand-deep">
                    Cuidado próximo de você
                  </h2>
                  <div className="mt-3 h-1 w-14 rounded-full bg-brand-coral" />
                  <p className="mt-6 text-base leading-[1.8] text-slate-600">
                    {kind === "about"
                      ? "A sua saúde e bem-estar são a nossa maior motivação. Trabalhamos com dedicação e compromisso para que você se sinta acolhido, seguro e confiante em todas as etapas do seu tratamento."
                      : "Converse com nossa equipe para conhecer a disponibilidade, os detalhes do serviço e a solução mais adequada às suas necessidades."}
                  </p>
                  {highlights && highlights.length > 0 && (
                    <ul className="mt-6 space-y-3 text-sm font-semibold text-brand-deep">
                      {highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Button
                    asChild
                    size="lg"
                    className="mt-8 rounded-full bg-brand-coral px-7 font-bold text-white hover:bg-brand-coral/90"
                  >
                    <a href={whatsapp} target="_blank" rel="noreferrer">
                      <span>Fale com a Médicus24h</span>
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
