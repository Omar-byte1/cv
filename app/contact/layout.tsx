import type { Metadata } from "next";

import styles from "@/styles/contact.module.css";

export const metadata: Metadata = {
  title: "Contact · Omar Bakri",
  description: "Téléphone, email et GitHub.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Contact</h1>
        <span className={styles.subtitle}>On échange quand tu veux.</span>
      </header>
      {children}
    </>
  );
}

