"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Users, Phone, Mail, User, MessageSquare, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const heures = [
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
];

const couverts = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "12+"];

const today = new Date().toISOString().split("T")[0];

export default function ReservationModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({
    nom: "", telephone: "", email: "",
    date: "", heure: "", couverts: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => firstInputRef.current?.focus(), 300);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => { setStatus("idle"); setForm({ nom: "", telephone: "", email: "", date: "", heure: "", couverts: "", message: "" }); }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-chocolate/80 backdrop-blur-sm"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Réserver une table"
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-0 top-[5vh] md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl z-[80] flex flex-col"
          >
            <div className="flex flex-col h-full max-h-[95vh] bg-cream rounded-t-2xl md:rounded-sm shadow-warm overflow-hidden">

              {/* Header */}
              <div className="flex items-center justify-between px-7 py-5 border-b border-beige-dark/50 shrink-0">
                <div>
                  <p className="text-rustic text-[10px] tracking-[0.3em] uppercase mb-0.5">Le Petit Breton</p>
                  <h2 className="font-display text-navy text-2xl tracking-tightest">Réserver une table</h2>
                </div>
                <button
                  onClick={handleClose}
                  aria-label="Fermer"
                  className="w-9 h-9 rounded-full bg-navy/5 hover:bg-navy/10 flex items-center justify-center transition-colors cursor-pointer text-navy"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto">
                <AnimatePresence mode="wait">

                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center px-8 py-16 gap-5"
                    >
                      <div className="w-16 h-16 rounded-full bg-navy/10 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-navy" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-display text-navy text-2xl mb-2">Demande envoyée !</h3>
                        <p className="text-chocolate/75 font-serif text-base leading-relaxed">
                          Nous avons bien reçu votre demande. Un email de confirmation vous a été envoyé. Nous vous confirmons votre table dans les plus brefs délais.
                        </p>
                      </div>
                      <p className="text-chocolate/60 font-serif italic text-sm">À très bientôt au Petit Breton !</p>
                      <button
                        onClick={handleClose}
                        className="mt-2 px-8 py-3 rounded-full bg-navy text-cream font-medium hover:bg-rustic transition-colors cursor-pointer"
                      >
                        Fermer
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="px-7 py-6 space-y-5"
                    >
                      {/* Nom */}
                      <Field label="Nom & Prénom" icon={User} required>
                        <input
                          ref={firstInputRef}
                          type="text"
                          value={form.nom}
                          onChange={set("nom")}
                          placeholder="Marie Dupont"
                          required
                          className={inputClass}
                        />
                      </Field>

                      {/* Téléphone + Email */}
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Téléphone" icon={Phone} required>
                          <input
                            type="tel"
                            value={form.telephone}
                            onChange={set("telephone")}
                            placeholder="06 00 00 00 00"
                            required
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Email" icon={Mail} required>
                          <input
                            type="email"
                            value={form.email}
                            onChange={set("email")}
                            placeholder="email@exemple.fr"
                            required
                            className={inputClass}
                          />
                        </Field>
                      </div>

                      {/* Date + Heure */}
                      <div className="grid grid-cols-2 gap-4">
                        <Field label="Date" icon={Calendar} required>
                          <input
                            type="date"
                            value={form.date}
                            onChange={set("date")}
                            min={today}
                            required
                            className={inputClass}
                          />
                        </Field>
                        <Field label="Heure" icon={Clock} required>
                          <select value={form.heure} onChange={set("heure")} required className={inputClass}>
                            <option value="">Choisir</option>
                            {heures.map((h) => (
                              <option key={h} value={h}>{h}</option>
                            ))}
                          </select>
                        </Field>
                      </div>

                      {/* Couverts */}
                      <Field label="Nombre de personnes" icon={Users} required>
                        <select value={form.couverts} onChange={set("couverts")} required className={inputClass}>
                          <option value="">Choisir</option>
                          {couverts.map((c) => (
                            <option key={c} value={c}>{c} {c === "1" ? "personne" : c === "12+" ? "personnes ou plus" : "personnes"}</option>
                          ))}
                        </select>
                      </Field>

                      {/* Message */}
                      <Field label="Message (optionnel)" icon={MessageSquare}>
                        <textarea
                          value={form.message}
                          onChange={set("message")}
                          placeholder="Allergie, occasion spéciale, chaise haute…"
                          rows={3}
                          className={`${inputClass} resize-none`}
                        />
                      </Field>

                      {status === "error" && (
                        <div className="flex items-center gap-2 text-rustic text-sm bg-rustic/8 border border-rustic/20 rounded-sm px-4 py-3">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          Une erreur s'est produite. Veuillez réessayer ou nous appeler au 09 84 69 16 21.
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full py-4 rounded-full bg-navy text-cream font-medium tracking-wide hover:bg-rustic disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                      >
                        {status === "loading" ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Envoi en cours…</>
                        ) : (
                          "Envoyer ma demande"
                        )}
                      </button>

                      <p className="text-center text-chocolate/50 text-xs font-serif">
                        Vous recevrez un email de confirmation. Pour toute urgence :{" "}
                        <a href="tel:+33984691621" className="text-rustic hover:underline cursor-pointer">09 84 69 16 21</a>
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  "w-full px-4 py-3 bg-white border border-beige-dark/60 rounded-sm text-charcoal text-sm placeholder-chocolate/35 focus:outline-none focus:border-navy/50 focus:ring-1 focus:ring-navy/20 transition-colors font-sans";

function Field({
  label, icon: Icon, required, children,
}: {
  label: string;
  icon: typeof User;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-chocolate/70 font-sans mb-2">
        <Icon className="w-3.5 h-3.5" strokeWidth={2} />
        {label}
        {required && <span className="text-rustic">*</span>}
      </label>
      {children}
    </div>
  );
}
