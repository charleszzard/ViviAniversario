import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { messages, Message } from '../data/messages';
import Section from './Section';

const cores = ['bg-pastel-rose', 'bg-pastel-lilac', 'bg-pastel-butter', 'bg-pastel-baby'];

export default function MessageWall() {
  const [carta, setCarta] = useState<Message | null>(null);

  useEffect(() => {
    if (!carta) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCarta(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [carta]);

  return (
    <Section id="mensagens" title="Mensagens de pessoas especiais" subtitle="Cada uma delas tem um recadinho para você.">
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2">
        {messages.map((m, i) => (
          <motion.button
            key={m.id}
            type="button"
            onClick={() => setCarta(m)}
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className={`${cores[i % cores.length]} w-full min-w-0 rounded-3xl p-4 sm:p-6 text-left shadow-md flex gap-3 sm:gap-4 items-start overflow-hidden focus:outline-none focus-visible:ring-4 focus-visible:ring-white`}
          >
            <Avatar src={m.photo} nome={m.name} />
            <div className="min-w-0 flex-1">
              <p className="font-extrabold text-sm sm:text-base text-slate-700 break-words">{m.name}</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 line-clamp-3 break-words">{m.text}</p>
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
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.7, rotateX: 40, opacity: 0 }}
              animate={{ scale: 1, rotateX: 0, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 180, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative card-carta max-w-md w-full max-h-[85svh] overflow-y-auto overscroll-contain p-5 sm:p-8 text-center my-auto"
            >
              <button
                type="button"
                onClick={() => setCarta(null)}
                aria-label="Fechar mensagem"
                className="sticky top-0 ml-auto -mr-1 -mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-pastel-lilac/80 text-slate-700 shadow-sm hover:bg-pastel-lilac focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              >
                <X className="h-5 w-5" />
              </button>
              <Avatar src={carta.photo} nome={carta.name} grande />
              <h3 className="mt-3 sm:mt-4 font-display text-2xl sm:text-3xl text-pink-500 break-words">{carta.name}</h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-700 whitespace-pre-line break-words">{carta.text}</p>
              <button
                type="button"
                onClick={() => setCarta(null)}
                className="mt-6 rounded-full bg-pastel-lilac px-6 py-2.5 text-sm sm:text-base font-bold focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              >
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
  const tamanho = grande ? 'w-20 h-20 sm:w-24 sm:h-24 mx-auto' : 'w-12 h-12 sm:w-14 sm:h-14 shrink-0';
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
