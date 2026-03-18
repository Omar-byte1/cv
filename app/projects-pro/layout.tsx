import type { Metadata } from "next";

import styles from "@/styles/projects-pro.module.css";

export const metadata: Metadata = {
  title: "Projets Pro · Omar Bakri",
  description: "Expériences et projets full‑stack, backend et microservices.",
};

export default function ProjectsProLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Projets Professionnels</h1>
        <span className={styles.subtitle}>Cards interactives + détails expand.</span>
      </header>
      {children}
    </>
  );
}

