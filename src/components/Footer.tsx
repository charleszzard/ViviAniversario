import { config } from '../data/config';

export default function Footer() {
  return (
    <footer className="py-10 text-center text-sm text-slate-500">
      Feito com carinho para o {config.nome} 💖
    </footer>
  );
}
