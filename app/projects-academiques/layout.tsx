import type { Metadata } from "next";

import styles from "@/styles/projects-academiques.module.css";

export const metadata: Metadata = {
  title: "Projets Académiques · Omar Bakri",
  description: "Sélection de projets réalisés en formation.",
};

export default function ProjectsAcademiquesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Projets Académiques</h1>
        <span className={styles.subtitle}>Grille 2–3 colonnes responsive.</span>
      </header>
      {children}
    </>
  );
}

