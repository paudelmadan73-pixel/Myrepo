import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Phone, MapPin, Linkedin, Facebook, Mail, CheckCircle } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GeometricBackground from "./GeometricBackground";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) errs.email = "Valid email required";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+977-XXXXXXXXXX" },
    { icon: Mail, label: "Email", value: "paudelmadan73@example.com" },
    { icon: MapPin, label: "Location", value: "Nepal" },
  ];

  return (
    <section id="contact" className="section-padding bg-gradient-section relative overflow-hidden">
      <GeometricBackground />
      <div className="section-divider w-full absolute top-0 left-0" />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">Let's connect</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
              Get In <span className="text-gradient-gold">Touch</span>
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
          {/* Info */}
          <ScrollReveal direction="left" delay={0.2} className="md:col-span-2 space-y-5">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ x: 5 }}
                className="glass-card rounded-xl p-6 gold-border-glow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-gold flex items-center justify-center shrink-0">
                    <item.icon className="text-primary-foreground" size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</span>
                    <p className="text-sm text-foreground font-medium">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="flex gap-4 pt-2"
            >
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/in/madan-paudel-378105369?", label: "LinkedIn" },
                { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 glass-card rounded-xl flex items-center justify-center group gold-border-glow"
                >
                  <social.icon className="text-muted-foreground group-hover:text-primary transition-colors duration-300" size={22} />
                </motion.a>
              ))}
            </motion.div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal direction="right" delay={0.3} className="md:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="glass-card rounded-2xl p-14 text-center gold-border-glow"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  <CheckCircle className="mx-auto mb-4 text-primary" size={56} />
                </motion.div>
                <p className="text-3xl font-display font-semibold text-gradient-gold mb-3">Thank you!</p>
                <p className="text-muted-foreground mb-6">Your message has been received. I'll get back to you soon.</p>
                <button onClick={() => setSubmitted(false)} className="btn-glass text-sm">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 lg:p-10 space-y-5 gold-border-glow">
                {[
                  { name: "name", type: "text", placeholder: "Your Name" },
                  { name: "email", type: "email", placeholder: "Your Email" },
                ].map((field) => (
                  <div key={field.name} className="relative">
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.name as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      onFocus={() => setFocused(field.name)}
                      onBlur={() => setFocused(null)}
                      className="input-styled"
                    />
                    {focused === field.name && (
                      <motion.div
                        layoutId="inputFocus"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-gold rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    {errors[field.name] && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-destructive text-xs mt-1.5"
                      >
                        {errors[field.name]}
                      </motion.p>
                    )}
                  </div>
                ))}
                <div className="relative">
                  <textarea
                    placeholder="Your Message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className="input-styled resize-none"
                  />
                  {focused === "message" && (
                    <motion.div
                      layoutId="inputFocus"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-gold rounded-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-destructive text-xs mt-1.5"
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-gold justify-center text-base"
                >
                  <Send size={18} />
                  Send Message
                </motion.button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
