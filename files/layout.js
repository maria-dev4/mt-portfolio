import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Maria Aktar Epu | Junior Full Stack Developer",
  description:
    "Portfolio of Maria Aktar Epu, a junior full stack developer building web apps with Next.js, Node.js and MongoDB.",
  openGraph: {
    title: "Maria Aktar Epu | Junior Full Stack Developer",
    description: "Full stack projects built with Next.js, Node.js and MongoDB.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
