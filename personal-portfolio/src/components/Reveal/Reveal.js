import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Aparição suave ao entrar na viewport (uma vez só).
 * Curta e discreta: opacidade + deslocamento vertical pequeno.
 * Respeita prefers-reduced-motion (renderiza direto, sem animação).
 */
export const Reveal = ({
  as = "div",
  children,
  className,
  delay = 0,
  y = 16,
  amount = 0.2,
  ...rest
}) => {
  const reduced = useReducedMotion();
  const Tag = as;

  if (reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};
