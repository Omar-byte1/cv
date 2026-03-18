import * as React from "react";

import styles from "./ui.module.css";
import { cn } from "@/lib/cn";

type Variant = "default" | "cyan" | "violet" | "orange";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span className={cn(styles.badge, styles[`badge_${variant}`], className)} {...props} />
  );
}

