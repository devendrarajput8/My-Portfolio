"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Icons } from "@/lib/icons";

interface FloatingTechIconsProps {
  technologies: string[];
  isActive?: boolean;
}

const techIcons: Record<string, React.ReactNode> = {
  Python: <Icons.terminal className="w-5 h-5" />,
  C: <span className="text-base font-bold gradient-text">C</span>,
  SQL: <Icons.database className="w-5 h-5" />,
  "Machine Learning": <Icons.brain className="w-5 h-5" />,
  "Scikit-learn": <Icons.sparkles className="w-5 h-5" />,
  PyTorch: <Icons.sparkles className="w-5 h-5" />,
  Pandas: <Icons.layers className="w-5 h-5" />,
  NumPy: <Icons.zap className="w-5 h-5" />,
  FastAPI: <Icons.server className="w-5 h-5" />,
  Git: <Icons.gitBranch className="w-5 h-5" />,
  GitHub: <Icons.folderGit2 className="w-5 h-5" />,
  Docker: <Icons.box className="w-5 h-5" />,
  PostgreSQL: <Icons.database className="w-5 h-5" />,
};

interface OrbitItem {
  tech: string;
  angle: number;
  radius: number;
  yOffset: number;
  speed: number;
  ring: number;
}

interface PositionData {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

export function FloatingTechIcons({ technologies, isActive = false }: FloatingTechIconsProps) {
  const [mounted, setMounted] = useState(false);
  const mountedRef = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const opacityRef = useRef(0);

  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    setMounted(true);
    
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Fade in/out based on active stage - use ref to avoid re-renders
  useEffect(() => {
    opacityRef.current = isActive ? 1 : 0;
  }, [isActive]);

  if (!mounted || prefersReducedMotion) {
    return (
      <motion.div
        className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto p-4">
          {technologies.slice(0, 8).map((tech) => (
            <motion.span
              key={tech}
              className="px-2.5 py-1 rounded-full glass text-xs font-medium gradient-text border border-primary-accent/20"
              whileHover={{ scale: 1.05 }}
            >
              {techIcons[tech] || <Icons.code className="w-3.5 h-3.5 inline mr-1" />}
              {tech}
            </motion.span>
          ))}
        </div>
      </motion.div>
    );
  }

  // Calculate orbital positions - organized in 3 rings
  const items = technologies.slice(0, 18).map((tech, i) => {
    const ring = Math.floor(i / 6);
    const ringIndex = i % 6;
    
    const radii = [1.35, 1.75, 2.15];
    const yOffsets = [0, 0.15, -0.1];
    const speeds = [0.15, 0.12, 0.1];
    const baseAngles = [0, Math.PI / 6, Math.PI / 3];
    
    return {
      tech,
      angle: baseAngles[ring] + (ringIndex / 6) * Math.PI * 2,
      radius: radii[ring],
      yOffset: yOffsets[ring],
      speed: speeds[ring],
      ring,
    };
  });

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      style={{ transform: "translateZ(0)" }}
    >
      <OrbitalRings items={items} />
    </motion.div>
  );
}

interface PositionData {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

function OrbitalRings({ items }: { items: OrbitItem[] }) {
  const itemsRef = useRef(items);
  const timeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const positionsRef = useRef<Record<string, PositionData>>({});
  
  // Update items ref when items change
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    const animate = (currentTime: number) => {
      const dt = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;
      timeRef.current += dt;
      
      const newPositions: Record<string, PositionData> = {};
      
      itemsRef.current.forEach(item => {
        const angle = item.angle + timeRef.current * item.speed;
        const x = Math.cos(angle) * item.radius;
        const y = Math.sin(angle) * item.radius * 0.6 + item.yOffset;
        const z = Math.sin(angle) * item.radius * 0.3;
        
        const scale = 0.7 + (z + item.radius * 0.3) / (item.radius * 0.6) * 0.3;
        const opacity = 0.6 + (z + item.radius * 0.3) / (item.radius * 0.6) * 0.4;
        
        newPositions[item.tech] = { x, y, scale, opacity, zIndex: Math.round((z + item.radius * 0.3) * 100) };
      });
      
      positionsRef.current = newPositions;
      rafRef.current = requestAnimationFrame(animate);
    };
    
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current!);
  }, []);

  // Render using a custom element that updates via refs
  return (
    <div className="relative w-full h-full" style={{ transform: "translateZ(0)" }}>
      {items.map(item => (
        <OrbitalItem
          key={item.tech}
          item={item}
          positionsRef={positionsRef}
        />
      ))}
      
      {/* Center connection lines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
        {items.slice(0, 6).map((item, i) => (
          <div
            key={`line-${item.tech}`}
            className="absolute"
            style={{
              width: "1px",
              height: `${item.radius * 120 * 0.8}px`,
              background: `linear-gradient(to bottom, transparent, rgba(139, 92, 246, 0.15), transparent)`,
              transformOrigin: "top center",
              transform: `rotate(${((i / 6) * 360 + 0) % 360}deg) translateY(-${item.radius * 120 * 0.1}px)`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>
    </div>
  );
}

interface OrbitItem {
  tech: string;
  angle: number;
  radius: number;
  yOffset: number;
  speed: number;
  ring: number;
}

interface PositionData {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

interface OrbitalItemProps {
  item: OrbitItem;
  positionsRef: React.RefObject<Record<string, PositionData>>;
}

function OrbitalItem({ item, positionsRef }: OrbitalItemProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  
  useEffect(() => {
    const animate = () => {
      const pos = positionsRef.current[item.tech];
      if (pos && elementRef.current) {
        elementRef.current.style.transform = `translate3d(${pos.x * 120}px, ${pos.y * 120}px, 0) scale(${pos.scale})`;
        elementRef.current.style.opacity = String(pos.opacity);
        elementRef.current.style.zIndex = String(100 + pos.zIndex);
        elementRef.current.style.filter = `drop-shadow(0 4px 12px rgba(139, 92, 246, ${pos.opacity * 0.3}))`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current!);
  }, [item.tech, positionsRef]);

  const Icon = techIcons[item.tech] || <Icons.code className="w-5 h-5" />;
  
  return (
    <motion.div
      ref={elementRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      style={{
        transform: `translate3d(0, 0, 0) scale(1)`,
        opacity: 0.6,
        zIndex: 100,
        filter: `drop-shadow(0 4px 12px rgba(139, 92, 246, 0.2))`,
      }}
      transition={{ transform: { duration: 0.1, ease: "linear" }, opacity: { duration: 0.2, ease: "easeOut" } }}
    >
      <div className="flex flex-col items-center gap-1.5">
        <div className="relative flex items-center justify-center">
          <div className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center border border-primary-accent/20 backdrop-blur-md">
            {Icon}
          </div>
          <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" 
               style={{ 
                 background: "linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(34, 211, 238, 0.4))",
                 borderRadius: "16px",
                 animation: "pulseGlow 3s ease-in-out infinite" 
               }} />
        </div>
        <motion.span
          className="px-2 py-0.5 rounded-full glass text-[10px] font-medium gradient-text border border-primary-accent/20 whitespace-nowrap"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          {item.tech}
        </motion.span>
      </div>
    </motion.div>
  );
}

interface OrbitItem {
  tech: string;
  angle: number;
  radius: number;
  yOffset: number;
  speed: number;
  ring: number;
}

interface PositionData {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  zIndex: number;
}