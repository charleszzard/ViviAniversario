import { motion } from 'framer-motion';
import { config } from '../data/config';

const emojis = ['🎈', '⭐', '💖', '🌸', '🎉', '✨'];
const particles = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  delay: (i * 0.45) % 5,
  size: 22 + ((i * 7) % 20),
  emoji: emojis[i % emojis.length],
}));

export default function Hero({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-pastel-baby via-pastel-lilac to-pastel-rose">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute bottom-[-60px] select-none pointer-events-none"
          style={{ left: `${p.left}%`, fontSize: p.size }}
          animate={{ y: [0, -1000], rotate: [0, p.id % 2 ? 25 : -25] }}
          transition={{ duration: 10 + p.delay, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          aria-hidden
        >
          {p.emoji}
        </motion.span>
      ))}

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative text-white/90 font-semibold tracking-widest uppercase text-xs sm:text-sm max-w-md"
      >
        Um presente pra você, minha godinha! 💖
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative font-display text-4xl sm:text-6xl md:text-8xl leading-tight text-white drop-shadow-[0_4px_12px_rgba(120,60,140,0.35)] mt-4 max-w-full break-words"
      >
        {config.nome}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1 }}
        className="relative mt-6 max-w-md text-base sm:text-xl text-white font-semibold"
      >
        Hoje é o seu dia! E preparei algo muito especial para você.
      </motion.p>

      <motion.button
        onClick={onOpen}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="relative mt-8 sm:mt-10 rounded-full bg-white px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-extrabold text-pink-500 shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
      >
        Abrir surpresa 🎁
      </motion.button>
    </section>
  );
}
