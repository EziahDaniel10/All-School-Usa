import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClass?: string;
  id?: string;
  bg?: "white" | "muted" | "primary" | "accent";
}

export function Section({ children, className = "", containerClass = "", id, bg = "white" }: SectionProps) {
  const bgClasses = {
    white: "bg-white",
    muted: "bg-secondary",
    primary: "bg-primary text-white",
    accent: "bg-accent text-primary",
  };

  return (
    <section id={id} className={`py-20 md:py-28 ${bgClasses[bg]} ${className}`}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClass}`}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function SectionHeader({ title, subtitle, label, align = "center" }: { title: string; subtitle?: string; label?: string; align?: "left" | "center" }) {
  return (
    <div className={`mb-16 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {label && (
        <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-bold text-sm tracking-wider uppercase mb-4">
          {label}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">{title}</h2>
      {subtitle && (
        <p className="text-lg text-muted-foreground/80 md:text-xl text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
