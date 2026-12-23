import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Section from './Section';
import Confetti from './Confetti';

const velas = [0, 1, 2, 3, 4];

export default function BirthdayCake() {
  const [apagadas, setApagadas] = useState(false);
  const [confete, setConfete] = useState(0);

  function apagar() {
    if (apagadas) return;
    setApagadas(true);
    setConfete((c) => c + 1);
  }

  return (
    <Section id="bolo" title="Hora de fazer um pedido" subtitle="Apaga as velinhas e faz um pedido mozãoooooo!!">
      <div className="flex flex-col items-center">
        <motion.button
          type="button"
          onClick={apagar}
          whileHover={{ scale: apagadas ? 1 : 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label={apagadas ? 'Velinhas apagadas' : 'Apagar as velinhas'}
          className="relative focus:outline-none"
        >
          <svg viewBox="0 0 300 260" className="w-56 sm:w-80 max-w-full h-auto" role="img">
            <rect x="40" y="170" width="220" height="60" rx="18" fill="#F9C6D9" />
            <rect x="40" y="170" width="220" height="14" rx="7" fill="#fff" opacity="0.7" />
            <rect x="60" y="110" width="180" height="60" rx="16" fill="#D9C6F2" />
            <rect x="60" y="110" width="180" height="12" rx="6" fill="#fff" opacity="0.7" />
            <path d="M60 140 q15 14 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#fff" strokeWidth="6" fill="none" opacity="0.8" />
            {velas.map((i) => {
              const x = 85 + i * 35;
              return (
                <g key={i}>
                  <rect x={x - 4} y={70} width="8" height="40" rx="3" fill={['#FFB3C7', '#BFE3F5', '#FFF3B0', '#D9C6F2', '#FFB3C7'][i]} />
                  <AnimatePresence>
                    {!apagadas && (
                      <motion.ellipse
                        key="chama"
                        cx={x}
                        cy={62}
                        rx="5"
                        ry="9"
                        fill="#FFD166"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: [1, 1.15, 0.95, 1] }}
                        exit={{ opacity: 0, scale: 0, y: -10 }}
                        transition={{ scale: { repeat: Infinity, duration: 0.8 + i * 0.1 } }}
                      />
                    )}
                  </AnimatePresence>
                </g>
              );
            })}
          </svg>
        </motion.button>

        <AnimatePresence>
          {apagadas && (
            <motion.p
              key="final"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 sm:mt-10 max-w-xl px-2 text-center font-display text-2xl sm:text-4xl text-pink-500 leading-snug break-words"
            >
              Feliz aniversário! Que sua vida seja repleta de momentos tão lindos quanto você! Amo muito voce meu nenê! 💖
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <Confetti trigger={confete} />
    </Section>
  );
}
