import { motion } from "framer-motion";
import { TextSwapButton } from "@/components/ui/TextSwapButton";
import { BlinkingCursor } from "@/components/ui/BlinkingCursor";
import { StatusDot } from "@/components/ui/StatusDot";
import { CornerAccent } from "@/components/decorative/CornerAccent";
import { ArrowRight, ClipboardCheck, ChevronDown } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

const springConfig = {
  mass: 1,
  stiffness: 120,
  damping: 14,
};

const offers = [
  { to: "/services/ai-agents", label: "Custom AI Agents" },
  { to: "/services/ai-integrations", label: "AI Integrations" },
  { to: "/services/grok-bot-setup", label: "Grok Bot Setup" },
];

export const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section id="hero" className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      <div className="absolute inset-0 bg-noise" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className="relative z-10 container mx-auto max-w-5xl px-6 py-16 md:py-24">
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", ...springConfig, delay: 0.2 }}
        >
          <motion.div
            className="mb-6 font-mono text-lg text-primary glow-amber"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            &gt;_ Fort Smith, Arkansas
          </motion.div>

          <motion.h1
            className="mb-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", ...springConfig, delay: 0.3 }}
          >
            Put AI to work
            <br />
            <span className="text-primary glow-amber">for your business.</span>
            <BlinkingCursor className="hidden md:inline-block" />
          </motion.h1>

          <motion.p
            className="mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", ...springConfig, delay: 0.4 }}
          >
            Dre sets up custom AI agents and integrations for local businesses. About 10 years in sales. Start with one workflow, then keep it running.
          </motion.p>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            {offers.map((offer) => (
              <Link
                key={offer.to}
                to={offer.to}
                className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground hover:border-primary hover:text-primary"
              >
                {offer.label}
              </Link>
            ))}
          </div>

          <motion.div
            className="mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <StatusDot status="available" label="Accepting automation audits" />
          </motion.div>

          <motion.div
            className="flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", ...springConfig, delay: 0.6 }}
          >
            <TextSwapButton
              defaultText="Find What to Automate"
              hoverText="take the quiz()"
              variant="primary"
              size="lg"
              icon={<ClipboardCheck size={20} />}
              onClick={() => navigate("/quiz")}
            />
            <TextSwapButton
              defaultText="Talk With Dre"
              hoverText="dial 479-221-0524"
              variant="outline"
              size="lg"
              icon={<ArrowRight size={20} />}
              onClick={() => {
                window.location.href = "tel:+14792210524";
              }}
            />
          </motion.div>
        </motion.div>

        <CornerAccent position="tl" size={40} className="opacity-40" />
        <CornerAccent position="tr" size={40} className="opacity-40" />
        <CornerAccent position="bl" size={40} className="opacity-40" />
        <CornerAccent position="br" size={40} className="opacity-40" />
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-primary glow-amber" strokeWidth={2} />
        </motion.div>
      </motion.div>
    </section>
  );
};
