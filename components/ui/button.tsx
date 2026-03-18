"use client";

import * as React from "react";

import styles from "./ui.module.css";
import { cn } from "@/lib/cn";

type Variant = "default" | "secondary" | "ghost";
type Size = "default" | "sm" | "lg";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(styles.button, styles[`btn_${variant}`], styles[`btn_${size}`], className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

