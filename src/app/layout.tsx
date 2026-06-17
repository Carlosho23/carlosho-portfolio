import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  icons: { icon: "/icon.svg" },
  title: "Carlosho | Full Stack Developer",
  description:
    "Portfólio de Carlosho — Full Stack Developer com +5 anos de experiência em Java, Spring Boot, Angular, React, Android e muito mais.",
  keywords: [
    "Full Stack Developer",
    "Java",
    "Spring Boot",
    "React",
    "Angular",
    "Next.js",
    "Android",
    "Paranavaí",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
