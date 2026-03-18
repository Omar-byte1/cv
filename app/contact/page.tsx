"use client";

import { motion } from "framer-motion";
import { Github, Mail, Phone } from "lucide-react";

import { PageTransition } from "@/components/PageTransition";
import { Card } from "@/components/ui/card";

import styles from "@/styles/contact.module.css";

const items = [
  {
    label: "Téléphone",
    value: "0701203128",
    Icon: Phone,
    href: "tel:0701203128",
    hint: "",
  },
  {
    label: "Email",
    value: "bakri3319@gmail.com",
    Icon: Mail,
    href: "mailto:bakri3319@gmail.com",
    hint: "",
  },
  {
    label: "GitHub",
    value: "omar-byte1",
    Icon: Github,
    href: "https://github.com/omar-byte1",
    hint: "Retrouve tous mes projets sur mon GitHub ↗",
  },
] as const;

export default function ContactPage() {
  return (
    <PageTransition>
      <motion.div
        className={styles.grid}
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.12, delayChildren: 0.12 } },
        }}
      >
        {items.map(({ label, value, Icon, href, hint }) => (
          <motion.a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            variants={{
              hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
              show: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            style={{ display: "block" }}
          >
            <Card className={styles.card}>
              <div className={styles.row}>
                <h3 className={styles.label}>{label}</h3>
                <Icon className={styles.icon} aria-hidden="true" />
              </div>
              <p className={styles.value}>
                <span className={styles.link}>{value}</span>
              </p>
              {hint ? <p className={styles.hint}>{hint}</p> : null}
            </Card>
          </motion.a>
        ))}
      </motion.div>
    </PageTransition>
  );
}

