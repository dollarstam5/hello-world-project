import type { HTMLAttributes, ReactNode } from "react";
import { motion } from "framer-motion";
import { Surface } from "@/shared/components/Surface";
import { transition } from "@/shared/animations";
import { useReducedMotion } from "@/shared/animations/useReducedMotion";
import { cn } from "@/shared/utils";

interface SmartCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional eyebrow above the title. */
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Leading slot — icon, avatar, indicator. */
  leading?: ReactNode;
  /** Trailing slot — action button, chevron, badge. */
  trailing?: ReactNode;
  /** Footer slot — chips, actions, meta line. */
  footer?: ReactNode;
  /** Makes the whole card press-feedback ready. */
  interactive?: boolean;
  /** Visual tone of the card. */
  tone?: "plain" | "elevated" | "glass" | "sunken" | "assistant";
  /** Optional ambient glow halo. */
  glow?: "none" | "soft" | "ambient";
}

const toneMap = {
  plain: "plain",
  elevated: "elevated",
  glass: "glass",
  sunken: "sunken",
  assistant: "assistant",
} as const;

/**
 * SmartCard — generic, composable card primitive.
 * Phase 4/5: uses cinematic motion + interactive utility + reduced-motion fallback.
 */
export function SmartCard({
  eyebrow,
  title,
  description,
  leading,
  trailing,
  footer,
  interactive = false,
  tone = "elevated",
  glow = "none",
  className,
  children,
  ...rest
}: SmartCardProps) {
  const reduced = useReducedMotion();
  const Wrapper = interactive && !reduced ? motion.div : "div";
  const motionProps =
    interactive && !reduced
      ? {
          whileHover: { y: -2 },
          whileTap: { scale: 0.985 },
          transition: transition.spring,
        }
      : {};

  return (
    <Wrapper {...(motionProps as object)} className="contents">
      <Surface
        variant={toneMap[tone]}
        padding="md"
        bordered={tone !== "elevated"}
        glow={glow}
        className={cn(
          "flex min-w-0 max-w-full flex-col gap-3",
          interactive && "cursor-pointer tap focus-ring select-none",
          className,
        )}
        {...rest}
      >
        {(eyebrow || title || description || leading || trailing) && (
          <header className="flex min-w-0 items-start gap-3">
            {leading && <div className="shrink-0">{leading}</div>}
            <div className="min-w-0 flex-1 space-y-1">
              {eyebrow && <div className="eyebrow">{eyebrow}</div>}
              {title && (
                <h3 className="text-base font-medium tracking-tight text-balance">{title}</h3>
              )}
              {description && (
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              )}
            </div>
            {trailing && <div className="shrink-0">{trailing}</div>}
          </header>
        )}
        {children}
        {footer && <footer className="min-w-0 pt-1">{footer}</footer>}
      </Surface>
    </Wrapper>
  );
}
