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
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      whileHover={{ rotate: 0, scale: 1.05 }}
      className="polaroid w-full text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300"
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
      <p className="mt-3 px-1 text-center text-[19px] sm:text-[21px] font-romantic whitespace-normal break-words">
        {photo.caption}
      </p>
    </motion.button>
  );
}

export default function PhotoGallery() {
  const [aberta, setAberta] = useState<Photo | null>(null);

  return (
    <Section id="fotos" title="Nossas memórias" subtitle="Cada fotinha é uma lembrança mais que especial, nossa e dos seus amigos.">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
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
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.8 }}
              className="polaroid max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={aberta.src} alt={aberta.caption} className="w-full max-h-[70svh] object-contain bg-pastel-lilac/30" />
              <p className="mt-4 px-2 text-center text-[24px] sm:text-[28px] font-romantic">{aberta.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
