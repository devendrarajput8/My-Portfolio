"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { certifications } from "@/config/portfolio";
import { Icons } from "@/lib/icons";
import { Award, CheckCircle, Calendar, Shield, Eye, ExternalLink, FileText } from "lucide-react";

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const hasCertifications = certifications.length > 0;

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? certifications.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === certifications.length - 1 ? 0 : prev + 1));
  };

  if (!hasCertifications) {
    return (
      <section
        id="certifications"
        className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
        aria-labelledby="certifications-heading"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30 inline-block mb-6">
              Certifications
            </span>
            <h2 id="certifications-heading" className="section-heading gradient-text mb-6">
              Professional Certifications
            </h2>
            <p className="section-subheading mx-auto mb-12">
              Verified credentials and professional certifications in AI/ML and related technologies.
            </p>

            <Card variant="glass" padding="lg" className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary-text mb-3">
                Coming Soon
              </h3>
              <p className="text-muted-text mb-6">
                This section will be populated with verified certifications as they are completed. 
                Certifications will include credential IDs, verification links, and preview images.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="primary" size="sm" dot>TensorFlow Developer</Badge>
                <Badge variant="secondary" size="sm" dot>AWS ML Specialty</Badge>
                <Badge variant="primary" size="sm" dot>Google Cloud ML</Badge>
                <Badge variant="secondary" size="sm" dot>Deep Learning.AI</Badge>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="certifications-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/3 via-transparent to-secondary-accent/3" />
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="px-4 py-1.5 rounded-full glass text-sm font-medium gradient-text border border-primary-accent/30 inline-block mb-6">
            Certifications
          </span>
          <h2 id="certifications-heading" className="section-heading gradient-text mb-6">
            Professional Certifications
          </h2>
          <p className="section-subheading mx-auto">
            Verified credentials demonstrating expertise in AI/ML, Cloud, and Software Development.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.name}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}
              >
                <Card variant="glass-strong" hover className="h-full relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Badge variant="primary" size="sm">
                      <CheckCircle className="w-3 h-3 mr-1" stroke="var(--icon-green)" fill="none" strokeWidth={2} />
                      Verified
                    </Badge>
                  </div>
                  <CardContent className="space-y-4 h-full flex flex-col">
                    <div className="aspect-video relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-accent/10 to-secondary-accent/10 flex items-center justify-center">
                      {cert.image ? (
                        <Image
                          src={cert.image}
                          alt={cert.name}
                          fill
                          className="object-cover"
                          sizes="100vw"
                        />
                      ) : (
                        <div className="text-center">
                          <Award className="w-16 h-16" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col">
                      <h3 className="font-heading text-lg font-semibold text-primary-text line-clamp-2">
                        {cert.name}
                      </h3>
                      <p className="text-muted-text text-sm mt-1">{cert.issuer}</p>

                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge variant="outline" size="sm">
                          <Calendar className="w-3 h-3 mr-1" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                          {cert.date}
                        </Badge>
                        <Badge variant="outline" size="sm">
                          <Shield className="w-3 h-3 mr-1" stroke="var(--icon-pink)" fill="none" strokeWidth={2} />
                          {cert.credentialId}
                        </Badge>
                      </div>

                      <div className="mt-auto pt-4 border-t border-border/50 flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Eye className="w-4 h-4" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />}
                          onClick={() => setSelectedCert(cert)}
                        >
                          View
                        </Button>
                        {cert.verificationUrl && (
                          <Button
                            variant="outline"
                            size="sm"
                            icon={<ExternalLink className="w-4 h-4" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />}
                            iconPosition="right"
                            asChild
                          >
                            <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer">
                              Verify
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <p className="text-muted-text text-sm">
              Showing {certifications.length} certification{certifications.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {selectedCert && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedCert(null)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute top-4 right-4 z-10">
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 rounded-xl glass hover:bg-secondary-bg transition-colors"
                    aria-label="Close modal"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="aspect-video relative overflow-hidden rounded-xl bg-gradient-to-br from-primary-accent/10 to-secondary-accent/10 flex items-center justify-center">
                    {selectedCert.image ? (
                      <Image
                        src={selectedCert.image}
                        alt={selectedCert.name}
                        fill
                        className="object-cover"
                        sizes="100vw"
                      />
                    ) : (
                      <Award className="w-24 h-24" stroke="var(--icon-amber)" fill="none" strokeWidth={2} />
                    )}
                  </div>

                  <div>
                    <Badge variant="primary" className="mb-3">
                      <CheckCircle className="w-3 h-3 mr-1" stroke="var(--icon-green)" fill="none" strokeWidth={2} />
                      Verified Certification
                    </Badge>
                    <h2 id="cert-modal-title" className="font-heading text-2xl font-bold text-primary-text mb-2">
                      {selectedCert.name}
                    </h2>
                    <p className="text-muted-text">{selectedCert.issuer}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-3 p-3 rounded-xl glass">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                        <Calendar className="w-5 h-5" stroke="var(--icon-cyan)" fill="none" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-muted-text text-xs">Issue Date</p>
                        <p className="font-medium text-primary-text">{selectedCert.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl glass">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-accent/20 to-secondary-accent/20 flex items-center justify-center">
                        <Shield className="w-5 h-5" stroke="var(--icon-pink)" fill="none" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-muted-text text-xs">Credential ID</p>
                        <p className="font-medium text-primary-text text-sm truncate">{selectedCert.credentialId}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-border/50">
                    {selectedCert.verificationUrl && (
                      <Button
                        variant="primary"
                        icon={<ExternalLink className="w-4 h-4" stroke="#fff" fill="none" strokeWidth={2} />}
                        iconPosition="right"
                        asChild
                      >
                        <a href={selectedCert.verificationUrl} target="_blank" rel="noopener noreferrer">
                          Verify Credential
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      icon={<FileText className="w-4 h-4" stroke="var(--icon-purple)" fill="none" strokeWidth={2} />}
                      iconPosition="right"
                    >
                      View Certificate
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}