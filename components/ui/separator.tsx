import * as React from "react";

import styles from "./ui.module.css";
import { cn } from "@/lib/cn";

export function Separator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn(styles.separator, className)} role="separator" {...props} />;
}

