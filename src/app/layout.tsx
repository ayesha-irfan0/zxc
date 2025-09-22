import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PizzaHub",
  description: "Delicious pizza delivered fresh to your door",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-yellow-50 text-gray-900">
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
            <h1 className="font-extrabold text-2xl text-red-600">🍕 PizzaHub</h1>
            <div className="flex gap-8 text-base font-medium">
              <Link href="/" className="hover:text-red-600">Home</Link>
              <Link href="/about" className="hover:text-red-600">About</Link>
              <Link href="/contact" className="hover:text-red-600">Contact</Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-16">
          <p>© 2025 PizzaHub. Freshly baked with ❤️ daily.</p>
        </footer>
      </body>
    </html>
  );
}
