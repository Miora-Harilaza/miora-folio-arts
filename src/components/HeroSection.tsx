import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Twitter } from "lucide-react";
import avatarImg from "@/assets/avatar.jpg";

import type { Variants } from "framer-motion";

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="order-2 md:order-1"
        >
          <motion.span
            variants={fadeUp}
            className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-6"
          >
            Développeur & Designer Graphique
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-foreground">Bonjour, je suis</span>
            <br />
            <span className="text-gradient-primary">Miora Harilaza</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg"
          >
            Je crée des expériences numériques captivantes alliant développement logiciel 
            de qualité et design graphique professionnel. De l'idée au pixel final.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="px-7 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all glow-primary"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:border-primary hover:text-primary transition-colors"
            >
              Me contacter
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-5">
            {[
              { icon: Github, href: "#", label: "GitHub" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Twitter, href: "#", label: "Twitter" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative">
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" />
            <div className="absolute -inset-4 rounded-full border border-primary/10" />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 glow-primary"
            >
              <img
                src={avatarImg}
                alt="Miora Harilaza"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Badge cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute -left-8 top-1/3 card-glass rounded-2xl px-4 py-2 flex items-center gap-2 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Disponible
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 }}
              className="absolute -right-8 bottom-1/3 card-glass rounded-2xl px-4 py-2 text-xs font-semibold text-gradient-primary"
            >
              3+ ans d'exp.
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground text-xs"
      >
        <span>Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}
