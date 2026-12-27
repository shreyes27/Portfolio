import { motion, useReducedMotion } from 'framer-motion';

export default function MagneticButton({ href, type = 'button', variant = 'primary', className = '', children, style, ...props }) {
  const reduceMotion = useReducedMotion();
  const Element = href ? motion.a : motion.button;
  const classes = `magnetic-button magnetic-button--${variant}${className ? ` ${className}` : ''}`;
  return (
    <Element className={classes} href={href} type={href ? undefined : type} style={style} whileTap={reduceMotion ? undefined : { scale: 0.97 }} {...props}>
      <span className="magnetic-button__content">{children}</span>
      <span className="magnetic-button__shine" aria-hidden="true" />
    </Element>
  );
}
