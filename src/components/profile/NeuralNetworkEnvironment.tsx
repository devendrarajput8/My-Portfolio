"use client";

import { useEffect, useRef, useState } from "react";

interface NeuralNetworkEnvironmentProps {
  prefersReducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  opacity: number;
  phase: number;
}

/**
 * Lightweight CSS-based neural network background
 * No Three.js, no Canvas - pure CSS/HTML for maximum performance
 * ~35 particles, subtle connections, 60fps on all devices
 */
export function NeuralNetworkEnvironment({ prefersReducedMotion }: NeuralNetworkEnvironmentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const particleElementsRef = useRef<HTMLDivElement[]>([]);
  const mountedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);

  // Initialize particles once using useState initializer
  const [particles] = useState<Particle[]>(() => {
    const count = 35;
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < count; i++) {
      newParticles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.015,
        size: 1 + Math.random() * 2,
        color: Math.random() < 0.5 ? "#8b5cf6" : "#22d3ee",
        opacity: 0.1 + Math.random() * 0.15,
        phase: Math.random() * Math.PI * 2,
      });
    }
    
    return newParticles;
  });

  // Initialize mounted state
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    setMounted(true);
    return () => { mountedRef.current = false; };
  }, []);

  // Create DOM elements once after mount
  useEffect(() => {
    if (!mounted) return;
    
    const container = containerRef.current;
    if (container && particleElementsRef.current.length === 0) {
      particles.forEach((_, i) => {
        const el = document.createElement("div");
        el.className = "neural-particle absolute rounded-full pointer-events-none";
        el.style.willChange = "transform, opacity";
        container.appendChild(el);
        particleElementsRef.current[i] = el;
      });
    }

    return () => {
      // Cleanup DOM elements on unmount
      if (containerRef.current) {
        particleElementsRef.current.forEach(el => el?.remove());
        particleElementsRef.current = [];
      }
    };
  }, [mounted, particles]);

  // Animation loop - uses refs for DOM updates, no React state in loop
  useEffect(() => {
    if (prefersReducedMotion || !mounted) return;
    
    const animate = (currentTime: number) => {
      const dt = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      particles.forEach((p, i) => {
        // Update position
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        p.phase += dt * 0.5;

        // Boundary wrap
        if (p.x > 100) p.x = 0;
        if (p.x < 0) p.x = 100;
        if (p.y > 100) p.y = 0;
        if (p.y < 0) p.y = 0;

        // Pulse opacity
        const pulse = (Math.sin(p.phase) + 1) * 0.5;
        const currentOpacity = p.opacity * (0.5 + pulse * 0.5);

        // Update DOM directly - no React state
        const el = particleElementsRef.current[i];
        if (el) {
          el.style.transform = `translate3d(${p.x}%, ${p.y}%, 0) scale(${1 + Math.sin(p.phase * 2) * 0.1})`;
          el.style.opacity = `${p.opacity * (0.5 + pulse * 0.5)}`;
          el.style.width = `${p.size}px`;
          el.style.height = `${p.size}px`;
          el.style.background = p.color;
          el.style.boxShadow = `0 0 ${p.size * 2}px ${p.color}`;
        }
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current!);
  }, [mounted, prefersReducedMotion, particles]);

  if (!mounted || prefersReducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden"
      aria-hidden="true"
      style={{ background: "#080B14" }}
    >
      {/* Subtle ambient gradient overlay */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at 30% 20%, rgba(139, 92, 246, 0.04) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(34, 211, 238, 0.03) 0%, transparent 50%)"
      }} />
      
      {/* Particle container - elements created via ref */}
    </div>
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  opacity: number;
  phase: number;
}

interface NeuralNetworkEnvironmentProps {
  prefersReducedMotion: boolean;
}