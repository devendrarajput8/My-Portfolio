"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface HolographicCardProps {
  title: string;
  description: string;
  link?: string;
  linkText?: string;
  delay?: number;
  className?: string;
  icon?: React.ReactNode;
}

export function HolographicCard({
  title,
  description,
  link,
  linkText = "Learn More",
  delay = 0,
  className,
  icon,
}: HolographicCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
      className={cn(
        "relative group p-4 rounded-xl holographic-card",
        "bg-gradient-to-br from-primary-accent/5 to-secondary-accent/5",
        "border border-primary-accent/10",
        "backdrop-blur-sm",
        "overflow-hidden",
        "transition-all duration-300",
        "hover:border-primary-accent/30",
        "hover:bg-gradient-to-br hover:from-primary-accent/10 hover:to-secondary-accent/10",
        className
      )}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Animated border glow */}
      <motion.div
        className="holographic-glow absolute inset-0 rounded-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(34, 211, 238, 0.3))",
        }}
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Scanning line effect */}
      <motion.div
        className="holographic-scan absolute top-0 left-0 right-0 h-0.5 pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.6), transparent)",
        }}
        animate={{ y: ["-100%", "100%", "-100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 p-1 sm:p-2">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center text-primary-accent flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
            {icon || <Icons.sparkles className="w-5 h-5 gradient-text" />}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-heading text-lg font-semibold text-primary-text mb-1">{title}</h4>
            <p className="text-muted-text text-sm leading-relaxed">{description}</p>
          </div>
        </div>

        {link && (
          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary-accent hover:text-secondary-accent transition-colors group"
            whileHover={{ x: 4 }}
          >
            {linkText}
            <Icons.arrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        )}
      </div>

      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-primary-accent/30 group-hover:border-primary-accent transition-colors" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-secondary-accent/30 group-hover:border-secondary-accent transition-colors" />
    </motion.div>
  );
}