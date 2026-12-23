import type { Metadata } from "next";
import { ShieldCheck, Star, ExternalLink, Building2 } from "lucide-react";
import { BUSINESS, SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "L’artisan",
  description: `Informations vérifiées sur ${BUSINESS.legalName}, artisan certifié RGE à ${BUSINESS.city} (SIRET ${BUSINESS.siret}).`,
  alternates: {
    canonical: `${SITE_URL}/entreprise`,
  },
};

export default function EntreprisePage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.14em] text-oak">Entreprise</p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
          L’artisan
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
          Entreprise individuelle implantée à {BUSINESS.city} ({BUSINESS.department}).
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Bloc 1 : Fiche officielle */}
        <section className="rounded-sm border hairline bg-plaster-light p-7">
          <div className="flex items-center gap-2 text-oak">
            <Building2 className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="font-serif text-xl font-medium text-charcoal">
              Informations légales
            </h2>
          </div>

          <dl className="mt-5 space-y-3.5 text-sm">
            <div className="border-b hairline pb-3">
              <dt className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                Dénomination
              </dt>
              <dd className="mt-0.5 font-medium text-charcoal">{BUSINESS.legalName}</dd>
            </div>
            <div className="border-b hairline pb-3">
              <dt className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                Statut &amp; création
              </dt>
              <dd className="mt-0.5 text-charcoal">
                Entrepreneur individuel · Créé le {BUSINESS.createdAt}
              </dd>
            </div>
            <div className="border-b hairline pb-3">
              <dt className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                SIRET
              </dt>
              <dd className="mt-0.5 font-mono text-charcoal">{BUSINESS.siret}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                Certification
              </dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 rounded-sm bg-slatecraft-soft px-2.5 py-1 text-xs font-medium text-slatecraft">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BUSINESS.certification}</span>
              </dd>
            </div>
          </dl>
        </section>

        {/* Bloc 2 : Réputation publique */}
        <section className="flex flex-col justify-between rounded-sm border hairline bg-plaster-light p-7">
          <div>
            <div className="flex items-center gap-2 text-oak">
              <Star className="h-5 w-5 fill-oak" aria-hidden="true" />
              <h2 className="font-serif text-xl font-medium text-charcoal">
                Avis clients vérifiés
              </h2>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-serif text-5xl font-medium text-charcoal">
                {BUSINESS.rating.value}/5
              </span>
              <span className="text-sm text-charcoal-muted">
                sur Google ({BUSINESS.rating.count} avis)
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
              Consultez directement la fiche Google Maps pour lire les retours clients
              et la page Facebook pour suivre les actualités de l’entreprise.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-charcoal px-4 py-2.5 text-sm font-medium text-plaster-light transition-colors hover:bg-oak"
            >
              <span>Fiche Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border hairline bg-plaster px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-plaster-deep"
            >
              <span>Page Facebook</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
