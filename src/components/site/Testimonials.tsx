import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const items = [
  { quote: "After Hurricane Ian left us with a badly damaged roof, The Roofing Factory handled everything — from the inspection to the insurance claim. They were done in two days and the work is flawless.", name: "Carlos M.", role: "Kissimmee · Residential" },
  { quote: "Best roofing company in Orlando, hands down. They showed up on time, finished ahead of schedule, and left my driveway cleaner than they found it. Five stars every time.", name: "Sandra R.", role: "Winter Park · Residential" },
  { quote: "We needed a full TPO re-roof on our 22,000 sq ft warehouse in Sanford. Zero business interruption, on budget, and sealed tight through the next rainy season.", name: "James T.", role: "Sanford Industrial · Commercial" },
];

export function Testimonials() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.62_0.27_340/0.15),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease }}
          className="max-w-3xl mb-16"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-4">04 Word of Mouth</div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight text-balance">
            What Orlando <span className="italic gradient-ember-text">says about our work.</span>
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
              <div
                className="absolute -top-3 -left-3 w-12 h-12 rounded-xl flex items-center justify-center shadow-[var(--shadow-pink)]"
                style={{ background: "var(--gradient-brand)" }}
              >
                <Quote className="w-5 h-5 text-white" />
              </div>
              <div className="flex gap-1 mb-5 text-[var(--pink)]">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <blockquote className="font-display text-xl leading-snug text-balance">"{t.quote}"</blockquote>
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
