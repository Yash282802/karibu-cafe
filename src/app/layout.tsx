import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";

export const metadata: Metadata = {
  title: "Karibu Café & Restaurant | Premium Multi-Cuisine Dining",
  description: "Discover Karibu's premium café experience. Artisan coffee, wood-fired pizza, fresh pasta, and more. There's something for everyone.",
  keywords: ["café", "restaurant", "coffee", "pizza", "pasta", "multi-cuisine", "best café"],
  openGraph: {
    title: "Karibu Café & Restaurant",
    description: "Premium café experience with artisan coffee, wood-fired pizza, and fresh pasta",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
