import { config } from '../data/config';

export default function Footer() {
  return (
    <footer className="px-4 py-8 pb-24 sm:py-10 text-center text-xs sm:text-sm text-slate-500 break-words">
      Feito com carinho para o {config.nome} 💖
    </footer>
  );
}
