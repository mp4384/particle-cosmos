import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Particle Cosmos — Interactive Generative Art",
  description: "An interactive particle system that responds to your mouse. Explore the cosmos of generative art.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
