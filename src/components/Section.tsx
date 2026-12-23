import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`px-5 py-16 sm:py-24 max-w-5xl mx-auto ${className}`}>
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-4xl sm:text-5xl text-pink-500">{title}</h2>
        {subtitle && <p className="mt-3 text-slate-500">{subtitle}</p>}
      </motion.header>
      {children}
    </section>
  );
}
