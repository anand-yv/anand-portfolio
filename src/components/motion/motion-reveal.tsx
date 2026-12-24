"use client";

import * as React from "react";
import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type MotionRevealProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children: React.ReactNode;
  delayMs?: number;
};

export function MotionReveal({
  className,
  children,
  delayMs = 0,
  ...props
}: MotionRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: delayMs / 1000,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
