"use client";

import Image from "next/image";
import { useTheme } from "@/components/providers/ThemeProvider";

/** Use high-contrast local variants of line icons, preserving authentic brand colors. */
export function AssetIcon({ name, src, size = 28 }: { name?: string; src?: string; size?: number }) {
  const { theme } = useTheme();
  let asset = src ?? `/icons/concepts/${name ?? "code"}.svg`;
  if (theme === "light") {
    if (asset.startsWith("/icons/concepts/")) asset = asset.replace("/icons/concepts/", "/icons/concepts-light/");
    else if (asset === "/icons/technologies/github.svg") asset = "/icons/technologies/github-light.svg";
  }
  return (
    <Image src={asset} alt="" aria-hidden="true" width={size} height={size}
      loading="eager" unoptimized className="inline-block shrink-0 object-contain"
      style={{ width: size, height: size, flexShrink: 0, verticalAlign: "middle", opacity: 1 }} />
  );
}
