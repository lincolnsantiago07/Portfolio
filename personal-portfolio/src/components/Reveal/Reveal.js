import { motion } from "framer-motion";
import { useReducedMotionPref } from "../../hooks/useMotionPreference";

const EASE = [0.16, 1, 0.3, 1];

/**
 * Aparição ao entrar na viewport (uma vez só): fade + subida curta.
 * O movimento começa um pouco depois que o elemento encosta na borda
 * (margin -6%), para o olho registrar a entrada. Use `delay` em série
 * para dar ritmo a listas e colunas.
 * Desligado em prefers-reduced-motion; ?motion=full libera naquela aba.
 */
export const Reveal = ({
  as = "div",
  children,
  className,
  delay = 0,
  y = 24,
  amount = 0.18,
  ...rest
}) => {
  const reduced = useReducedMotionPref();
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
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};
