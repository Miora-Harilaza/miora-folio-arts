import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { 
  ExternalLink, Globe, Sparkles, Eye, X, 
  ChevronLeft, ChevronRight, ZoomIn, Download,
  Check, Share2 
} from "lucide-react";

const websites = [
  {
    title: "Scolarisation Madagascar",
    url: "https://www.scolarisation-madagascar.org/",
    description: "Plateforme éducative pour l'accès à l'éducation",
    category: "Éducation"
  },
  {
    title: "Denkey Front",
    url: "https://goldenkey-front.vercel.app",
    description: "Application web moderne et responsive",
    category: "Application"
  },
    {
    title: "stk antsomafi",
    url: "stk-antsomafi-dev.vercel.app",
    description: "Application web moderne et responsive",
    category: "Application"
  }, 
      {
    title: "Hotel antso",
    url: "https://antso-hotel-chi.vercel.app/",
    description: "Application web moderne et responsive",
    category: "Application"
  },  
];

const designs = [
  { src: "/design/1.jpg", title: "Brand Identity", category: "Graphisme", description: "Identité visuelle complète pour une marque moderne" },
  { src: "/design/2.jpg", title: "UI/UX Design", category: "Interface", description: "Design d'interface utilisateur pour application mobile" },
  { src: "/design/3.jpg", title: "Motion Design", category: "Animation", description: "Animation graphique et motion design créatif" },
  { src: "/design/4.png", title: "Web Design", category: "Maquette", description: "Maquette de site web responsive" },
  { src: "/design/5.png", title: "Illustration", category: "Création", description: "Illustration numérique originale" },
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [downloadStatus, setDownloadStatus] = useState({ loading: false, success: false });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setSelectedImage(designs[index]);
    document.body.style.overflow = 'hidden';
    setDownloadStatus({ loading: false, success: false });
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset';
    setDownloadStatus({ loading: false, success: false });
  };

  const nextImage = (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex + 1) % designs.length;
    setCurrentIndex(newIndex);
    setSelectedImage(designs[newIndex]);
    setDownloadStatus({ loading: false, success: false });
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex - 1 + designs.length) % designs.length;
    setCurrentIndex(newIndex);
    setSelectedImage(designs[newIndex]);
    setDownloadStatus({ loading: false, success: false });
  };

  const downloadImage = async (e) => {
    e.stopPropagation();
    
    if (!selectedImage) return;
    
    try {
      setDownloadStatus({ loading: true, success: false });
      
      // Simuler un délai de téléchargement pour l'animation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Créer un lien de téléchargement
      const link = document.createElement('a');
      link.href = selectedImage.src;
      link.download = `${selectedImage.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setDownloadStatus({ loading: false, success: true });
      
      // Réinitialiser le statut après 2 secondes
      setTimeout(() => {
        setDownloadStatus({ loading: false, success: false });
      }, 2000);
      
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
      setDownloadStatus({ loading: false, success: false });
      
      // Fallback: ouvrir l'image dans un nouvel onglet
      window.open(selectedImage.src, '_blank');
    }
  };

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Éléments de fond décoratifs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-2 rounded-full mb-6"
          >
            <Sparkles size={18} className="text-primary" />
            <span className="text-sm font-medium text-primary">
              Portfolio & Créations
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Mes Projets & Designs
            </span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations web et graphiques,
            alliant créativité et expertise technique
          </p>
        </motion.div>

        {/* Section Sites Web */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Globe className="text-primary" size={24} />
            </div>
            <h3 className="text-2xl font-semibold">
              Sites Web Réalisés
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {websites.map((site, i) => (
              <motion.div
                key={site.title}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative bg-white dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {site.category}
                        </span>
                      </div>
                      <h4 className="text-xl font-bold">{site.title}</h4>
                      <p className="text-muted-foreground text-sm">
                        {site.description}
                      </p>
                      <p className="text-xs text-muted-foreground/70 font-mono">
                        {site.url.replace('https://', '')}
                      </p>
                    </div>

                    <motion.a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors whitespace-nowrap"
                    >
                      <span>Visiter</span>
                      <ExternalLink size={16} />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Section Designs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <Eye className="text-purple-500" size={24} />
            </div>
            <h3 className="text-2xl font-semibold">
              Créations Graphiques
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {designs.map((design, i) => (
              <motion.div
                key={design.src}
                variants={itemVariants}
                className="group relative cursor-pointer"
                onClick={() => openLightbox(i)}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
                  <motion.img
                    src={design.src}
                    alt={design.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  
                  {/* Overlay au survol avec icônes d'action */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4"
                  >
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileHover={{ scale: 1.1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(i);
                      }}
                    >
                      <ZoomIn className="text-white" size={24} />
                    </motion.div>
                    
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileHover={{ scale: 1.1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                      className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-colors"
                      onClick={async (e) => {
                        e.stopPropagation();
                        const link = document.createElement('a');
                        link.href = design.src;
                        link.download = `${design.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                    >
                      <Download className="text-white" size={24} />
                    </motion.div>
                  </motion.div>

                  {/* Badge de catégorie */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full shadow-lg">
                      {design.category}
                    </span>
                  </div>
                </div>

                {/* Titre sous l'image */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-3 text-center"
                >
                  <h4 className="font-medium">{design.title}</h4>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lightbox avec téléchargement */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
              onClick={closeLightbox}
            >
              {/* Bouton fermer */}
              <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ delay: 0.2 }}
                onClick={closeLightbox}
                className="absolute top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={24} />
              </motion.button>

              {/* Navigation flèches */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: 0.2 }}
                onClick={prevImage}
                className="absolute left-6 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={24} />
              </motion.button>

              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: 0.2 }}
                onClick={nextImage}
                className="absolute right-6 z-50 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={24} />
              </motion.button>

              {/* Bouton de téléchargement */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.3 }}
                onClick={downloadImage}
                disabled={downloadStatus.loading}
                className="absolute bottom-24 right-6 z-50 p-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-white shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {downloadStatus.loading ? (
                    <motion.div
                      key="loading"
                      initial={{ rotate: 0 }}
                      animate={{ rotate: 360 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Download size={24} />
                    </motion.div>
                  ) : downloadStatus.success ? (
                    <motion.div
                      key="success"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="download"
                      initial={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Download size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Image principale */}
              <motion.div
                key={selectedImage.src}
                initial={{ opacity: 0, scale: 0.7, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.7, y: -20 }}
                transition={{ 
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                  delay: 0.1
                }}
                className="relative max-w-6xl max-h-[80vh] mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                  layoutId={`image-${currentIndex}`}
                />

                {/* Informations de l'image avec bouton de téléchargement intégré */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/50 to-transparent text-white rounded-b-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{selectedImage.title}</h3>
                      <p className="text-sm text-gray-200">{selectedImage.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-3 py-1 bg-purple-500/30 backdrop-blur-sm text-xs font-medium rounded-full">
                          {selectedImage.category}
                        </span>
                        <span className="text-xs text-gray-300">
                          {currentIndex + 1} / {designs.length}
                        </span>
                      </div>
                    </div>
                    
                    {/* Bouton de téléchargement alternatif dans les infos */}
                    <motion.button
                      onClick={downloadImage}
                      disabled={downloadStatus.loading}
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {downloadStatus.loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Download size={20} />
                        </motion.div>
                      ) : downloadStatus.success ? (
                        <Check size={20} />
                      ) : (
                        <Download size={20} />
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lien vers plus de projets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            Voir tous les projets
            <ExternalLink size={18} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}