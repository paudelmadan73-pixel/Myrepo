import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, TrendingUp, Users, BarChart3, Megaphone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import FloatingParticles from "./FloatingParticles";

const projects = [
  {
    icon: TrendingUp,
    title: "Market Expansion Strategy",
    category: "Business Development",
    description: "Developed a comprehensive market entry strategy for expanding into new regional markets, resulting in actionable insights for stakeholders.",
  },
  {
    icon: Users,
    title: "Customer Retention Program",
    category: "CRM",
    description: "Designed and proposed a customer loyalty program framework focused on improving retention rates through personalized engagement.",
  },
  {
    icon: BarChart3,
    title: "Sales Analytics Dashboard",
    category: "Sales",
    description: "Created a sales performance analysis project tracking KPIs, conversion funnels, and revenue metrics for academic presentation.",
  },
  {
    icon: Megaphone,
    title: "Hospitality Brand Campaign",
    category: "Marketing",
    description: "Conceptualized a digital marketing campaign for a hospitality brand, including social media strategy and content planning.",
  },
];

const PortfolioSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden">
      <FloatingParticles count={12} />
      <div className="section-divider w-full absolute top-0 left-0" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <ScrollReveal>
          <div className="text-center mb-20">
            <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">My work</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground">
              Featured <span className="text-gradient-gold">Projects</span>
            </h2>
            <div className="section-divider w-16 mx-auto mt-6" />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50, rotate: i % 2 === 0 ? -1 : 1 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl p-8 lg:p-10 group cursor-pointer gold-border-glow relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="w-14 h-14 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-lg"
                  >
                    <project.icon size={26} className="text-primary-foreground" />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 45 }}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center"
                  >
                    <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  </motion.div>
                </div>

                <div className="inline-block px-3 py-1 rounded-full glass text-[11px] text-primary font-medium uppercase tracking-wider mb-3">
                  {project.category}
                </div>

                <h3 className="text-xl lg:text-2xl font-display font-semibold text-foreground mb-3 group-hover:text-gradient-gold transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
