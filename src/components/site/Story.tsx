import { motion } from "framer-motion";
import { Award, ShieldCheck, BadgeCheck, Hammer } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const milestones = [
  { year: "Founded", title: "Born in Orlando, FL", body: "Started with a passionate crew committed to delivering quality roofing across Central Florida — and never stopped growing." },
  { year: "Growth", title: "Expanded to commercial roofing", body: "Took on large-scale commercial projects across the Orlando metro, earning a reputation for on-time delivery and zero-leak results." },
  { year: "Storm Ready", title: "Hurricane damage specialists", body: "After major storm seasons, we built a dedicated rapid-response division for wind and water damage repair with insurance claim support." },
  { year: "Today", title: "1,000+ roofs across Central Florida", body: "Fully licensed, insured, and Florida Building Code certified. A team of 15+ professionals in our iconic pink trucks — impossible to miss." },
];

const badges = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Award, label: "FL Building Code" },
  { icon: BadgeCheck, label: "Storm Certified" },
  { icon: Hammer, label: "5-Star Rated" },
];

export function Story() {
  return (
    <section id="story" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-[1.1fr_1fr] gap-16 items-start">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease }}
          >
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-4">05 Our Story</div>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
              Built on trust. <span className="italic gradient-ember-text">Proven by results.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-xl">
              The Roofing Factory was built on a simple promise — deliver exceptional craftsmanship, stand behind every job, and treat every homeowner's property like our own. Our pink trucks have become a symbol of quality across Central Florida.
            </p>
          </motion.div>

          <ol className="mt-14 relative border-l border-border pl-8 space-y-12">
            {milestones.map((m, i) => (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, x: -30, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, ease, delay: i * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[37px] top-2 w-3 h-3 rounded-full bg-[var(--pink)] shadow-[0_0_18px_var(--pink)]" />
                <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)]">{m.year}</div>
                <h3 className="font-display text-2xl mt-1">{m.title}</h3>
                <p className="text-muted-foreground mt-2 max-w-md">{m.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-32 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease }}
            className="p-8 rounded-2xl border border-border bg-card metal-border"
          >
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Our Guarantee</div>
            <p className="mt-4 font-display text-2xl leading-snug">
              Workmanship warranty on every job. Manufacturer material warranties up to 50 years. No fine print — just a straight deal signed by the owner.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4" style={{ perspective: 1000 }}>
            {badges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, z: -120, rotateX: 20 }}
                whileInView={{ opacity: 1, z: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.2, ease, delay: i * 0.12 }}
                animate={{ y: [0, -6, 0] }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-2xl border border-border bg-card flex flex-col items-center gap-3 text-center"
                style={{ animationDuration: `${4 + i}s` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-[var(--shadow-cinema)]"
                  style={{ background: "var(--gradient-brand)" }}
                >
                  <b.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-sm font-medium">{b.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
