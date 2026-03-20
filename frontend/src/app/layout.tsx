import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LexiGuard | AI Legal Assistant",
  description: "Advanced RAG-powered legal procedure advisor",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-legal-dark overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}