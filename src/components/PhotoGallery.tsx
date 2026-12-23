import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { photos, Photo } from '../data/photos';
import Section from './Section';

function FotoPolaroid({ photo, onOpen }: { photo: Photo; onOpen: () => void }) {
  const [erro, setErro] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 40, rotate: photo.rotation - 6 }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotation }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      whileHover={{ rotate: 0, scale: 1.05 }}
      className="polaroid w-full min-w-0 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
    >
      <div className="aspect-square bg-pastel-lilac/40 overflow-hidden flex items-center justify-center">
        {erro ? (
          <span className="text-4xl" aria-hidden>📷</span>
        ) : (
          <img
            src={photo.src}
            alt={photo.caption}
            loading="lazy"
            onError={() => setErro(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <p className="mt-2 sm:mt-3 px-0.5 sm:px-1 text-center text-[16px] sm:text-[20px] md:text-[21px] font-romantic whitespace-normal break-words">
        {photo.caption}
      </p>
    </motion.button>
  );
}

export default function PhotoGallery() {
  const [aberta, setAberta] = useState<Photo | null>(null);

  return (
    <Section id="fotos" title="Nossas memórias" subtitle="Cada fotinha é uma lembrança mais que especial, nossa e dos seus amigos.">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-10 px-1 sm:px-0">
        {photos.map((p) => (
          <FotoPolaroid key={p.id} photo={p} onOpen={() => setAberta(p)} />
        ))}
      </div>

      <AnimatePresence>
        {aberta && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAberta(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8 }}
              className="polaroid max-w-lg w-full max-h-[90svh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={aberta.src} alt={aberta.caption} className="w-full max-h-[65svh] sm:max-h-[70svh] object-contain bg-pastel-lilac/30" />
              <p className="mt-3 sm:mt-4 px-2 text-center text-[20px] sm:text-[26px] font-romantic break-words">{aberta.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
