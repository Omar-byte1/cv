"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  Contact,
  FolderKanban,
  Home,
  Sparkles,
  Target,
} from "lucide-react";

import styles from "./Sidebar.module.css";

const nav = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/hobbies", label: "Hobbies", Icon: Target },
  { href: "/projects-pro", label: "Projets Pro", Icon: BriefcaseBusiness },
  { href: "/projects-academiques", label: "Académiques", Icon: FolderKanban },
  { href: "/competences", label: "Compétences", Icon: Sparkles },
  { href: "/contact", label: "Contact", Icon: Contact },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      className={styles.sidebar}
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className={styles.top}>
        <div className={styles.logo} aria-label="Omar Bakri">
          OB
        </div>
      </div>

      <nav className={styles.nav} aria-label="Navigation principale">
        {nav.map(({ href, label, Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.link} ${isActive ? styles.active : ""}`}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              <span className={styles.label}>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <span className={styles.footerText}>MIAGE · Next.js · Full‑stack</span>
      </div>
    </motion.aside>
  );
}

