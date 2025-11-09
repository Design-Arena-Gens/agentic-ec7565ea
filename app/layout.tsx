import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flux AI - Create Stunning Images with AI",
  description: "Generate beautiful images using AI technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
