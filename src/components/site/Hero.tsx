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
          alt="Professional roof installation by The Roofing Factory in Orlando, Florida"
          className="w-full h-full object-cover"
          fetchPriority="high"
          width={1920}
          height={1280}
        />
      </motion.div>

      {/* pink atmospheric overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,oklch(0.62_0.27_340/0.3),transparent_60%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/20 to-background" />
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
            className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-6"
          >
            <span className="w-8 h-px bg-[var(--pink)]" />
            Orlando, FL · Roof Smart, Choose Us
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60, filter: "blur(18px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease, delay: 0.55 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.95] tracking-tight text-balance max-w-5xl"
          >
            Orlando's <span className="italic gradient-ember-text">Most Trusted</span> Roofing Team.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.85 }}
            className="mt-8 max-w-xl text-lg text-muted-foreground"
          >
            Residential and commercial roofing across Central Florida — hurricane-grade installations,
            storm damage specialists, and insurance claim experts. Licensed, insured, and built on referrals.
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
              className="group inline-flex items-center gap-3 rounded-full px-7 py-4 bg-[var(--pink)] text-white font-medium shadow-[var(--shadow-pink)] hover:scale-[1.02] hover:shadow-[0_30px_80px_-15px_var(--pink)] cubic-cinema transition-all"
            >
              Get a Free Roof Inspection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 cubic-cinema transition-transform" />
            </a>
            <a
              href="tel:4079234523"
              className="inline-flex items-center gap-3 rounded-full px-7 py-4 border border-border/80 hover:border-[var(--pink)] cubic-cinema transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--pink)]" /> 407-923-4523
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-6 text-sm text-muted-foreground max-w-3xl"
          >
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[var(--pink)]" />
              <a href="mailto:gggh1010@hotmail.com" className="hover:text-foreground cubic-cinema transition-colors">gggh1010@hotmail.com</a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[var(--pink)]" />
              <span>Mon–Sat · 7:00 – 18:00</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-[var(--pink)] opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-[var(--pink)]" />
              </span>
              24/7 storm emergency response
            </div>
          </motion.div>
        </div>
      </motion.div>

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
