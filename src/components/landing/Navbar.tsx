"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 border-b border-rose-100 bg-white/70 backdrop-blur-lg">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Heart className="w-7 h-7 text-rose-500 fill-rose-500 group-hover:scale-110 transition-transform" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600">
            Páginas do Amor
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#como-funciona" className="hover:text-rose-500 transition-colors">Como Funciona</Link>
          <Link href="#depoimentos" className="hover:text-rose-500 transition-colors">Depoimentos</Link>
          <Link href="#planos" className="hover:text-rose-500 transition-colors">Planos</Link>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/login">
            <Button variant="ghost" className="text-rose-600 hover:text-rose-700 hover:bg-rose-50">Entrar</Button>
          </Link>
          <Link href="/cadastro">
            <Button variant="outline" className="border-rose-200 text-rose-600 hover:bg-rose-50 hidden sm:inline-flex">
              Cadastre-se
            </Button>
          </Link>
          <Link href="/criar">
            <Button className="bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-200 rounded-full px-6 transition-all hover:scale-105">
              Criar site
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
