import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ className = '', children, ...props }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`reveal${className ? ` ${className}` : ''}`}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reduceMotion ? 0.18 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
