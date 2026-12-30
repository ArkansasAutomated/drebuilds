import { Link } from "react-router-dom";
import { ClipboardCheck, Phone } from "lucide-react";

export const MobileCtaBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
    <div className="mx-auto flex max-w-6xl gap-2">
      <a
        href="tel:+14792210524"
        className="inline-flex flex-1 items-center justify-center gap-2 border border-border px-3 py-3 text-sm font-semibold"
      >
        <Phone className="h-4 w-4" />
        Call Dre
      </a>
      <Link
        to="/audit"
        className="inline-flex flex-1 items-center justify-center gap-2 bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground"
      >
        <ClipboardCheck className="h-4 w-4" />
        Free audit
      </Link>
    </div>
  </div>
);
