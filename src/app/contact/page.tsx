import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Navigation, ExternalLink } from "lucide-react";
import { BUSINESS, SITE_URL } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact & Accès",
  description: `Contactez ${BUSINESS.name} (${BUSINESS.subtitle}) au ${BUSINESS.phoneDisplay} ou par e-mail. ${BUSINESS.fullAddress}.`,
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.14em] text-oak">Coordonnées</p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
          Contact &amp; accès
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
          Joignable du lundi au vendredi pour vos projets de plâtrerie, isolation et menuiserie.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Bloc 1 : Coordonnées directes */}
        <section className="rounded-sm border hairline bg-plaster-light p-7">
          <h2 className="font-serif text-xl font-medium text-charcoal">
            Joindre Nicolas Roger
          </h2>

          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-oak" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                  Téléphone
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-0.5 block text-base font-medium text-charcoal hover:text-oak"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-oak" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                  E-mail
                </p>
                <a
                  href={BUSINESS.emailHref}
                  className="mt-0.5 block break-all font-medium text-charcoal hover:text-oak"
                >
                  {BUSINESS.email}
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <ExternalLink className="mt-0.5 h-5 w-5 shrink-0 text-oak" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-charcoal-muted">
                  Réseaux
                </p>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block font-medium text-charcoal hover:text-oak"
                >
                  Page Facebook officielle
                </a>
              </div>
            </li>
          </ul>
        </section>

        {/* Bloc 2 : Adresse, horaires & Google Maps */}
        <section className="flex flex-col justify-between rounded-sm border hairline bg-plaster-light p-7">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-oak">
                <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Adresse
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                {BUSINESS.addressStreet}
                <br />
                {BUSINESS.postalCode} {BUSINESS.city}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-oak">
                <Clock className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Horaires
                </h2>
              </div>
              <dl className="mt-2 space-y-1.5 text-sm">
                {BUSINESS.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4 border-b hairline pb-1.5 last:border-none">
                    <dt className="text-charcoal-muted">{row.days}</dt>
                    <dd className="font-medium text-charcoal">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-charcoal px-5 py-3 text-sm font-medium text-plaster-light transition-colors hover:bg-oak"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <span>Ouvrir l’itinéraire sur Google Maps</span>
          </a>
        </section>
      </div>
    </div>
  );
}
