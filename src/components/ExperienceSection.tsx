import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Presentation } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GeometricBackground from "./GeometricBackground";

const experiences = [
  {
    icon: Briefcase,
    title: "Business Development Executive",
    org: "Professional Role",
    period: "2023 — Present",
    description: "Driving business growth through strategic partnerships, market analysis, and client acquisition. Building sustainable revenue streams and fostering long-term client relationships.",
  },
  {
    icon: GraduationCap,
    title: "Marketing Student",
    org: "Academic Studies",
    period: "Ongoing",
    description: "Pursuing advanced marketing knowledge with focus on digital strategies, consumer behavior, and brand management. Applying classroom theory to real-world business scenarios.",
  },
  {
    icon: Presentation,
    title: "Academic Presentations & Projects",
    org: "University Projects",
    period: "2022 — Present",
    description: "Led multiple marketing case studies and business development presentations. Recognized for analytical approach and creative problem-solving in team projects.",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-gradient-section relative overflow-hidden">
      <GeometricBackground />
      <div className="section-divider w-full absolute top-0 left-0" />

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">My journey</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
              Experience & <span className="text-gradient-gold">Education</span>
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px origin-top"
            style={{ background: "linear-gradient(180deg, hsl(40 55% 58% / 0.4), hsl(40 55% 58% / 0.05))" }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`relative flex items-start gap-6 mb-14 last:mb-0 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Animated dot */}
              <motion.div
                className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 mt-8"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.25, type: "spring", stiffness: 200 }}
              >
                <div className="w-4 h-4 rounded-full bg-gradient-gold glow-gold" />
                <motion.div
                  className="absolute inset-[-4px] rounded-full border border-primary/30"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
              </motion.div>

              <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                <div className="glass-card rounded-2xl p-7 group gold-border-glow">
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center shrink-0 shadow-lg"
                    >
                      <exp.icon size={22} className="text-primary-foreground" />
                    </motion.div>
                    <div>
                      <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{exp.org}</p>
                    </div>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-full glass text-[11px] text-primary font-medium mb-3">
                    {exp.period}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
