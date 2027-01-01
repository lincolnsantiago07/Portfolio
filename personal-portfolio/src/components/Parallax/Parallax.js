import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotionPref } from "../../hooks/useMotionPreference";

/**
 * Paralaxe vertical: o elemento sobe alguns pixels em relação ao scroll
 * enquanto atravessa a viewport (de +distance até -distance). Distâncias
 * curtas o suficiente para não competir com a leitura.
 * Desligado em prefers-reduced-motion; ?motion=full libera naquela aba.
 */
export const Parallax = ({
  as = "div",
  children,
  className,
  distance = 32,
  ...rest
}) => {
  const ref = useRef(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={reduced ? undefined : { y }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};
