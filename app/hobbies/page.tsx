"use client";

import { motion } from "framer-motion";
import { Activity, Swords, Trophy } from "lucide-react";

import { PageTransition } from "@/components/PageTransition";
import { Card } from "@/components/ui/card";

import styles from "@/styles/hobbies.module.css";

type Hobby = {
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  glow: "cyan" | "violet" | "orange";
};

const hobbies: Hobby[] = [
  {
    title: "Running",
    description: "Courir me vide l'esprit et booste ma discipline.",
    Icon: Activity,
    glow: "cyan",
  },
  {
    title: "Football",
    description: "Esprit d'équipe et stratégie collective.",
    Icon: Trophy,
    glow: "violet",
  },
  {
    title: "Boxe",
    description: "La boxe forge la résistance mentale et physique.",
    Icon: Swords,
    glow: "orange",
  },
];

const glowShadow: Record<Hobby["glow"], string> = {
  cyan: "0 20px 70px rgba(0, 212, 255, 0.10)",
  violet: "0 20px 70px rgba(124, 58, 237, 0.10)",
  orange: "0 20px 70px rgba(245, 158, 11, 0.10)",
};

export default function HobbiesPage() {
  return (
    <PageTransition>
      <div className={styles.grid}>
        {hobbies.map(({ title, description, Icon, glow }) => (
          <motion.div
            key={title}
            whileHover={{ scale: 1.03, y: -2 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <Card className={styles.hobbyCard} style={{ boxShadow: glowShadow[glow] }}>
              <div className={styles.cardInner}>
                <div className={styles.iconRow}>
                  <Icon className={styles.icon} aria-hidden="true" />
                </div>
                <h3 className={styles.name}>{title}</h3>
                <p className={styles.desc}>{description}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  );
}

