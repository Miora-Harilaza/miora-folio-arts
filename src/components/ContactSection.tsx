import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import axios from "axios";

// Configuration de l'API
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const contactInfo = [
  { icon: Mail, label: "Email", value: "mioramh@gmail.com" },
  { icon: Phone, label: "Téléphone", value: "+261 38 83 371 22" },
  { icon: MapPin, label: "Localisation", value: "Madagascar" },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [messageStatus, setMessageStatus] = useState<{ type: "success" | "error" | ""; message: string }>({ type: "", message: "" });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessageStatus({ type: "", message: "" });

    try {
      console.log("Envoi des données:", {
        nom: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });

      // Correction: Utilisez l'URL complète avec le port 3000
      const response = await axios.post(`${API_URL}/contact`, {
        nom: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });

      console.log("Réponse du serveur:", response.data);

      if (response.status === 200 || response.status === 201) {
        setMessageStatus({ type: "success", message: "Message envoyé avec succès !" });
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Détails de l'erreur Axios:", {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
        });
        
        let errorMessage = "Erreur serveur. Veuillez réessayer plus tard.";
        
        if (error.code === "ERR_NETWORK") {
          errorMessage = "Impossible de se connecter au serveur. Vérifiez que le backend est démarré sur le port 3000.";
        } else if (error.response?.data) {
          if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else if (error.response.data.error) {
            errorMessage = error.response.data.error;
          } else if (error.response.data.message) {
            errorMessage = error.response.data.message;
          }
        }
        
        setMessageStatus({ 
          type: "error", 
          message: errorMessage
        });
      } else {
        console.error("Erreur inattendue:", error);
        setMessageStatus({ 
          type: "error", 
          message: "Une erreur inattendue est survenue." 
        });
      }
    } finally {
      setLoading(false);
      setTimeout(() => setMessageStatus({ type: "", message: "" }), 5000);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-4">
            Contact
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            Travaillons ensemble
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Un projet en tête ? N'hésitez pas à me contacter pour en discuter.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 flex flex-col gap-5"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="card-glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/30 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={20} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-0.5">{item.label}</div>
                  <div className="text-sm font-medium">{item.value}</div>
                </div>
              </motion.div>
            ))}

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="card-glass rounded-2xl p-5 border-primary/20"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-semibold text-green-400">Disponible</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Ouvert aux nouvelles opportunités freelance et projets collaboratifs.
              </p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="md:col-span-3 card-glass rounded-3xl p-8 flex flex-col gap-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-muted-foreground">Nom complet</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Votre nom"
                  className="bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-muted-foreground">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="votre@email.com"
                  className="bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-muted-foreground">Sujet</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Objet de votre message"
                className="bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-muted-foreground">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Décrivez votre projet..."
                className="bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className={`flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-sm transition-all ${
                messageStatus.type === "success"
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-primary text-primary-foreground glow-primary hover:opacity-90"
              }`}
            >
              {loading
                ? "Envoi en cours..."
                : messageStatus.type === "success"
                ? "✓ Message envoyé avec succès !"
                : "Envoyer le message"}
            </motion.button>
            
            {messageStatus.type === "error" && (
              <div className="text-red-400 text-sm text-center mt-2 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                {messageStatus.message}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}