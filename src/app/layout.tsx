import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PortfolioBackground } from "@/components/animations/PortfolioBackground";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Devendra Kumar | AI/ML Developer Portfolio",
    template: "%s | Devendra Kumar",
  },
  description: "Devendra Kumar - AI/ML Developer and Aspiring Machine Learning Engineer. Specializing in Machine Learning, Deep Learning, Generative AI, and building intelligent data-driven solutions.",
  keywords: [
    "Devendra Kumar",
    "AI/ML Developer",
    "Machine Learning Engineer",
    "Artificial Intelligence",
    "Deep Learning",
    "Generative AI",
    "Python Developer",
    "Portfolio",
    "AI Projects",
    "Machine Learning Projects",
  ],
  authors: [{ name: "Devendra Kumar" }],
  creator: "Devendra Kumar",
  publisher: "Devendra Kumar",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Devendra Kumar Portfolio",
    title: "Devendra Kumar | AI/ML Developer",
    description: "AI/ML Developer and Aspiring Machine Learning Engineer portfolio showcasing projects in Machine Learning, Deep Learning, Generative AI, and Healthcare AI.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Devendra Kumar - AI/ML Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devendra Kumar | AI/ML Developer",
    description: "AI/ML Developer and Aspiring Machine Learning Engineer portfolio.",
    images: ["/og-image.jpg"],
    creator: "@devendrarajput8",
  },
  verification: {
    google: "google-site-verification-code",
  },
  icons: {
    icon: [
      { url: "/branding/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/branding/favicon.svg", type: "image/svg+xml", sizes: "32x32" },
      { url: "/branding/favicon.svg", type: "image/svg+xml", sizes: "16x16" },
    ],
    shortcut: "/branding/favicon.svg",
    apple: "/branding/favicon.svg",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F7FC" },
    { media: "(prefers-color-scheme: dark)", color: "#080B14" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved theme before CSS paints. Static script; no user input. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";var r=document.documentElement;r.classList.toggle("light",t==="light");r.dataset.theme=t;})();` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <PortfolioBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}