import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Phone, Mail, Clock } from "lucide-react";
import heroRoof from "@/assets/hero-roof.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[720px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <img
          src={heroRoof}
          alt="Cinematic aerial view of a freshly installed shingle roof at sunset by Unger Roofing Winnipeg"
          className="w-full h-full object-cover"
          fetchPriority="high"
          width={1920}
          height={1280}
        />
      </motion.div>

      {/* atmospheric layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,oklch(0.7_0.18_45/0.35),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/10 to-background" />
      <div className="absolute inset-0 grain" />

      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-24 px-6"
      >
        <div className="mx-auto max-w-7xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease, delay: 0.4 }}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[var(--copper)] mb-6"
          >
            <span className="w-8 h-px bg-[var(--copper)]" />
            Winnipeg · Established Craftsmanship
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60, filter: "blur(18px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease, delay: 0.55 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.95] tracking-tight text-balance max-w-5xl"
          >
            Roofs built to <span className="italic gradient-ember-text">outlast</span> the prairie sky.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.85 }}
            className="mt-8 max-w-xl text-lg text-muted-foreground"
          >
            Residential and commercial roofing across Winnipeg — engineered for forty-below winters,
            warrantied in plain language, installed with quiet precision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 18 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.2, ease, delay: 1.05 }}
            style={{ transformPerspective: 800 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full px-7 py-4 bg-[var(--copper)] text-[var(--primary-foreground)] font-medium shadow-[var(--shadow-ember)] hover:scale-[1.02] hover:shadow-[0_30px_80px_-15px_var(--copper)] cubic-cinema transition-all"
            >
              Request a Free Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 cubic-cinema transition-transform" />
            </a>
            <a
              href="tel:2042330002"
              className="inline-flex items-center gap-3 rounded-full px-7 py-4 border border-border/80 hover:border-[var(--copper)] cubic-cinema transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--copper)]" /> 204-233-0002
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-6 text-sm text-muted-foreground max-w-3xl"
          >
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[var(--copper)]" />
              <a href="mailto:info@ungerroofing.ca" className="hover:text-foreground cubic-cinema transition-colors">info@ungerroofing.ca</a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[var(--copper)]" />
              <span>Mon–Fri · 7:00 – 17:00</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[var(--accent)] opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-[var(--accent)]" />
              </span>
              24/7 emergency response
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground/70"
      >
        scroll
      </motion.div>
    </section>
  );
}
