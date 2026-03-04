import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const skills = [
  { name: "React.js", level: 85, category: "Développement", icon: "⚛️", color: "#61DAFB" },
  { name: "JavaScript", level: 80, category: "Développement", icon: "JS", color: "#F7DF1E" },
  { name: "C#", level: 90, category: "Développement", icon: "C#", color: "#9B4F96" },
  { name: "Java", level: 75, category: "Développement", icon: "☕", color: "#007396" },
  { name: "Adobe Photoshop", level: 88, category: "Design", icon: "Ps", color: "#31A8FF" },
  { name: "Adobe Illustrator", level: 84, category: "Design", icon: "Ai", color: "#FF9A00" },
  { name: "UI/UX Design", level: 82, category: "Design", icon: "UX", color: "#FF61E6" },
  { name: "FL Studio", level: 78, category: "Media", icon: "🎧", color: "#FF8800" },
  { name: "Movavi", level: 70, category: "Media", icon: "🎬", color: "#FF4D4D" },
];

function SkillCard({ skill, index, inView }) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.7, 
        delay: index * 0.1,
        ease: [0.21, 1.11, 0.27, 1] 
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative bg-gradient-to-br from-background/80 to-background/40 backdrop-blur-xl border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
    >
      {/* Élément décoratif animé */}
      <motion.div
        animate={{
          scale: isHovered ? 1.2 : 1,
          opacity: isHovered ? 0.15 : 0.08,
        }}
        transition={{ duration: 0.4 }}
        className="absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl"
        style={{ backgroundColor: skill.color || "#3B82F6" }}
      />
      
      {/* Contenu */}
      <div className="relative z-10">
        {/* Header avec icône animée */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{
                scale: isHovered ? 1.1 : 1,
                rotate: isHovered ? [0, -10, 10, 0] : 0,
              }}
              transition={{ duration: 0.5 }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center font-semibold text-lg border border-primary/10 group-hover:border-primary/30 transition-colors"
            >
              <span className="filter drop-shadow-lg">{skill.icon}</span>
            </motion.div>
            
            <div>
              <motion.h3 
                animate={{ x: isHovered ? 5 : 0 }}
                transition={{ duration: 0.3 }}
                className="font-bold text-foreground text-lg"
              >
                {skill.name}
              </motion.h3>
              <span className="text-xs text-muted-foreground/80 uppercase tracking-wider">
                {skill.category}
              </span>
            </div>
          </div>
          
          {/* Pourcentage avec animation */}
          <motion.span
            animate={{
              scale: isHovered ? 1.1 : 1,
              color: isHovered ? "#3B82F6" : undefined,
            }}
            className="text-2xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent"
          >
            {skill.level}%
          </motion.span>
        </div>

        {/* Barre de progression élégante */}
        <div className="relative mt-6">
          <div className="h-2 bg-muted/30 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${skill.level}%` } : {}}
              transition={{ 
                duration: 1.5, 
                delay: 0.3 + index * 0.1,
                ease: "easeOut"
              }}
              className="h-full rounded-full relative overflow-hidden"
              style={{ 
                background: `linear-gradient(90deg, ${skill.color || '#3B82F6'}, ${skill.color ? adjustColor(skill.color, 30) : '#60A5FA'})` 
              }}
            >
              {/* Effet de brillance */}
              <motion.div
                animate={{
                  x: ["-100%", "200%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 w-20 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
              />
            </motion.div>
          </div>
          
          {/* Marqueurs de progression */}
          <div className="flex justify-between mt-1 px-1">
            {[0, 25, 50, 75, 100].map((mark) => (
              <motion.div
                key={mark}
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="w-1 h-1 rounded-full bg-muted-foreground/20"
                style={{
                  opacity: mark <= skill.level ? 0.5 : 0.2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Tags de compétences */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex gap-2 mt-4"
        >
          <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary/80">
            {getExperienceLevel(skill.level)}
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-border/50 text-muted-foreground">
            Expert
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Fonction utilitaire pour ajuster les couleurs
function adjustColor(hex, percent) {
  // Implémentez la logique d'ajustement de couleur si nécessaire
  return hex;
}

// Fonction pour obtenir le niveau d'expérience basé sur le pourcentage
function getExperienceLevel(level) {
  if (level >= 90) return "Expert";
  if (level >= 80) return "Avancé";
  if (level >= 70) return "Intermédiaire";
  return "Débutant";
}

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("Tous");

  const categories = ["Tous", "Développement", "Design", "Media"];
  const filteredSkills = activeCategory === "Tous" 
    ? skills 
    : skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Éléments de fond décoratifs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* En-tête de section amélioré */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-primary text-xs uppercase tracking-[0.3em] font-semibold mb-4 relative"
          >
            <span className="relative z-10">Compétences</span>
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: "100%" } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-0 left-0 h-[2px] bg-primary/30 rounded-full"
            />
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
          >
            Mon expertise technique
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed"
          >
            Développement, design graphique et production média pour des projets modernes,
            performants et créatifs.
          </motion.p>
        </motion.div>

        {/* Filtres par catégorie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-3 mb-12 flex-wrap"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-background/80 border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Grille des compétences */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredSkills.map((skill, i) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              index={i}
              inView={inView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}