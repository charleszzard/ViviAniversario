import { motion } from 'framer-motion';
import { declaracao } from '../data/declaracao';
import Section from './Section';

export default function LoveLetter() {
  const paragrafos = declaracao.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <Section id="declaracao" title="De Charlin para Vivi">
      <div className="relative card-carta px-5 py-8 sm:px-14 sm:py-16 text-center overflow-hidden bg-gradient-to-br from-white to-pastel-rose/40">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute text-pink-300 pointer-events-none"
            style={{ left: `${15 + i * 30}%`, top: '10%' }}
            animate={{ y: [0, -14, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            ♥
          </motion.span>
        ))}

        <div className="relative space-y-5 sm:space-y-6 font-body text-base sm:text-xl leading-relaxed text-slate-700 break-words">
          {paragrafos.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, filter: 'blur(6px)', y: 10 }}
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.2, delay: i * 0.6 }}
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </Section>
  );
}
