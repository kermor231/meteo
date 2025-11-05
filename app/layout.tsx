import type { Metadata } from "next";
import { Lato } from 'next/font/google';
import "./globals.css";

const lato = Lato({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Meteo Italia - Previsioni del tempo",
  description: "Previsioni meteo in tempo reale per Milano e Roma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body className={lato.className}>{children}</body>
    </html>
  );
}
