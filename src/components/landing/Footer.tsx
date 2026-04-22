import Link from "next/link";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-900">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-slate-400">
        <div className="flex items-center gap-2 mb-6 md:mb-0">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
          <span className="font-semibold text-white">Páginas do Amor</span>
        </div>
        <div className="flex gap-8 text-sm mb-6 md:mb-0">
          <Link href="#como-funciona" className="hover:text-white transition-colors">Como funciona</Link>
          <Link href="/termos" className="hover:text-white transition-colors">Termos de Uso</Link>
          <Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
        </div>
        <p className="text-sm">© 2026 Páginas do Amor. Feito com paixão.</p>
      </div>
    </footer>
  );
}
