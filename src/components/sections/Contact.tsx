"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { personalInfo } from "@/config/portfolio";
import { Icons } from "@/lib/icons";
import { AssetIcon } from "@/components/ui/AssetIcon";

interface ContactItem {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  copyable: boolean;
  field: string;
  show?: boolean;
}

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactInfo: ContactItem[] = [
    {
      label: "Email",
      value: personalInfo.email,
      icon: Icons.mail,
      href: `mailto:${personalInfo.email}`,
      copyable: true,
      field: "email",
    },
    {
      label: "Phone",
      value: personalInfo.phone,
      icon: Icons.phone,
      href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
      copyable: true,
      field: "phone",
      show: personalInfo.showPhone,
    },
    {
      label: "Location",
      value: personalInfo.location,
      icon: Icons.mapPin,
      href: "#",
      copyable: false,
      field: "location",
    },
  ];

  const socialLinks = [
    { name: "GitHub", href: personalInfo.github, icon: Icons.folderGit2, label: "View my repositories" },
    { name: "LinkedIn", href: personalInfo.linkedin, icon: Icons.link2, label: "Connect professionally" },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30 inline-block mb-6">
            Contact
          </span>
          <h2 id="contact-heading" className="section-heading gradient-text mb-6">
            Let&apos;s Work Together
          </h2>
          <p className="section-subheading mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card variant="glass-strong" hover className="h-full">
              <CardContent className="space-y-8 p-8">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary-text mb-2">Get In Touch</h3>
                  <p className="text-muted-text">Feel free to reach out through any of these channels.</p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    item.show !== false && (
                      <motion.div
                        key={item.label}
                        whileHover={{ x: 4 }}
                        className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-secondary-bg transition-colors group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <item.icon className="w-6 h-6 gradient-text" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-muted-text text-sm">{item.label}</p>
                          <div className="flex items-center gap-2">
                            <a
                              href={item.href}
                              className="font-medium text-primary-text hover:text-primary-accent transition-colors truncate block"
                              target={item.href.startsWith("http") ? "_blank" : undefined}
                              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            >
                              {item.value}
                            </a>
                            {item.copyable && (
                              <button
                                onClick={() => handleCopy(item.value, item.field)}
                                className="p-2 rounded-lg glass hover:bg-secondary-bg transition-colors opacity-0 group-hover:opacity-100"
                                aria-label={copiedField === item.field ? "Copied!" : `Copy ${item.label.toLowerCase()}`}
                              >
                                {copiedField === item.field ? (
                                  <Icons.check className="w-4 h-4 text-success-text" />
                                ) : (
                                  <Icons.copy className="w-4 h-4 text-muted-text" />
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )
                  ))}

                  <div className="pt-4 border-t border-border/50">
                    <h4 className="font-medium text-primary-text mb-4 flex items-center gap-2">
                      <Icons.externalLink className="w-4 h-4 gradient-text" />
                      Social Links
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {socialLinks.map((social) => (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-xl glass hover:bg-secondary-bg hover:text-primary-accent hover:border-primary-accent/50 transition-all group"
                          aria-label={social.label}
                        >
                          {social.name === "GitHub" ? <AssetIcon src="/icons/technologies/github.svg" size={20} /> : social.name === "LinkedIn" ? <AssetIcon src="/icons/technologies/linkedin.svg" size={20} /> : <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />}
                          <span className="font-medium text-primary-text">{social.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border/50">
                  <Badge variant="secondary" size="md" dot className="text-sm">
                    {personalInfo.availability}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <Card variant="glass-strong" hover>
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-bold text-primary-text mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      error={formStatus === "error" && !formData.name ? "Name is required" : undefined}
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      error={formStatus === "error" && !formData.email ? "Valid email is required" : undefined}
                    />
                  </div>
                  <Input
                    label="Subject"
                    placeholder="Project inquiry, collaboration, etc."
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    error={formStatus === "error" && !formData.subject ? "Subject is required" : undefined}
                  />
                  <Textarea
                    label="Message"
                    placeholder="Tell me about your project, opportunity, or just say hi!"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    required
                    error={formStatus === "error" && !formData.message ? "Message is required" : undefined}
                  />

                  <AnimatePresence mode="wait">
                    {formStatus === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30"
                      >
                        <Icons.checkCircle className="w-5 h-5 text-success-text flex-shrink-0" />
                        <p className="text-success-text">Message sent successfully! I&apos;ll get back to you soon.</p>
                      </motion.div>
                    )}
                    {formStatus === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30"
                      >
                        <Icons.alertCircle className="w-5 h-5 text-error-text flex-shrink-0" />
                        <p className="text-error-text">Failed to send message. Please try again or email directly.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    loading={formStatus === "submitting"}
                    icon={<Icons.send className="w-5 h-5" />}
                    iconPosition="right"
                  >
                    {formStatus === "submitting" ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Card variant="glass" padding="lg" className="max-w-2xl mx-auto">
            <h3 className="font-heading text-xl font-semibold text-primary-text mb-3">
              Prefer Direct Contact?
            </h3>
            <p className="text-muted-text mb-6">
              Feel free to reach out directly via email or connect on LinkedIn for faster response.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant="primary"
                icon={<Icons.mail className="w-5 h-5" />}
                asChild
              >
                <a href={`mailto:${personalInfo.email}?subject=Portfolio Inquiry&body=Hi Devendra,%0D%0A%0D%0AI came across your portfolio and...`}>
                  Email Me Directly
                </a>
              </Button>
              <Button
                variant="outline"
                icon={<Icons.link2 className="w-5 h-5" />}
                asChild
              >
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}