"use client";

import { motion } from "framer-motion";
import {
  Banknote,
  Box,
  BrainCircuit,
  Cloud,
  Hospital,
  ShoppingCart,
  Warehouse,
} from "lucide-react";

import { PageTransition } from "@/components/PageTransition";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

import styles from "@/styles/projects-academiques.module.css";

type AcademicProject = {
  title: string;
  Icon: React.ComponentType<{ className?: string }>;
  stack: string[];
  description: string;
};

const items: AcademicProject[] = [
  {
    title: "Gestion des Stocks",
    Icon: Warehouse,
    stack: [".NET", "C#", "SQL Server"],
    description: "CRUD + reporting pour piloter les entrées/sorties et l’inventaire.",
  },
  {
    title: "Gestion E-commerce",
    Icon: ShoppingCart,
    stack: ["Flutter", "Dart", "Firebase"],
    description: "App mobile avec auth, catalogue, panier et données temps réel.",
  },
  {
    title: "Gestion Hospitalière",
    Icon: Hospital,
    stack: ["Java", "React", "Spring Boot"],
    description: "Gestion patients/rendez‑vous + API REST et interface web.",
  },
  {
    title: "E‑Bank Application",
    Icon: Banknote,
    stack: ["Java Spring", "React", "JWT Auth"],
    description: "Comptes, opérations, sécurité via JWT et rôles.",
  },
  {
    title: "Prédiction Performance Joueurs",
    Icon: BrainCircuit,
    stack: ["Python", "Flask", "Scikit‑learn", "ML"],
    description: "Modèle ML + API pour estimer des indicateurs de performance.",
  },
  {
    title: "Reconnaissance Faciale",
    Icon: Box,
    stack: ["Python", "TensorFlow", "CNN", "Flask"],
    description: "Pipeline CNN + endpoint Flask pour inférence et démonstration.",
  },
  {
    title: "Serveur OpenStack",
    Icon: Cloud,
    stack: ["OpenStack", "Instance VM", "Administration cloud"],
    description: "Déploiement, gestion d’instances et configuration réseau.",
  },
];

export default function ProjectsAcademiquesPage() {
  return (
    <PageTransition>
      <div className={styles.grid}>
        {items.map(({ title, Icon, stack, description }, idx) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.04, ease: "easeOut" }}
          >
            <Card className={styles.card}>
              <div className={styles.row}>
                <h3 className={styles.name}>{title}</h3>
                <Icon className={styles.icon} aria-hidden="true" />
              </div>
              <p className={styles.desc}>{description}</p>
              <div className={styles.stack}>
                {stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  );
}

