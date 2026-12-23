import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Hero from './components/Hero';
import PhotoGallery from './components/PhotoGallery';
import MessageWall from './components/MessageWall';
import ShrekCorner from './components/ShrekCorner';
import LoveLetter from './components/LoveLetter';
import BirthdayCake from './components/BirthdayCake';
import Footer from './components/Footer';
import BackgroundMusic, { BackgroundMusicHandle } from './components/BackgroundMusic';

export default function App() {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef<BackgroundMusicHandle>(null);

  function abrirSurpresa() {
    musicRef.current?.play();
    setOpened(true);
    setTimeout(() => {
      document.getElementById('conteudo')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  }

  return (
    <main className="min-h-[100svh] overflow-x-hidden">
      <BackgroundMusic ref={musicRef} visible={opened} />
      <AnimatePresence>
        {!opened && (
          <motion.div key="hero" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.8 }}>
            <Hero onOpen={abrirSurpresa} />
          </motion.div>
        )}
      </AnimatePresence>

      {opened && (
        <motion.div
          id="conteudo"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <PhotoGallery />
          <MessageWall />
          <ShrekCorner />
          <LoveLetter />
          <BirthdayCake />
          <Footer />
        </motion.div>
      )}
    </main>
  );
}
