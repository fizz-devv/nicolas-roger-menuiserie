import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, ShieldCheck, Star, Layers, DoorOpen, Thermometer } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const PILLARS = [
  {
    icon: Layers,
    title: "Plâtrerie & cloisons",
    text: "Pose de cloisons, doublages et finitions de joints pour l’aménagement intérieur.",
  },
  {
    icon: Thermometer,
    title: "Isolation & label RGE",
    text: "Travaux d’isolation réalisés par un artisan certifié RGE (Qualibat RGE).",
  },
  {
    icon: DoorOpen,
    title: "Menuiserie & fermetures",
    text: "Vente et pose de portes et portails, adaptés à vos ouvertures.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Bloc 1 : Hero sobre & artisanal */}
      <section className="mx-auto max-w-5xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-slatecraft-soft px-2.5 py-1 font-medium text-slatecraft">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Certifié RGE
              </span>
              <span className="inline-flex items-center gap-1 rounded-sm bg-oak-soft px-2.5 py-1 font-medium text-oak">
                <Star className="h-3.5 w-3.5 fill-oak text-oak" aria-hidden="true" />
                {BUSINESS.rating.value}/5 ({BUSINESS.rating.count} avis Google)
              </span>
            </div>

            <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-tight text-charcoal sm:text-5xl">
              Menuiserie &amp; plâtrerie à Longué-Jumelles.
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal-muted">
              Plaquiste, jointoyeur et menuisier indépendant depuis 2020. Cloisons,
              isolation, portes et portails dans le secteur de {BUSINESS.city}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-5 py-3 text-sm font-medium text-plaster-light transition-colors hover:bg-oak"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Appeler · {BUSINESS.phoneDisplay}</span>
              </a>
              <Link
                href="/prestations"
                className="inline-flex items-center gap-1.5 rounded-sm border hairline bg-plaster-light px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:bg-plaster-deep"
              >
                <span>Prestations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border hairline bg-plaster-deep shadow-subtle">
                <Image
                  src="/images/hero-platrerie-bois.jpg"
                  alt="Ambiance mur en enduit plâtre clair et huisserie en chêne naturel (illustration)"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-2 text-right text-[11px] text-charcoal-muted">
                Illustration d’ambiance (non contractuelle)
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Bloc 2 : 3 piliers métiers */}
      <section className="border-y hairline bg-plaster-light py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="space-y-2.5">
                  <Icon className="h-5 w-5 text-oak" strokeWidth={1.6} aria-hidden="true" />
                  <h2 className="font-serif text-xl font-medium text-charcoal">
                    {pillar.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-charcoal-muted">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bloc 3 : Bandeau contact rapide */}
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-sm border hairline bg-plaster-deep/60 p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-oak">
              Contact direct
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-charcoal">
              Un projet de travaux ?
            </h2>
            <p className="mt-1.5 text-sm text-charcoal-muted">
              {BUSINESS.hoursSummary} · {BUSINESS.addressStreet}, {BUSINESS.postalCode} {BUSINESS.city}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-oak px-5 py-3 text-sm font-medium text-plaster-light transition-colors hover:bg-oak-dark"
          >
            <span>Coordonnées &amp; accès</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
