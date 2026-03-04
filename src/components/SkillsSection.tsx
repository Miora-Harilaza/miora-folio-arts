import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  {
    name: "React.js",
    level: 85,
    category: "Développement",
    icon: "⚛️",
    color: "hsl(186 100% 50%)",
  },
  {
    name: "JavaScript",
    level: 80,
    category: "Développement",
    icon: "🟡",
    color: "hsl(50 100% 55%)",
  },
  {
    name: "C#",
    level: 90,
    category: "Développement",
    icon: "🟣",
    color: "hsl(270 80% 65%)",
  },
  {
    name: "Java",
    level: 75,
    category: "Développement",
    icon: "☕",
    color: "hsl(20 90% 55%)",
  },
  {
    name: "Adobe Photoshop",
    level: 88,
    category: "Design",
    icon: "🎨",
    color: "hsl(210 100% 60%)",
  },
  {
    name: "UI/UX Design",
    level: 82,
    category: "Design",
    icon: "✏️",
    color: "hsl(300 80% 65%)",
  },
];

function SkillCard({ skill, index, inView }: { skill: typeof skills[0]; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-glass rounded-2xl p-6 group hover:border-primary/30 transition-all duration-300"
    >
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: `${skill.color}15` }}
        >
          {skill.icon}
        </div>
        <div>
          <h3 className="font-semibold text-foreground">{skill.name}</h3>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ background: `${skill.color}20`, color: skill.color }}
          >
            {skill.category}
          </span>
        </div>
        <div className="ml-auto font-display font-bold text-xl" style={{ color: skill.color }}>
          {skill.level}%
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)` }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Compétences
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Mon stack technique
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Technologies maîtrisées pour créer des solutions performantes et esthétiques
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
