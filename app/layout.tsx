import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "../styles/globals.css";
import { Sidebar } from "@/components/Sidebar";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Omar Bakri · Portfolio",
  description:
    "CV numérique portfolio — étudiant ingénieur informatique (option MIAGE).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${syne.variable} ${dmSans.variable}`}>
      <body>
        <div className="appShell">
          <Sidebar />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
