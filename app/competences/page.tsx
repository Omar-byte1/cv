"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Boxes,
  Braces,
  Database,
  GitBranch,
  KanbanSquare,
  ServerCog,
} from "lucide-react";

import { PageTransition } from "@/components/PageTransition";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { TooltipProvider, Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import styles from "@/styles/competences.module.css";

type Skill = { name: string; level: number };

function SkillBar({ name, level }: Skill) {
  return (
    <div className={styles.barRow}>
      <span className={styles.skillName}>{name}</span>
      <div className={styles.track} aria-label={`${name} ${level}%`}>
        <motion.div
          className={styles.fill}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <span className={styles.pct}>{level}%</span>
    </div>
  );
}

export default function CompetencesPage() {
  const languages: Skill[] = [
    { name: "Java", level: 88 },
    { name: "Python", level: 80 },
    { name: "TypeScript", level: 78 },
    { name: "C#", level: 72 },
    { name: "Dart", level: 66 },
    { name: "SQL", level: 76 },
    { name: "HTML/CSS", level: 82 },
  ];

  const frameworks: Skill[] = [
    { name: "Spring Boot", level: 86 },
    { name: "React", level: 80 },
    { name: "Next.js", level: 78 },
    { name: "Flutter", level: 70 },
    { name: "Flask", level: 68 },
    { name: ".NET", level: 70 },
    { name: "TensorFlow", level: 62 },
  ];

  const db = ["MySQL", "PostgreSQL", "SQL Server", "Firebase"] as const;
  const devops = ["Docker", "Git/GitHub", "OpenStack", "Postman", "Maven"] as const;

  return (
    <TooltipProvider>
      <PageTransition>
        <div className={styles.sections}>
          <Card className={styles.block}>
            <h2 className={styles.blockTitle}>Langages & Frameworks</h2>
            <p className={styles.muted}>
              Niveaux indicatifs avec animation au scroll.
            </p>

            <div className={styles.bars}>
              {languages.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>

            <div className={styles.bars} style={{ marginTop: 18 }}>
              {frameworks.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </Card>

          <div style={{ display: "grid", gap: 16 }}>
            <Card className={styles.block}>
              <h2 className={styles.blockTitle}>Bases de données</h2>
              <div className={styles.pillGrid}>
                {db.map((x) => (
                  <Tooltip key={x}>
                    <TooltipTrigger asChild>
                      <button type="button" className={styles.pill}>
                        <Database className={styles.pillIcon} aria-hidden="true" />
                        {x}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Modélisation, requêtes, optimisation.</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </Card>

            <Card className={styles.block}>
              <h2 className={styles.blockTitle}>DevOps & Outils</h2>
              <div className={styles.pillGrid}>
                {devops.map((x) => (
                  <Tooltip key={x}>
                    <TooltipTrigger asChild>
                      <button type="button" className={styles.pill}>
                        <ServerCog className={styles.pillIcon} aria-hidden="true" />
                        {x}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Build, tests, déploiement, API.</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </Card>

            <Card className={styles.block}>
              <h2 className={styles.blockTitle}>Méthodes</h2>
              <div className={styles.methodRow}>
                <div className={styles.methodLeft}>
                  <KanbanSquare className={styles.methodIcon} aria-hidden="true" />
                  <span style={{ fontWeight: 750 }}>Agile Scrum</span>
                </div>
                <Badge variant="orange">Team</Badge>
              </div>

              <div className={styles.pillGrid} style={{ marginTop: 14 }}>
                {[
                  { label: "UML", Icon: Braces, tip: "Diagrammes, conception." },
                  { label: "MVC", Icon: Boxes, tip: "Structuration de l’app." },
                  { label: "Microservices", Icon: Activity, tip: "Découplage, scalabilité." },
                  { label: "Git flow", Icon: GitBranch, tip: "Branches, PR, releases." },
                ].map(({ label, Icon, tip }) => (
                  <Tooltip key={label}>
                    <TooltipTrigger asChild>
                      <button type="button" className={styles.pill}>
                        <Icon className={styles.pillIcon} aria-hidden="true" />
                        {label}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>{tip}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </PageTransition>
    </TooltipProvider>
  );
}

