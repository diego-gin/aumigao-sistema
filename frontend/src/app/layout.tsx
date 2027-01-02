import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Instituto Aumigão",
  description: "Plataforma de adoção de animais do Instituto Aumigão.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}