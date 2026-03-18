import type { Metadata } from "next";

import styles from "@/styles/competences.module.css";

export const metadata: Metadata = {
  title: "Compétences · Omar Bakri",
  description: "Langages, frameworks, bases de données, DevOps et méthodes.",
};

export default function CompetencesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Compétences</h1>
        <span className={styles.subtitle}>Barres animées + badges + tooltips.</span>
      </header>
      {children}
    </>
  );
}

