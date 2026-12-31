"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";
import { Icons } from "@/lib/icons";
import { AssetIcon } from "@/components/ui/AssetIcon";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Education", href: "/education" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Hackathons", href: "/hackathons" },
  { label: "Certifications", href: "/certifications" },
  { label: "Achievements", href: "/achievements" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeSection = pathname === "/" ? "home" : pathname.split("/")[1] || "home";

  return (
    <>
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 theme-navbar transition-colors duration-200",
          isScrolled
            ? "py-3 shadow-[0_4px_30px_rgba(139,92,246,0.1)]"
            : "py-3"
        )}
      >
        <div className="mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 text-primary-text hover:opacity-80 transition-opacity"
            aria-label="Devendra Kumar - Home"
          >
            <Image
              src="/branding/devendra-logo.svg"
              alt="Devendra Kumar Logo"
              width={32}
              height={32}
              className="w-8 h-8 sm:w-9 sm:h-9"
              priority
            />
            <span className="font-heading font-semibold text-base whitespace-nowrap hidden sm:block">Devendra Kumar</span>
          </Link>

          <nav className="hidden xl:flex items-center gap-3 2xl:gap-5" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative whitespace-nowrap font-medium text-sm transition-colors duration-200",
                  activeSection === (item.href === "/" ? "home" : item.href.split("/")[1])
                    ? "text-primary-accent"
                    : "text-muted-text hover:text-primary-text"
                )}
                aria-current={activeSection === (item.href === "/" ? "home" : item.href.split("/")[1]) ? "page" : undefined}
              >
                {item.label}
                {activeSection === (item.href === "/" ? "home" : item.href.split("/")[1]) && (
                  <span className="absolute bottom-[-6px] left-0 right-0 h-0.5 bg-gradient-to-r from-primary-accent to-secondary-accent rounded-full animate-scale-in" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl glass hover:bg-secondary-bg transition-colors"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Icons.sun className="w-5 h-5 text-primary-text" />
              ) : (
                <Icons.moon className="w-5 h-5 text-primary-text" />
              )}
            </button>

            <div className="hidden min-[1400px]:flex items-center gap-2">
              <a
                href="https://github.com/devendrarajput8"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
                aria-label="GitHub"
              >
                <AssetIcon src="/icons/technologies/github.svg" size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/devendra-kumar-240aa2382/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
                aria-label="LinkedIn"
              >
                <AssetIcon src="/icons/technologies/linkedin.svg" size={20} />
              </a>
              <a
                href="mailto:devendraraj1056@gmail.com"
                className="p-2 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
                aria-label="Email"
              >
                <Icons.mail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl glass hover:bg-secondary-bg transition-colors"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <Icons.x className="w-6 h-6" /> : <Icons.menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-accent/50 to-transparent" />
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-x-0 top-16 bottom-0 z-40 xl:hidden glass-strong overflow-y-auto flex flex-col items-center gap-5 py-8"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-xl glass hover:bg-secondary-bg transition-colors"
            aria-label="Close menu"
          >
            <Icons.x className="w-6 h-6" />
          </button>
          <nav className="flex flex-col items-center gap-3" role="navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "font-heading text-lg font-medium transition-colors",
                  activeSection === (item.href === "/" ? "home" : item.href.split("/")[1])
                    ? "text-primary-accent"
                    : "text-primary-text hover:text-primary-accent"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4 pt-8">
            <a
              href="https://github.com/devendrarajput8"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
            >
              <AssetIcon src="/icons/technologies/github.svg" size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/devendra-kumar-240aa2382/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
            >
              <AssetIcon src="/icons/technologies/linkedin.svg" size={24} />
            </a>
            <a
              href="mailto:devendraraj1056@gmail.com"
              className="p-3 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
            >
              <Icons.mail className="w-6 h-6" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}