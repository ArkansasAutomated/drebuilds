import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";

const links = [
  { to: "/services/ai-agents", label: "AI agents" },
  { to: "/services/ai-integrations", label: "Integrations" },
  { to: "/services/grok-bot-setup", label: "Grok Bot setup" },
  { to: "/partnership", label: "Monthly" },
  { to: "/quiz", label: "Quiz" },
  { to: "/about", label: "About" },
];

export const SiteNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link to="/" className="font-mono text-sm font-bold tracking-wider md:text-base">
          DRE<span className="text-primary">BUILDS</span>
        </Link>
        <div className="hidden items-center gap-5 text-sm lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a
            href="tel:+14792210524"
            className="hidden items-center gap-2 border border-border px-3 py-2 text-sm sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <Link
            to="/audit"
            className="bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground md:px-4"
          >
            Free audit
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-border lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="py-1 text-muted-foreground hover:text-primary"
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/industries/home-services" onClick={() => setOpen(false)} className="py-1 text-muted-foreground">
              Home services
            </Link>
            <Link to="/industries/dental-medical" onClick={() => setOpen(false)} className="py-1 text-muted-foreground">
              Dental and medical
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
