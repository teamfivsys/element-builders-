import type { ReactNode } from 'react';
import { motion } from 'motion/react';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SECTION_VIEWPORT = {
  once: true,
  amount: 'some',
} as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function SectionReveal({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.65,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function BlockReveal({
  children,
  className,
  delay = 0,
  y = 22,
  duration = 0.55,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageSettleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

/** Gently settles a photo from a slight scale inside its overflow-hidden frame. */
export function ImageSettle({ children, className, delay = 0, duration = 0.8 }: ImageSettleProps) {
  return (
    <motion.div
      initial={{ scale: 1.06 }}
      whileInView={{ scale: 1 }}
      viewport={SECTION_VIEWPORT}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
