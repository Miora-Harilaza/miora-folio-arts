import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Layers, Award } from "lucide-react";

const stats = [
  { value: "3+", label: "Années d'expérience" },
  { value: "10+", label: "Projets réalisés" },
  { value: "2", label: "Domaines d'expertise" },
  { value: "100%", label: "Satisfaction client" },
];

const highlights = [
  { icon: Code2, title: "Développement", desc: "Applications web et logiciels de bureau robustes" },
  { icon: Palette, title: "Design Graphique", desc: "Identités visuelles et supports marketing impactants" },
  { icon: Layers, title: "Architecture", desc: "Conception MVC et systèmes bien structurés" },
  { icon: Award, title: "Qualité", desc: "Code propre, design précis et livraisons soignées" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            À Propos
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Qui suis-je ?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl font-semibold mb-4">
              <span className="text-gradient-primary">RANDRIANANTENAINA</span> Miora Harilaza
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Je suis un développeur et designer graphique passionné, alliant la rigueur technique 
              du développement logiciel à la créativité du design visuel. Mon approche holistique 
              me permet de concevoir des solutions numériques cohérentes de bout en bout.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Spécialisé dans le développement d'applications avec C#, Java et React.js, 
              je crée également des identités visuelles percutantes et des supports de communication 
              professionnels avec Adobe Photoshop.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Travailler ensemble
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="card-glass rounded-2xl p-5 hover:border-primary/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={20} />
                </div>
                <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="card-glass rounded-2xl p-6 text-center">
              <div className="font-display text-3xl font-bold text-gradient-primary mb-1">{stat.value}</div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
