import { Phone, Navigation, Mail } from "lucide-react";
import { BUSINESS } from "@/lib/business";

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t hairline bg-plaster-light/95 px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-col items-center justify-center gap-1 rounded-sm bg-charcoal py-2 text-[11px] font-medium text-plaster-light active:bg-oak"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={BUSINESS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-sm border hairline bg-plaster py-2 text-[11px] font-medium text-charcoal active:bg-plaster-deep"
        >
          <Navigation className="h-4 w-4 text-oak" aria-hidden="true" />
          <span>Itinéraire</span>
        </a>
        <a
          href={BUSINESS.emailHref}
          className="flex flex-col items-center justify-center gap-1 rounded-sm border hairline bg-plaster py-2 text-[11px] font-medium text-charcoal active:bg-plaster-deep"
        >
          <Mail className="h-4 w-4 text-oak" aria-hidden="true" />
          <span>E-mail</span>
        </a>
      </div>
    </div>
  );
}
