import { useState } from 'react';
import { motion } from 'framer-motion';
import { shrekCards, shrekQuotes } from '../data/shrek';
import Section from './Section';

function CardShrek({ titulo, gif, emoji }: { titulo: string; gif: string; emoji: string }) {
  const [erro, setErro] = useState(false);
  const [giro, setGiro] = useState(0);
  return (
    <motion.button
      type="button"
      onClick={() => setGiro((g) => g + 360)}
      animate={{ rotate: giro }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className="bg-white rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 shadow-md flex flex-col items-center justify-start gap-2 sm:gap-3 h-full w-full min-w-0 overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-lilac"
    >
      <div className="w-full aspect-square rounded-xl sm:rounded-2xl bg-pastel-baby/50 overflow-hidden flex items-center justify-center">
        {erro ? (
          <span className="text-5xl sm:text-6xl" aria-hidden>{emoji}</span>
        ) : (
          <img src={gif} alt={titulo} loading="lazy" onError={() => setErro(true)} className="w-full h-full object-cover" />
        )}
      </div>
      <p className="font-romantic text-[18px] sm:text-[22px] w-full px-0.5 sm:px-1 text-center break-words [overflow-wrap:anywhere]">{titulo}</p>
    </motion.button>
  );
}

export default function ShrekCorner() {
  const [indice, setIndice] = useState(0);
  const [pulo, setPulo] = useState(0);

  function proximaFrase() {
    setIndice((i) => (i + 1) % shrekQuotes.length);
    setPulo((p) => p + 1);
  }

  return (
    <Section id="shrek" title="Cantinho do Shrek" subtitle="Momentos do Shrek que me lembram você">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
        {shrekCards.map((c) => (
          <CardShrek key={c.id} titulo={c.titulo} gif={c.gif} emoji={c.emoji} />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <motion.div
          key={pulo}
          initial={{ opacity: 0, y: 12, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14 }}
          className="card-carta w-full max-w-md p-4 sm:p-6 text-center font-romantic text-[21px] sm:text-[26px] break-words"
        >
          “{shrekQuotes[indice]}”
        </motion.div>
        <motion.button
          onClick={proximaFrase}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full bg-pastel-butter px-6 py-3 font-extrabold text-slate-700 shadow"
        >
          Mais uma frase 🧅
        </motion.button>
      </div>
    </Section>
  );
}
