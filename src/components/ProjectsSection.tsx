import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import stockImg from "@/assets/project-stock.jpg";
import designImg from "@/assets/project-design.jpg";

const projects = [
  {
    title: "Logiciel de Gestion de Stock",
    description:
      "Application complète de gestion d'inventaire avec interface moderne, système CRUD complet et architecture MVC robuste. Gestion des entrées/sorties, alertes de stock et rapports.",
    image: stockImg,
    tags: ["C#", "SQL Server", "MVC", "WinForms"],
    category: "Développement",
    color: "hsl(270 80% 65%)",
    highlights: ["Architecture MVC", "CRUD complet", "Interface moderne", "Base de données"],
  },
  {
    title: "Projets Graphiques & Visuels",
    description:
      "Collection de créations graphiques professionnelles : flyers, brochures, supports marketing et identités de marque. Design percutant adapté aux objectifs de communication.",
    image: designImg,
    tags: ["Photoshop", "Branding", "Print", "Marketing"],
    category: "Design",
    color: "hsl(186 100% 50%)",
    highlights: ["Flyers & Brochures", "Brand Identity", "Supports marketing", "Print & Digital"],
  },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Projets
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Mes réalisations
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Un aperçu de mes projets les plus représentatifs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="card-glass rounded-3xl overflow-hidden group hover:border-primary/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                {/* Category badge */}
                <span
                  className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}
                >
                  {project.category}
                </span>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Github size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-bold text-lg leading-tight">{project.title}</h3>
                  <ArrowUpRight
                    size={18}
                    className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1"
                  />
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{project.description}</p>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {project.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: project.color }} />
                      {h}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
