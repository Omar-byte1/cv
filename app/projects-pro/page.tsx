"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

import { PageTransition } from "@/components/PageTransition";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import styles from "@/styles/projects-pro.module.css";

type Project = {
  title: string;
  stack: string[];
  description: string;
  badge: { label: string; variant: "cyan" | "violet" | "orange" };
  details: string[];
};

const projects: Project[] = [
  {
    title: "Gestion des Demandes de Stage",
    stack: ["Spring Boot", "Java", "React", "MySQL"],
    description:
      "Application web fullstack pour gérer le cycle complet des demandes de stage (dépôt, suivi, validation).",
    badge: { label: "Fullstack", variant: "cyan" },
    details: [
      "Workflows : dépôt → traitement → validation, avec statuts traçables.",
      "Séparation front/back, API REST et persistance relationnelle.",
    ],
  },
  {
    title: "Gestion des Incidents",
    stack: ["Spring Boot", "Java", "Thymeleaf", "PostgreSQL"],
    description:
      "Système de ticketing pour signaler, suivre et résoudre les incidents IT en entreprise.",
    badge: { label: "Backend", variant: "violet" },
    details: [
      "Tickets, priorités, historique et assignations.",
      "Rendu server‑side avec Thymeleaf, DB PostgreSQL.",
    ],
  },
  {
    title: "Gestion RH Microservices",
    stack: ["Spring Boot", "Java", "Next.js", "Docker", "API Gateway"],
    description:
      "Architecture microservices pour gérer les employés, congés et paies avec une interface Next.js.",
    badge: { label: "Microservices", variant: "orange" },
    details: [
      "Services dédiés + API Gateway, communication via API.",
      "Conteneurisation Docker, focus scalabilité et découplage.",
    ],
  },
];

export default function ProjectsProPage() {
  const [open, setOpen] = React.useState<Record<string, boolean>>({});

  return (
    <PageTransition>
      <div className={styles.grid}>
        {projects.map((p) => {
          const isOpen = Boolean(open[p.title]);
          const detailsId = `details-${p.title.replace(/\\s+/g, "-").toLowerCase()}`;
          return (
            <Card key={p.title} className={`${styles.card} ${styles.cardHover}`}>
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
                <div className={styles.stack}>
                  <Badge variant={p.badge.variant}>{p.badge.label}</Badge>
                  {p.stack.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </CardHeader>

              <CardContent>
                <p className={styles.desc}>{p.description}</p>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className={styles.details}
                      id={detailsId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <ul>
                        {p.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>

              <div className={styles.actions}>
                <Button
                  variant="ghost"
                  onClick={() => setOpen((s) => ({ ...s, [p.title]: !isOpen }))}
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                >
                  Voir détails {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </PageTransition>
  );
}

