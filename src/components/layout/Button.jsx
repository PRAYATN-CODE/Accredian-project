import React from 'react';
import { motion } from 'framer-motion';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary/40';

  const variants = {
    primary: 'bg-brand-primary hover:bg-brand-secondary text-white shadow-lg shadow-brand-primary/25 hover:shadow-xl hover:shadow-brand-primary/40 hover:-translate-y-0.5',
    secondary: 'bg-brand-tint hover:bg-white text-brand-primary border border-brand-primary/20 hover:border-brand-primary shadow-sm hover:shadow-md hover:-translate-y-0.5',
    accent: 'bg-brand-accent hover:bg-brand-dark text-white shadow-md hover:shadow-lg hover:-translate-y-0.5',
    glass: 'glass-card hover:bg-white text-brand-dark border border-slate-200 hover:border-brand-primary/40 shadow-sm hover:shadow-md hover:-translate-y-0.5',
    outline: 'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white shadow-sm hover:-translate-y-0.5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />}
    </motion.button>
  );
}
