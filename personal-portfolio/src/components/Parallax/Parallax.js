import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Paralaxe vertical discreto: o elemento anda alguns pixels em relação
 * ao scroll enquanto atravessa a viewport. Sem animação com reduced motion.
 */
export const Parallax = ({
  as = "div",
  children,
  className,
  distance = 18,
  ...rest
}) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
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
