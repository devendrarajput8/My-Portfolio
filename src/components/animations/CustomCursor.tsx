"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CustomCursorProps {
  enabled?: boolean;
}

/**
 * Lightweight custom cursor - no React state in animation loops
 * Uses refs and requestAnimationFrame for 60fps performance
 */
export function CustomCursor({ enabled = true }: CustomCursorProps) {
  // Initialize refs
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });
  const isVisibleRef = useRef(false);
  const isClickingRef = useRef(false);
  const mountedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const prefersReducedMotionRef = useRef(false);
  const isTouchDeviceRef = useRef(false);

  // Mount detection
  useEffect(() => {
    mountedRef.current = true;
    prefersReducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    isTouchDeviceRef.current = window.matchMedia("(pointer: coarse), (hover: none)").matches;
    return () => { mountedRef.current = false; };
  }, []);

  // Mouse event listeners - NO setState
  useEffect(() => {
    if (!enabled) return;
    if (prefersReducedMotionRef.current || isTouchDeviceRef.current) return;

    const updatePosition = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      isVisibleRef.current = true;
    };

    const handleMouseDown = () => { isClickingRef.current = true; };
    const handleMouseUp = () => { isClickingRef.current = false; };
    const handleMouseEnter = () => { isVisibleRef.current = true; };
    const handleMouseLeave = () => { isVisibleRef.current = false; };

    document.addEventListener("mousemove", updatePosition, { passive: true });
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  // Animation loop - uses refs only, NO React state
  useEffect(() => {
    if (!enabled) return;
    if (prefersReducedMotionRef.current || isTouchDeviceRef.current) return;

    const animate = () => {
      if (!mountedRef.current) return;
      
      // Smooth follow interpolation
      currentMouseRef.current.x += (mouseRef.current.x - currentMouseRef.current.x) * 0.2;
      currentMouseRef.current.y += (mouseRef.current.y - currentMouseRef.current.y) * 0.2;

      const x = currentMouseRef.current.x;
      const y = currentMouseRef.current.y;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${x}px, ${y}px) ${isClickingRef.current ? 'scale(0.8)' : ''}`;
        cursorRef.current.style.opacity = isVisibleRef.current ? "1" : "0";
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${x}px, ${y}px)`;
        followerRef.current.style.opacity = isVisibleRef.current ? "1" : "0";
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mouse-x", `${x}px`);
        spotlightRef.current.style.setProperty("--mouse-y", `${y}px`);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current!);
  }, [enabled]);

  // Keep server/client markup consistent; CSS hides decorative effects on touch/reduced motion.
  if (!enabled) return null;

  return (
    <>
      <div
        ref={spotlightRef}
        className="custom-cursor-effect fixed inset-0 z-[9998] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="spotlight absolute inset-0"
          style={{
            background: `radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in srgb, var(--primary-accent) 5%, transparent), transparent 60%)`,
          }}
        />
      </div>
      <div
        ref={cursorRef}
        className={cn(
          "custom-cursor-effect cursor-ring fixed z-[9999] pointer-events-none",
          "w-6 h-6 rounded-full border-2 border-primary-accent",
          "transform -translate-x-1/2 -translate-y-1/2",
        )}
        aria-hidden="true"
      />
      <div
        ref={followerRef}
        className={cn(
          "custom-cursor-effect cursor-ring fixed z-[9998] pointer-events-none",
          "w-12 h-12 rounded-full border border-primary-accent/30",
          "transform -translate-x-1/2 -translate-y-1/2",
        )}
        aria-hidden="true"
      />
    </>
  );
}