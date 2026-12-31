"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icons } from "@/lib/icons";
import { AssetIcon } from "@/components/ui/AssetIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { name: "GitHub", href: "https://github.com/devendrarajput8", icon: Icons.folderGit2 },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/devendra-kumar-240aa2382/", icon: Icons.link2 },
    { name: "Email", href: "mailto:devendraraj1056@gmail.com", icon: Icons.mail },
  ];

  return (
    <footer className="relative pt-16 pb-8 bg-secondary-bg/50 border-t border-border">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="Devendra Kumar - Home">
              <Image
                src="/branding/devendra-logo.svg"
                alt="Devendra Kumar Logo"
                width={40}
                height={40}
                className="w-10 h-10"
                priority
              />
              <span className="font-heading font-semibold text-xl">Devendra Kumar</span>
            </Link>
            <p className="text-muted-text mb-6 leading-relaxed">
              AI/ML Developer passionate about building intelligent, data-driven solutions.
              Specializing in Machine Learning, Deep Learning, and Generative AI.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-all duration-300 group"
                  aria-label={social.name}
                >
                  {social.name === "GitHub" ? <AssetIcon src="/icons/technologies/github.svg" size={20} /> : social.name === "LinkedIn" ? <AssetIcon src="/icons/technologies/linkedin.svg" size={20} /> : <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-6">Quick Navigation</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-text hover:text-primary-accent transition-colors flex items-center gap-2 group"
                    >
                      <span>{link.label}</span>
                      <Icons.arrowUp className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold mb-6">Connect With Me</h3>
            <div className="space-y-3">
              <a
                href="mailto:devendraraj1056@gmail.com"
                className="flex items-center gap-3 text-muted-text hover:text-primary-accent transition-colors group"
              >
                <Icons.mail className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span>devendraraj1056@gmail.com</span>
              </a>
              <a
                href="https://github.com/devendrarajput8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-text hover:text-primary-accent transition-colors group"
              >
                <AssetIcon src="/icons/technologies/github.svg" size={20} />
                <span>github.com/devendrarajput8</span>
              </a>
              <a
                href="https://www.linkedin.com/in/devendra-kumar-240aa2382/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-text hover:text-primary-accent transition-colors group"
              >
                <AssetIcon src="/icons/technologies/linkedin.svg" size={20} />
                <span>linkedin.com/in/devendra-kumar</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-text text-sm">
            &copy; {currentYear} Devendra Kumar. All rights reserved.
          </p>
          <p className="text-muted-text text-sm flex items-center gap-2">
            Designed with
            <Icons.heart className="w-4 h-4 text-error-text" aria-hidden="true" />
            developed with passion
            <Icons.sparkles className="w-4 h-4 text-primary-accent" aria-hidden="true" />
            driven by AI
          </p>
          <button
            className="p-2 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
          >
            <Icons.arrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}