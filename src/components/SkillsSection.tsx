import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const skills = [
  { name: "Marketing Strategy", level: 90, color: "from-gold-dark via-gold to-gold-light" },
  { name: "Business Development", level: 85, color: "from-gold-dark via-gold to-gold-light" },
  { name: "Customer Relationship Management", level: 88, color: "from-gold-dark via-gold to-gold-light" },
  { name: "Sales Communication", level: 92, color: "from-gold-dark via-gold to-gold-light" },
  { name: "Hospitality Marketing", level: 80, color: "from-gold-dark via-gold to-gold-light" },
  { name: "Digital Marketing", level: 75, color: "from-gold-dark via-gold to-gold-light" },
];

const AnimatedCounter = ({ target, inView }: { target: number; inView: boolean }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 30;
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(interval);
      } else {
        setVal(Math.floor(start));
      }
    }, 40);
    return () => clearInterval(interval);
  }, [inView, target]);
  return <>{val}%</>;
};

const SkillBar = ({ name, level, delay, index }: { name: string; level: number; delay: number; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: delay * 0.5 }}
      className="mb-7 group"
    >
      <div className="flex justify-between mb-2.5 items-center">
        <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors">{name}</span>
        <span className="text-sm font-bold text-primary font-display">
          <AnimatedCounter target={level} inView={isInView} />
        </span>
      </div>
      <div className="w-full h-3 rounded-full bg-secondary/80 overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.5, delay: delay * 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-full rounded-full bg-gradient-gold relative overflow-hidden"
        >
          {/* Shimmer effect */}
          <div
            className="absolute inset-0 animate-shimmer"
            style={{
              background: "linear-gradient(90deg, transparent, hsl(40 65% 75% / 0.3), transparent)",
              backgroundSize: "200% 100%",
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <FloatingParticles count={15} />
      <div className="section-divider w-full absolute top-0 left-0" />

      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">What I bring</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
              My <span className="text-gradient-gold">Skills</span>
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} direction="scale">
          <div className="glass-card rounded-3xl p-8 md:p-12 lg:p-14 gold-border-glow">
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={i * 0.15} index={i} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SkillsSection;
