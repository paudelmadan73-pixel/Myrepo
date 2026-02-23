import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Target, TrendingUp, Users, Globe } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import GeometricBackground from "./GeometricBackground";

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = target / 40;
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);
    return () => clearInterval(interval);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const traits = [
    { icon: Target, label: "Strategic Thinker" },
    { icon: TrendingUp, label: "Growth Focused" },
    { icon: Users, label: "Team Player" },
    { icon: Globe, label: "Global Mindset" },
  ];

  const stats = [
    { value: 2, suffix: "+", label: "Years Experience" },
    { value: 10, suffix: "+", label: "Projects Completed" },
    { value: 50, suffix: "+", label: "Clients Served" },
    { value: 100, suffix: "%", label: "Dedication" },
  ];

  return (
    <section id="about" className="section-padding bg-gradient-section relative overflow-hidden">
      <GeometricBackground />
      <div className="section-divider w-full absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">Get to know me</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
              About <span className="text-gradient-gold">Me</span>
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-20 items-center">
          <ScrollReveal direction="left" delay={0.2}>
            <h3 className="text-2xl lg:text-3xl font-display font-semibold text-foreground mb-6 leading-snug">
              A passionate professional from <span className="text-gradient-gold">Nepal</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4 text-[15px]">
              I'm a Business Development Executive and Marketing student driven by a passion for creating meaningful business relationships and driving growth. With a deep interest in the hospitality and sales industries, I combine strategic thinking with hands-on execution.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-[15px]">
              My goal is to leverage innovative marketing strategies and strong interpersonal skills to help businesses thrive in competitive markets. I believe in continuous learning and adapting to the ever-evolving business landscape.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {traits.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="glass-card rounded-xl px-4 py-3.5 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-gradient-gold flex items-center justify-center shrink-0">
                    <item.icon className="text-primary-foreground" size={16} />
                  </div>
                  <span className="text-sm text-foreground/80 font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.3}>
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 150 }}
                  className="glass-card rounded-2xl p-7 text-center group gold-border-glow"
                >
                  <p className="text-4xl font-display font-bold text-gradient-gold mb-2 group-hover:scale-110 transition-transform duration-500">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
