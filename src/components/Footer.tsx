import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart } from "lucide-react";

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer className="relative py-16 px-6 overflow-hidden" ref={ref}>
      <div className="section-divider w-full absolute top-0 left-0" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        <p className="text-foreground/50 font-display italic text-xl md:text-2xl mb-6 leading-relaxed">
          "Success is not the key to happiness.<br className="hidden sm:block" />
          Happiness is the key to success."
        </p>

        <div className="section-divider w-12 mx-auto mb-6" />

        <p className="text-muted-foreground text-sm flex items-center justify-center gap-1.5">
          © {new Date().getFullYear()} Madan Paudel. Made with
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Heart size={14} className="text-primary fill-primary" />
          </motion.span>
          in Nepal
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
