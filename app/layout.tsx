import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nossa História",
  description: "Um cantinho especial para nós.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}