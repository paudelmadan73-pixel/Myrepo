import { motion } from "framer-motion";

const GeometricBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Large gradient orbs */}
    <motion.div
      className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
      style={{
        background: "radial-gradient(circle, hsl(40 55% 58% / 0.06), transparent 70%)",
      }}
      animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full"
      style={{
        background: "radial-gradient(circle, hsl(40 55% 58% / 0.05), transparent 70%)",
      }}
      animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    />

    {/* Geometric lines */}
    <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="hsl(40 55% 58%)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>

    {/* Decorative diamond shapes */}
    <motion.div
      className="absolute top-[20%] right-[15%] w-16 h-16 border border-primary/10 rotate-45"
      animate={{ rotate: [45, 135, 45], scale: [1, 0.8, 1] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute bottom-[30%] left-[10%] w-10 h-10 border border-primary/8 rotate-45"
      animate={{ rotate: [45, -45, 45], y: [0, -20, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
    />
    <motion.div
      className="absolute top-[60%] right-[8%] w-6 h-6 bg-primary/5 rotate-45"
      animate={{ rotate: [45, 225, 45], scale: [1, 1.5, 1] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 5 }}
    />
  </div>
);

export default GeometricBackground;
