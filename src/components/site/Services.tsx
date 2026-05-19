import { motion } from "framer-motion";
import { Home, Building2, ShieldCheck, Snowflake, Wrench, Droplets } from "lucide-react";
import shingles from "@/assets/shingles.jpg";
import commercial from "@/assets/commercial.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  { icon: Home, title: "Asphalt Shingle Roofing", body: "Architectural shingles rated for Manitoba wind and ice. Manufacturer-certified installs with transferable warranties." },
  { icon: Building2, title: "Commercial Flat Roofing", body: "TPO, EPDM and modified bitumen systems for retail, industrial and multi-unit properties across Winnipeg." },
  { icon: Snowflake, title: "Ice Dam & Snow Control", body: "Heat cable, ventilation re-design and ice-shield underlayments engineered for prairie winters." },
  { icon: Wrench, title: "Roof Repair & Restoration", body: "Targeted leak diagnostics, flashing and chimney rework — minimal disruption, documented results." },
  { icon: Droplets, title: "Eavestrough & Gutters", body: "Seamless aluminum and steel troughs with hidden hangers, leaf guard and downspout routing." },
  { icon: ShieldCheck, title: "Inspections & Reports", body: "Pre-purchase and insurance-grade reports with drone imagery and a written remediation plan." },
];

export function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease }}
          className="max-w-3xl"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--copper)] mb-4">02 — Services</div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
            Residential precision. <span className="italic gradient-ember-text">Commercial scale.</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-lg max-w-2xl">
            One crew, one foreman per project, one written warranty. From a single ridge cap to a 60,000 sq ft commercial deck.
          </p>
        </motion.div>

        {/* feature pair */}
        <div className="mt-20 grid lg:grid-cols-2 gap-6">
          {[{ img: shingles, kicker: "Residential", title: "Architectural shingle systems", copy: "Owens Corning, GAF & IKO. Cold-weather adhesive, ice-and-water shield to code +1." },
            { img: commercial, kicker: "Commercial", title: "Flat & low-slope roofing", copy: "TPO welds, parapet detailing, drainage planning. Lifetime serviceable membranes." }].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 60, filter: "blur(14px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card metal-border cubic-cinema transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.img
                  src={f.img}
                  alt={f.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2.2, ease }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <div className="absolute top-6 left-6 text-xs uppercase tracking-[0.3em] text-[var(--copper)]">{f.kicker}</div>
              </div>
              <div className="p-8">
                <h3 className="font-display text-3xl tracking-tight">{f.title}</h3>
                <p className="mt-3 text-muted-foreground">{f.copy}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* service grid */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/70 rounded-2xl overflow-hidden border border-border">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="group relative p-8 bg-card cubic-cinema transition-all hover:bg-secondary"
            >
              <motion.div
                whileHover={{ rotate: -6, scale: 1.08 }}
                transition={{ duration: 0.6, ease }}
                className="w-12 h-12 rounded-xl gradient-metal flex items-center justify-center shadow-[var(--shadow-cinema)] mb-6"
              >
                <s.icon className="w-5 h-5 text-background" />
              </motion.div>
              <h3 className="font-display text-2xl tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              <div className="mt-6 text-xs text-[var(--copper)] opacity-0 group-hover:opacity-100 cubic-cinema transition-opacity">
                Request scope →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
