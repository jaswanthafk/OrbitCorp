import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata = {
  metadataBase: new URL("https://yourdomain.com"),
  title: {
    default: "OrbitCorp | Quantum-Powered AI Automation",
    template: "%s | OrbitCorp",
  },
  description:
    "OrbitCorp pioneers intelligent autonomy — merging AI and quantum computing to redefine decision-making and productivity.",
  keywords: [
    "OrbitCorp",
    "AI",
    "Quantum Computing",
    "Automation",
    "Artificial Intelligence",
    "Productivity",
    "Innovation",
    "Next.js",
    "Technology",
  ],
  authors: [{ name: "OrbitCorp", url: "https://yourdomain.com" }],
  creator: "OrbitCorp",
  publisher: "OrbitCorp",
  applicationName: "OrbitCorp Platform",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://orbitcorp.vercel.app/",
  },
  themeColor: "#000000",
  colorScheme: "dark",
  openGraph: {
    title: "OrbitCorp | Quantum-Powered AI Automation",
    description:
      "Merging AI and quantum computing for smarter, faster, and emotionally intelligent systems.",
    url: "https://orbitcorp.vercel.app/",
    siteName: "OrbitCorp",
    images: [
      {
        url: "/logo-mobile.jpg",
        width: 1200,
        height: 630,
        alt: "OrbitCorp Quantum AI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrbitCorp | Quantum-Powered AI Automation",
    description:
      "Redefining decision-making through AI + quantum-enhanced autonomy.",
    creator: "@orbitcorp",
    site: "@orbitcorp",
    images: ["/logo.jpg"],
  },
  icons: {
    icon: [
      { url: "/logo.jpg" },
      { url: "/logo-mobile.jpg", type: "image/jpeg" },
    ],
    shortcut: ["/logo.jpg"],
    apple: [
      { url: "/logo.jpg", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[var(--orbit-dark)] text-[var(--orbit-light)] antialiased selection:bg-[var(--orbit-accent)]/30 selection:text-[var(--orbit-light)]">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
