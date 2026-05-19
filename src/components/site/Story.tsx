import { motion } from "framer-motion";
import { Award, ShieldCheck, BadgeCheck, Hammer } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const milestones = [
  { year: "1998", title: "Founded on Speers Rd", body: "Started as a two-truck residential crew serving north Winnipeg." },
  { year: "2006", title: "Commercial division", body: "Expanded to TPO and modified bitumen for industrial clients." },
  { year: "2014", title: "Drone documentation", body: "Every project receives pre- and post-install aerial inspection." },
  { year: "2023", title: "25 years, 4,200+ roofs", body: "Manufacturer-certified, BBB-accredited, fully insured and WCB covered." },
];

const badges = [
  { icon: ShieldCheck, label: "BBB A+" },
  { icon: Award, label: "GAF Certified" },
  { icon: BadgeCheck, label: "IKO ShieldPro" },
  { icon: Hammer, label: "WCB Insured" },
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
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--copper)] mb-4">05 — The story</div>
            <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
              Twenty-five winters. <span className="italic gradient-ember-text">One standard.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-xl">
              Unger Roofing has been Winnipeg-based since 1998. We don't subcontract installs, we don't pad warranties, and we put the foreman's mobile number on the contract.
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
                <span className="absolute -left-[37px] top-2 w-3 h-3 rounded-full bg-[var(--copper)] shadow-[0_0_18px_var(--copper)]" />
                <div className="text-xs uppercase tracking-[0.3em] text-[var(--copper)]">{m.year}</div>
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
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Warranty, in plain language</div>
            <p className="mt-4 font-display text-2xl leading-snug">
              10-year workmanship. Up to 50-year material. One page, no footnotes — signed by the owner.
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
                <div className="w-12 h-12 rounded-xl gradient-metal flex items-center justify-center shadow-[var(--shadow-cinema)]">
                  <b.icon className="w-5 h-5 text-background" />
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
