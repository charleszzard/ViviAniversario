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
    <section id={id} className={`px-4 sm:px-6 py-12 sm:py-24 max-w-5xl mx-auto overflow-x-clip ${className}`}>
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8 sm:mb-12"
      >
        <h2 className="font-display text-3xl sm:text-5xl leading-tight text-pink-500 break-words">{title}</h2>
        {subtitle && <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-slate-500 max-w-xl mx-auto break-words">{subtitle}</p>}
      </motion.header>
      {children}
    </section>
  );
}
