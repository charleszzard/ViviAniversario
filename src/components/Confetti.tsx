import { useMemo } from 'react';
import { motion } from 'framer-motion';

const cores = ['#F9C6D9', '#D9C6F2', '#FFF3B0', '#BFE3F5', '#FF8FB1', '#FFD166'];

export default function Confetti({ trigger }: { trigger: number }) {
  const pecas = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        x: Math.random() * 200 - 100,
        rot: Math.random() * 720 - 360,
        delay: Math.random() * 0.3,
        cor: cores[i % cores.length],
        largura: 6 + Math.random() * 8,
      })),
    [trigger],
  );

  if (trigger === 0) return null;

  return (
    <div key={trigger} className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {pecas.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-1/3 left-1/2 rounded-sm"
          style={{ width: p.largura, height: p.largura * 0.5, backgroundColor: p.cor }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: `${p.x}vw`, y: ['0vh', '-30vh', '70vh'], rotate: p.rot, opacity: [1, 1, 0] }}
          transition={{ duration: 2.8, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}
