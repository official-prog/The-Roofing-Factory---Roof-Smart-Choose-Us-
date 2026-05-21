import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;
const areas = [
  "Orlando", "Winter Park", "Kissimmee", "Sanford", "Altamonte Springs",
  "Maitland", "Oviedo", "Lake Mary", "Longwood", "Casselberry",
  "Apopka", "Clermont", "Windermere", "Dr. Phillips", "Conway",
  "Edgewood", "Belle Isle", "Pine Hills", "Waterford Lakes", "Celebration",
];

export function ServiceArea() {
  return (
    <section id="area" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-4">06 Service Area</div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
            Based in Orlando. <span className="italic gradient-ember-text">Serving all of Central Florida.</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-xl">
            Our team covers Orange, Osceola, Seminole, and Lake counties. Free on-site assessments for all residential and commercial properties in our service area — just give us a call.
          </p>

          <div className="mt-10 flex flex-wrap gap-2">
            {areas.map((a, i) => (
              <motion.span
                key={a}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: i * 0.04 }}
                className="px-3 py-1.5 text-xs rounded-full border border-border text-muted-foreground hover:border-[var(--pink)] hover:text-[var(--pink)] cubic-cinema transition-colors cursor-default"
              >
                {a}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 60 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.4, ease }}
          className="relative aspect-square rounded-3xl border border-border overflow-hidden metal-border bg-card"
        >
          {/* abstract map */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,oklch(0.18_0.015_300),oklch(0.10_0.010_300))]" />
          <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 400 400" fill="none">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="oklch(0.62 0.27 340 / 0.15)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path d="M0 220 Q 100 180 200 210 T 400 200" stroke="oklch(0.62 0.27 340 / 0.5)" strokeWidth="1.2" fill="none" />
            <path d="M0 260 Q 150 240 250 270 T 400 250" stroke="oklch(0.62 0.27 340 / 0.3)" strokeWidth="1" fill="none" />
            <path d="M200 0 L 200 400" stroke="oklch(0.62 0.27 340 / 0.25)" strokeWidth="0.8" strokeDasharray="4 6" />
          </svg>

          {/* glowing marker */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.6 }}
            className="absolute top-[46%] left-[52%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative">
              <span className="absolute inset-0 w-16 h-16 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-[var(--pink)]/30 animate-ping" />
              <span className="absolute inset-0 w-24 h-24 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-[var(--pink)]/10 animate-pulse" />
              <div
                className="relative w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_40px_var(--pink)]"
                style={{ background: "var(--gradient-brand)" }}
              >
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs uppercase tracking-[0.25em] text-[var(--pink)]">
                Orlando, FL · 32807
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
