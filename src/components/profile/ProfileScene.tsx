"use client";
import { useRef } from "react";
import Image from "next/image";
import { personalInfo } from "@/config/portfolio";
import { ProfileSkillOrbit } from "./ProfileSkillOrbit";

export function ProfileScene({ rotation, prefersReducedMotion }: { rotation: [number, number, number]; prefersReducedMotion: boolean }) {
  const photo = useRef<HTMLDivElement>(null);
  return <div className="profile-visual">
    <div className="profile-photo-anchor" onPointerMove={e => {
      if (prefersReducedMotion || e.pointerType === "touch") return;
      const r = e.currentTarget.getBoundingClientRect();
      photo.current?.style.setProperty("--mouse-x", `${(0.5 - (e.clientY-r.top)/r.height)*16}deg`);
      photo.current?.style.setProperty("--mouse-y", `${((e.clientX-r.left)/r.width-0.5)*24}deg`);
    }} onPointerLeave={() => { photo.current?.style.setProperty("--mouse-x", "0deg"); photo.current?.style.setProperty("--mouse-y", "0deg"); }}>
      <div ref={photo} className="profile-photo-tilt" style={{transform: prefersReducedMotion ? "none" : `perspective(1000px) rotateX(var(--mouse-x, 0deg)) rotateY(calc(${Math.max(-15, Math.min(15, rotation[1]*180/Math.PI))}deg + var(--mouse-y, 0deg)))`}}>
        <Image src={personalInfo.profileImage} alt="Devendra Kumar" fill priority sizes="(max-width: 1023px) 90vw, 480px" className="object-contain" />
      </div>
    </div>
    <ProfileSkillOrbit prefersReducedMotion={prefersReducedMotion} />
  </div>;
}
