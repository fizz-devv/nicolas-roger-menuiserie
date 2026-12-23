import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { BUSINESS, SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Prestations",
  description: `Prestations de plâtrerie, cloisons, joints, isolation RGE, portes et portails par ${BUSINESS.name} à ${BUSINESS.city}.`,
  alternates: {
    canonical: `${SITE_URL}/prestations`,
  },
};

export default function PrestationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.14em] text-oak">Savoir-faire</p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
          Prestations
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
          Activités déclarées de l’entreprise {BUSINESS.legalName}, basée à {BUSINESS.city}.
        </p>
      </div>

      {/* Bloc 1 : Plâtrerie, cloisons & isolation */}
      <section className="mt-12 grid items-center gap-8 border-t hairline pt-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border hairline bg-plaster-deep">
            <Image
              src="/images/detail-cloisons.jpg"
              alt="Détail de cloison sèche et finition plâtre lisse sous pente (illustration)"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <p className="mt-1.5 text-[11px] text-charcoal-muted">
            Illustration d’ambiance (non contractuelle)
          </p>
        </div>

        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-1.5 rounded-sm bg-slatecraft-soft px-2.5 py-1 text-xs font-medium text-slatecraft">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{BUSINESS.certification}</span>
          </div>
          <h2 className="mt-3 font-serif text-2xl font-medium text-charcoal">
            Plâtrerie, cloisons &amp; isolation
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-charcoal-muted">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
              <span>Vente et pose de cloisons et cloisons de doublage</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
              <span>Travaux de plaquiste et jointoyeur</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
              <span>Travaux d’isolation (artisan certifié RGE)</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Bloc 2 : Menuiserie & fermetures */}
      <section className="mt-12 grid items-center gap-8 border-t hairline pt-10 md:grid-cols-12 md:gap-12">
        <div className="order-2 md:order-1 md:col-span-7">
          <h2 className="font-serif text-2xl font-medium text-charcoal">
            Menuiserie, portes &amp; portails
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-charcoal-muted">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
              <span>Travaux de menuiserie</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
              <span>Vente et pose de portes</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
              <span>Vente et pose de portails</span>
            </li>
          </ul>

          <div className="mt-8 rounded-sm border hairline bg-plaster-light p-5 text-sm text-charcoal-muted">
            <p>
              Pour toute demande de renseignement ou de devis, contactez directement
              Nicolas Roger au{" "}
              <a href={BUSINESS.phoneHref} className="font-medium text-charcoal hover:text-oak">
                {BUSINESS.phoneDisplay}
              </a>{" "}
              ou par e-mail.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-oak hover:text-oak-dark"
            >
              <span>Voir les coordonnées</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="order-1 md:order-2 md:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border hairline bg-plaster-deep">
            <Image
              src="/images/detail-menuiserie.jpg"
              alt="Détail de porte en chêne naturel posée dans un mur en plâtre mat (illustration)"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <p className="mt-1.5 text-[11px] text-charcoal-muted">
            Illustration d’ambiance (non contractuelle)
          </p>
        </div>
      </section>
    </div>
  );
}
