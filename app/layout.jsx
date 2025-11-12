import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "OrbitCorp | Quantum AI",
  description: "AI with Quantum Power — by OrbitCorp",
  icons: {
    icon: "/logo-mobile.jpg", // or "/logo.jpg"
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[var(--orbit-dark)] text-[var(--orbit-light)]">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
