import { motion } from "framer-motion";
import { Home, Building2, ShieldCheck, CloudLightning, Wrench, FileSearch } from "lucide-react";
import shingles from "@/assets/shingles.jpg";
import commercial from "@/assets/commercial.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  { icon: Home, title: "Residential Roof Installation", body: "Asphalt shingles, tile, and metal roofing systems built for Florida's heat, UV, and hurricane seasons. Manufacturer-certified installs with transferable warranties." },
  { icon: Building2, title: "Commercial Roofing", body: "TPO, EPDM, and modified bitumen flat-roof systems for retail, industrial, and multi-unit properties across Central Florida." },
  { icon: CloudLightning, title: "Storm Damage Repair", body: "Hurricane and wind-damage specialists. Rapid response, emergency tarping, and full restoration with insurance documentation support." },
  { icon: Wrench, title: "Roof Repair & Restoration", body: "Targeted leak diagnostics, flashing repair, and chimney rework. Documented results with before-and-after reporting." },
  { icon: ShieldCheck, title: "Insurance Claim Assistance", body: "We work directly with your insurance adjuster. Detailed damage reports, photo evidence, and scope-of-work documentation to maximize your claim." },
  { icon: FileSearch, title: "Free Roof Inspections", body: "Pre-purchase, post-storm, and insurance-grade inspections. Drone imagery and a full written remediation plan at no cost." },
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
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-4">02 Services</div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
            Residential quality. <span className="italic gradient-ember-text">Commercial scale.</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-lg max-w-2xl">
            One dedicated crew per project, one foreman on-site, one written warranty. From a single repair to a full commercial deck — we build roofs that outlast Florida's toughest seasons.
          </p>
        </motion.div>

        {/* feature pair */}
        <div className="mt-20 grid lg:grid-cols-2 gap-6">
          {[{ img: shingles, kicker: "Residential", title: "Hurricane-rated shingle systems", copy: "GAF, Owens Corning & CertainTeed. Impact-resistant shingles, peel-and-stick underlayments, and 130 mph wind ratings — Florida Building Code compliant." },
            { img: commercial, kicker: "Commercial", title: "Flat & low-slope roofing", copy: "TPO welds, parapet detailing, and drainage planning. Long-life membranes built for Central Florida's heavy rain seasons." }].map((f, i) => (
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
                <div className="absolute top-6 left-6 text-xs uppercase tracking-[0.3em] text-[var(--pink)]">{f.kicker}</div>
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
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-[var(--shadow-cinema)]"
                style={{ background: "var(--gradient-brand)" }}
              >
                <s.icon className="w-5 h-5 text-white" />
              </motion.div>
              <h3 className="font-display text-2xl tracking-tight">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              <div className="mt-6 text-xs text-[var(--pink)] opacity-0 group-hover:opacity-100 cubic-cinema transition-opacity">
                Request a quote →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
