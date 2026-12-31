"use client";

import { useEffect, useRef } from "react";
import { Icons } from "@/lib/icons";

const skills = [
  ["Python", Icons.terminal, "var(--icon-blue)"], ["Machine Learning", Icons.brain, "var(--icon-violet)"],
  ["PyTorch", Icons.sparkles, "var(--icon-orange)"], ["Scikit-learn", Icons.sparkles, "var(--icon-amber)"],
  ["NumPy", Icons.zap, "var(--icon-blue)"], ["Pandas", Icons.layers, "var(--icon-indigo)"],
  ["FastAPI", Icons.server, "var(--icon-green)"], ["Docker", Icons.box, "var(--icon-cyan)"],
  ["SQL", Icons.database, "var(--icon-green)"], ["PostgreSQL", Icons.database, "var(--icon-blue)"],
  ["Git", Icons.gitBranch, "var(--icon-orange)"], ["GitHub", Icons.folderGit2, "var(--icon-slate)"],
] as const;

export function ProfileSkillOrbit({ prefersReducedMotion }: { prefersReducedMotion: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = layer.current;
    if (!root || prefersReducedMotion) return;
    const badges = Array.from(root.querySelectorAll<HTMLElement>("[data-orbit-badge]"));
    const media = window.matchMedia("(min-width: 1024px)");
    let frame = 0, elapsed = 0, previous = 0, visible = true;
    let width = root.clientWidth, height = root.clientHeight;
    const resize = new ResizeObserver(() => { width = root.clientWidth; height = root.clientHeight; });
    resize.observe(root);
    const draw = (time: number) => {
      if (previous) elapsed += Math.min(time - previous, 50) / 1000;
      previous = time;
      badges.forEach((badge, i) => {
        const ring = i < 6 ? 0 : 1;
        const a = (i % 6) * Math.PI / 3 + ring * Math.PI / 6 + elapsed * 2 * Math.PI / (ring ? -38 : 28);
        const initial = (i % 6) * Math.PI / 3 + ring * Math.PI / 6;
        const dx = (Math.cos(a) - Math.cos(initial)) * width * (ring ? .40 : .35);
        const dy = (Math.sin(a) - Math.sin(initial)) * height * .19;
        badge.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
        badge.style.zIndex = String(10 + Math.round(5 * Math.sin(a)));
      });
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame); previous = 0;
      if (visible && !document.hidden && media.matches) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(root);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); badges.forEach(badge => { badge.style.removeProperty("transform"); badge.style.removeProperty("z-index"); }); media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [prefersReducedMotion]);
  return <div ref={layer} className="profile-orbit" aria-label="Technical skills">
    <div className="profile-orbit-ring ring-one" aria-hidden="true" />
    <div className="profile-orbit-ring ring-two" aria-hidden="true" />
    {skills.map(([name, Icon, color], i) => {
      const ring = i < 6 ? 0 : 1;
      const a = (i % 6) * Math.PI / 3 + ring * Math.PI / 6;
      return <div key={name} data-orbit-badge className="profile-orbit-badge" style={{left: `${50 + Math.cos(a) * (ring ? 40 : 35)}%`, top: `${(ring ? 76 : 25) + Math.sin(a) * 19}%`}}>
        <Icon aria-hidden="true" style={{color}} /> <span>{name}</span>
      </div>;
    })}
  </div>;
}
