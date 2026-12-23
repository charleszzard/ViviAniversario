import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { messages, Message } from '../data/messages';
import Section from './Section';

const cores = ['bg-pastel-rose', 'bg-pastel-lilac', 'bg-pastel-butter', 'bg-pastel-baby'];

export default function MessageWall() {
  const [carta, setCarta] = useState<Message | null>(null);

  return (
    <Section id="mensagens" title="Mensagens de pessoas especiais" subtitle="Cada uma delas tem um recadinho para você.">
      <div className="grid gap-6 sm:grid-cols-2">
        {messages.map((m, i) => (
          <motion.button
            key={m.id}
            type="button"
            onClick={() => setCarta(m)}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className={`${cores[i % cores.length]} rounded-3xl p-6 text-left shadow-md flex gap-4 items-start focus:outline-none focus-visible:ring-4 focus-visible:ring-white`}
          >
            <Avatar src={m.photo} nome={m.name} />
            <div className="min-w-0">
              <p className="font-extrabold text-slate-700">{m.name}</p>
              <p className="mt-1 text-sm text-slate-600 line-clamp-3">{m.text}</p>
              <p className="mt-2 text-xs font-semibold text-pink-500">Abrir carta →</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {carta && (
          <motion.div
            key="carta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCarta(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.7, rotateX: 40, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="card-carta max-w-md w-full p-8 text-center"
            >
              <Avatar src={carta.photo} nome={carta.name} grande />
              <h3 className="mt-4 font-display text-3xl text-pink-500">{carta.name}</h3>
              <p className="mt-4 leading-relaxed text-slate-700">{carta.text}</p>
              <button onClick={() => setCarta(null)} className="mt-6 rounded-full bg-pastel-lilac px-6 py-2 font-bold">
                Fechar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function Avatar({ src, nome, grande = false }: { src: string; nome: string; grande?: boolean }) {
  const [erro, setErro] = useState(false);
  const tamanho = grande ? 'w-24 h-24 mx-auto' : 'w-14 h-14 shrink-0';
  return (
    <div className={`${tamanho} rounded-full overflow-hidden bg-white flex items-center justify-center ring-4 ring-white`}>
      {erro ? (
        <span className="text-2xl" aria-hidden>💌</span>
      ) : (
        <img src={src} alt={nome} onError={() => setErro(true)} className="w-full h-full object-cover" />
      )}
    </div>
  );
}
