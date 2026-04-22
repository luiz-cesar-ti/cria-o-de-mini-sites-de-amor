import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center p-6">
      <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-6">
        <Heart className="w-12 h-12 text-rose-300" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Página Não Encontrada</h1>
      <p className="text-slate-500 mb-8 max-w-md text-lg">
        Ops! Parece que esta homenagem não existe ou foi removida. Que tal criar uma nova agora mesmo?
      </p>
      <Link href="/">
        <Button className="h-14 px-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xl shadow-rose-200/50 text-lg transition-transform hover:scale-105">
          Criar Página do Amor
        </Button>
      </Link>
    </div>
  );
}
