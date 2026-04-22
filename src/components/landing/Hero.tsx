"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HeartPulse, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-40 right-10 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50" 
        />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          {/* Espaço da Esquerda - Textos e Botões */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-sm font-medium mb-8 shadow-sm">
              <HeartPulse className="w-4 h-4" />
              <span>Surpreenda quem você ama</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Uma página feita com <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-500 italic">todo seu amor</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              Suas fotos, sua música e sua declaração em uma página exclusiva com contador ao vivo — surpreenda ao lado de quem você ama, hoje!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link href="/criar" className="w-full sm:w-auto">
                <Button size="lg" className="w-full h-14 px-8 text-lg rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xl shadow-rose-200 transition-all hover:scale-105">
                  Criar Página Agora <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/demo" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full h-14 px-8 text-lg rounded-full border-rose-200 text-rose-600 hover:bg-rose-50 shadow-sm transition-all hover:scale-105">
                  Ver Exemplo
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-3 mt-8">
              <div className="text-rose-500 text-xl tracking-[0.1em]">★★★★★</div>
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-slate-800">+12.400 casais</span> já criaram
              </p>
            </div>
          </motion.div>

          {/* Espaço da Direita - Mockup do Celular com Vídeo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex justify-center items-center relative lg:ml-10"
          >
            {/* Efeito Glow Pulsante */}
            <div className="absolute w-[300px] h-[600px] bg-rose-400/20 rounded-full blur-3xl animate-pulse" />
            
            <div className="relative w-[290px] h-[600px] bg-zinc-900 rounded-[50px] shadow-2xl ring-1 ring-white/10 flex flex-col z-10 transition-transform duration-700 hover:scale-105">
              {/* Outer metal edge */}
              <div className="absolute inset-0 rounded-[50px] border-4 border-zinc-700/50 shadow-inner overflow-hidden pointer-events-none" />
              
              {/* Inner bezel */}
              <div className="absolute inset-[4px] rounded-[46px] bg-black overflow-hidden flex flex-col">
                
                {/* Dynamic Island & Status Bar */}
                <div className="absolute top-0 inset-x-0 h-10 flex justify-between items-center px-5 z-30 pt-1 pointer-events-none">
                  <span className="text-white text-[10px] font-medium tracking-wider">19:44</span>
                  
                  {/* Dynamic Island */}
                  <div className="w-24 h-[22px] bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-2flex justify-end items-center pr-2 shadow-sm">
                    {/* Camera lens */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#111] border border-white/5" />
                  </div>
                  
                  {/* Spacer vazio para lado direito (sem bateria) */}
                  <div className="w-8"></div>
                </div>

                {/* Video Area (O que preenche a tela do celular) */}
                <div className="w-full h-full relative">
                  {/* Este é o vídeo placeholder imitando um MP4 responsivo */}
                  <video 
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                    src="https://cdn.pixabay.com/video/2019/12/12/30174-379658744_large.mp4"
                  />
                  {/* Degradê no topo para não sumir a barra de status */}
                  <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
                  
                   
                </div>

                {/* Safari Bottom Bar Overlay */}
                <div className="absolute bottom-0 inset-x-0 h-[80px] bg-[#1c1c1e]/85 backdrop-blur-xl border-t border-white/10 flex flex-col items-center justify-start pt-2 z-20 pointer-events-none">
                  <div className="w-4/5 h-10 bg-[#2c2c2e]/90 rounded-xl flex items-center justify-center gap-2 shadow-inner">
                    <span className="text-white/40 text-[10px]">🔒</span>
                    <span className="text-white/80 text-[11px] tracking-wide">paginasdoamor.com.br</span>
                  </div>
                  {/* Home Indicator */}
                  <div className="absolute bottom-2 w-[35%] h-1 bg-white/80 rounded-full" />
                </div>
              </div>
              
              {/* Hardware Buttons externos do iPhone */}
              <div className="absolute top-28 -left-[6px] w-[6px] h-12 bg-zinc-800 rounded-l-md border-l border-white/10" />
              <div className="absolute top-44 -left-[6px] w-[6px] h-12 bg-zinc-800 rounded-l-md border-l border-white/10" />
              <div className="absolute top-36 -right-[6px] w-[6px] h-16 bg-zinc-800 rounded-r-md border-r border-white/10" />
            </div>

            {/* Badges de vidro estilo a referência (corações, estrelas voando em volta do cel) */}
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-16 -left-4 lg:-left-12 w-14 h-14 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-2xl border border-white/30 z-20"
            >
              <div className="text-2xl drop-shadow-lg">💖</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-40 -right-4 lg:-right-12 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-[24px] flex items-center justify-center shadow-2xl border border-white/30 z-20"
            >
              <div className="text-2xl drop-shadow-lg">🎵</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-16 -left-2 lg:-left-8 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-2xl border border-white/30 z-20"
            >
              <div className="text-xl drop-shadow-lg">✨</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
