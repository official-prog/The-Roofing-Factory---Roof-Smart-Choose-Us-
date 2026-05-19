import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const items = [
  { quote: "Crew showed up at 6:45, plywood down by noon, shingles on by sundown. Not one piece of debris left on the lawn.", name: "Marcus L.", role: "River Heights · Residential" },
  { quote: "We had three quotes. Unger was the only company that climbed up before pricing. Two winters in and not a single ice dam.", name: "Priya S.", role: "Bridgwater · Residential" },
  { quote: "Replaced 18,000 sq ft of TPO over a working warehouse. Zero downtime, zero leaks, finished a day early.", name: "Dean K.", role: "St. Boniface Industrial · Commercial" },
];

export function Testimonials() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.55_0.18_30/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--copper)] mb-4">04 — Word of mouth</div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
            What Winnipeg <span className="italic gradient-ember-text">says about the work.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, x: -60, rotateY: -12 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.1, ease, delay: i * 0.15 }}
              whileHover={{ y: -6, rotateY: 2 }}
              style={{ transformPerspective: 1200 }}
              className="relative p-8 rounded-2xl border border-border bg-card metal-border shadow-[var(--shadow-cinema)] cubic-cinema transition-all"
            >
              <div className="absolute -top-3 -left-3 w-12 h-12 rounded-xl gradient-ember-text bg-[var(--copper)] flex items-center justify-center shadow-[var(--shadow-ember)]">
                <Quote className="w-5 h-5 text-background" />
              </div>
              <div className="flex gap-1 mb-5 text-[var(--copper)]">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <blockquote className="font-display text-xl leading-snug text-balance">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-sm">
                <div className="font-medium">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
