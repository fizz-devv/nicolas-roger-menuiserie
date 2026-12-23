import Link from "next/link";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function Footer() {
  return (
    <footer className="border-t hairline bg-plaster-deep pb-24 pt-12 md:pb-12">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-serif text-lg font-medium text-charcoal">
            {BUSINESS.name}
          </p>
          <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-oak">
            {BUSINESS.subtitle}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
            {BUSINESS.category}
            <br />
            {BUSINESS.certification}
          </p>
          <p className="mt-2 text-xs text-charcoal-muted">
            SIRET {BUSINESS.siret}
          </p>
        </div>

        <div className="space-y-2.5 text-sm text-charcoal-muted">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal">
            Coordonnées
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
            <span>{BUSINESS.fullAddress}</span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
            <a href={BUSINESS.phoneHref} className="hover:text-charcoal">
              {BUSINESS.phoneDisplay}
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-oak" aria-hidden="true" />
            <a href={BUSINESS.emailHref} className="break-all hover:text-charcoal">
              {BUSINESS.email}
            </a>
          </p>
        </div>

        <div className="space-y-2.5 text-sm text-charcoal-muted">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-charcoal">
            Horaires & liens
          </p>
          <p>{BUSINESS.hoursSummary}</p>
          <div className="flex flex-col gap-1.5 pt-1">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-charcoal hover:text-oak"
            >
              <span>Itinéraire Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-charcoal hover:text-oak"
            >
              <span>Page Facebook</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link href="/contact" className="text-charcoal hover:text-oak">
              Page Contact & Accès
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-5xl border-t hairline px-5 pt-5 text-xs text-charcoal-muted sm:px-8">
        <p>
          © {new Date().getFullYear()} {BUSINESS.name} — {BUSINESS.subtitle} · Longué-Jumelles (49).
          Visuels d’illustration d’ambiance non contractuels.
        </p>
      </div>
    </footer>
  );
}
