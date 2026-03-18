"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { PageTransition } from "@/components/PageTransition";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import styles from "@/styles/home.module.css";

export default function Home() {
  const name = "Omar Bakri";
  return (
    <PageTransition>
      <section className={styles.wrap}>
        <div className={styles.bg} aria-hidden="true" />

        <div className={styles.content}>
          <div>
            <motion.h1
              className={styles.title}
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } },
              }}
            >
              {Array.from(name).map((ch, idx) => (
                <motion.span
                  key={`${ch}-${idx}`}
                  className={styles.letter}
                  variants={{
                    hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
                    show: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.42, ease: "easeOut" },
                    },
                  }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              ))}
            </motion.h1>

            <p className={styles.subtitle}>
              Étudiant Ingénieur Informatique · Option MIAGE
            </p>
            <p className={styles.desc}>
              Étudiant passionné par le développement full‑stack, les microservices et
              l’IA appliquée.
            </p>

            <div className={styles.ctas}>
              <Link href="/projects-pro" className={styles.ctaLink}>
                <Button>Voir mes projets</Button>
              </Link>
              <Link href="/contact" className={styles.ctaLink}>
                <Button variant="secondary">Me contacter</Button>
              </Link>
            </div>
          </div>

          <div className={styles.avatarCol}>
            <Avatar aria-label="Avatar Omar Bakri">
              <AvatarFallback>OB</AvatarFallback>
            </Avatar>
            <span className={styles.avatarLabel}>Full‑stack · Java · Next.js</span>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
