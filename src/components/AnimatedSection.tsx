"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { getRevealMargin } from "@/lib/viewport";

/**
 * Reusable wrapper that animates children into view
 * when they enter the viewport (fade + slide up).
 * Uses a smaller trigger margin on mobile so elements animate earlier.
 */
interface Props {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" },
  }),
};

function subscribeToViewport(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getViewportWidth() {
  return window.innerWidth;
}

function getServerViewportWidth() {
  return 768;
}

export default function AnimatedSection({ children, className, delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const viewportWidth = useSyncExternalStore(
    subscribeToViewport,
    getViewportWidth,
    getServerViewportWidth,
  );
  const margin = getRevealMargin(viewportWidth);

  const isInView = useInView(ref, { once: true, margin });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}
