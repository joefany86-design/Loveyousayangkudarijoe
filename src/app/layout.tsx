import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Selamat Ulang Tahun, Sayang! ❤️",
  description: "Sebuah ucapan ulang tahun yang penuh cinta untukmu",
  icons: {
    icon: "/heartlogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} antialiased`}
        style={{ background: '#0d0511', color: '#fff' }}
      >
        {children}
      </body>
    </html>
  );
}
