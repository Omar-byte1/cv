import type { Metadata } from "next";

import styles from "@/styles/hobbies.module.css";

export const metadata: Metadata = {
  title: "Hobbies · Omar Bakri",
  description: "Sport, discipline et esprit d’équipe.",
};

export default function HobbiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Hobbies</h1>
        <span className={styles.hint}>Survole les cartes pour les effets.</span>
      </header>
      {children}
    </>
  );
}

