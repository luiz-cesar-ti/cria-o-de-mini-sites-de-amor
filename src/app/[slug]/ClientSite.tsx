"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface SiteData {
  title: string;
  theme: string;
  start_date?: string;
  skip_counter?: boolean;
  message?: string;
  music_data?: any;
  background_url?: string | null;
  photo_urls?: string[] | null;
}

export default function ClientSite({ site }: { site: SiteData }) {
  const { title, theme, start_date, skip_counter, message, music_data, background_url, photo_urls } = site;
  const isRomance = theme === "romance" || theme === "casal";
  const isMae = theme === "mae";
  const isAmizade = theme === "amizade";

  // Formata a data se existir
  const hasValidDate = start_date && start_date.trim() !== "";
  const formattedDate = hasValidDate
    ? new Date(start_date + "T00:00:00").toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
    : "";

  // Calculadora de tempo juntos
  const [timeState, setTimeState] = useState({ years: 0, months: 0, days: 0, totalDays: 0 });
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(`${now.getHours().toString().padStart(2, '0')} : ${now.getMinutes().toString().padStart(2, '0')} : ${now.getSeconds().toString().padStart(2, '0')}`);
      
      if (hasValidDate) {
        const start = new Date(start_date + "T00:00:00");
        if (!isNaN(start.getTime())) {
          const diffTime = Math.abs(now.getTime() - start.getTime());
          const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

          let years = 0, months = 0;
          let current = new Date(start);
          
          while (new Date(current.getFullYear() + 1, current.getMonth(), current.getDate()) <= now) {
            years++;
            current.setFullYear(current.getFullYear() + 1);
          }
          while (new Date(current.getFullYear(), current.getMonth() + 1, current.getDate()) <= now) {
            months++;
            current.setMonth(current.getMonth() + 1);
          }
          const days = Math.floor((now.getTime() - current.getTime()) / (1000 * 60 * 60 * 24));
          
          setTimeState({ years, months, days, totalDays });
        }
      }
    };
    
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [start_date]);

  const bgClass = background_url 
    ? "bg-black text-white" // Se tiver foto de fundo, garante texto branco e fundo preto
    : isRomance 
    ? "bg-gradient-to-b from-rose-950 via-rose-900 to-black text-white" 
    : isMae 
    ? "bg-gradient-to-b from-rose-50 via-white to-pink-50 text-slate-900" 
    : "bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-100 text-slate-900";

  // Estado para o carrossel
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  useEffect(() => {
    if (!photo_urls || photo_urls.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % photo_urls.length);
    }, 3500); // Troca foto a cada 3.5 segundos
    return () => clearInterval(interval);
  }, [photo_urls]);

  return (
    <div className={`min-h-screen w-full flex flex-col items-center overflow-x-hidden ${bgClass}`}>
      
      {/* Imagem de Fundo Personalizada */}
      {background_url && (
        <>
          <div 
            className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
            style={{ backgroundImage: `url(${background_url})` }}
          />
          <div className="fixed inset-0 z-0 bg-black/60 backdrop-blur-[2px]" /> {/* Overlay escuro para leitura */}
        </>
      )}

      {/* Decorações de Fundo (Apenas se não houver foto de fundo) */}
      {!background_url && isRomance && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-pink-500/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-20 right-10 w-64 h-64 bg-rose-500/10 blur-[100px] rounded-full" />
        </div>
      )}
      {isMae && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-200/40 blur-[100px] rounded-full" />
          <div className="absolute bottom-10 left-0 w-64 h-64 bg-pink-200/40 blur-[100px] rounded-full" />
        </div>
      )}
      {isAmizade && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200/40 blur-[100px] rounded-full" />
          <div className="absolute bottom-10 left-0 w-64 h-64 bg-purple-200/40 blur-[100px] rounded-full" />
        </div>
      )}

      {/* Seção Principal (Hero) */}
      <main className="w-full max-w-md mx-auto px-6 py-20 min-h-screen flex flex-col items-center justify-center relative z-10 space-y-12">
        
        {/* Ícone Animado */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {isRomance ? (
            <span className="text-7xl drop-shadow-lg filter drop-shadow-rose-500">🤍</span>
          ) : isMae ? (
            <span className="text-7xl drop-shadow-md">🌸</span>
          ) : (
            <span className="text-7xl drop-shadow-md">✨</span>
          )}
        </motion.div>

        {/* Título */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`text-3xl md:text-4xl font-extrabold text-center px-4 leading-tight ${isRomance ? 'font-serif tracking-wide' : 'font-sans'}`}
        >
          {title}
        </motion.h1>

        {/* Contador */}
        {hasValidDate && !skip_counter && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center w-full mt-10"
          >
            <div className={`flex items-center gap-2 text-sm mb-6 tracking-wide ${isRomance ? 'text-white/80' : 'text-slate-600'}`}>
              <Heart className="w-4 h-4" />
              Juntos desde {formattedDate}
            </div>

            <div className="flex gap-4 mb-6">
              <div className={`w-20 h-24 rounded-2xl flex flex-col items-center justify-center border shadow-xl backdrop-blur-md ${isRomance ? 'bg-white/10 border-white/20' : 'bg-white/60 border-rose-200 shadow-rose-100'}`}>
                <span className="text-3xl font-bold">{timeState.years}</span>
                <span className="text-xs uppercase tracking-widest mt-1 opacity-80">{timeState.years === 1 ? 'Ano' : 'Anos'}</span>
              </div>
              <div className={`w-20 h-24 rounded-2xl flex flex-col items-center justify-center border shadow-xl backdrop-blur-md ${isRomance ? 'bg-white/10 border-white/20' : 'bg-white/60 border-rose-200 shadow-rose-100'}`}>
                <span className="text-3xl font-bold">{timeState.months}</span>
                <span className="text-xs uppercase tracking-widest mt-1 opacity-80">{timeState.months === 1 ? 'Mês' : 'Meses'}</span>
              </div>
              <div className={`w-20 h-24 rounded-2xl flex flex-col items-center justify-center border shadow-xl backdrop-blur-md ${isRomance ? 'bg-white/10 border-white/20' : 'bg-white/60 border-rose-200 shadow-rose-100'}`}>
                <span className="text-3xl font-bold">{timeState.days}</span>
                <span className="text-xs uppercase tracking-widest mt-1 opacity-80">Dias</span>
              </div>
            </div>

            <div className={`px-6 py-2.5 rounded-full border text-sm font-mono tracking-widest shadow-inner mb-6 ${isRomance ? 'bg-black/30 border-white/10 text-white/90' : 'bg-white/70 border-rose-200 text-rose-900'}`}>
              {timeStr}
            </div>

            <div className={`flex items-center gap-2 text-sm tracking-wider ${isRomance ? 'text-white/60' : 'text-slate-500'}`}>
              ✨ São <span className={`font-bold ${isRomance ? 'text-white/90' : 'text-slate-700'}`}>{timeState.totalDays}</span> dias de amor ✨
            </div>
          </motion.div>
        )}

        {/* Mensagem e Música e Carrossel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full mt-12 space-y-12 pb-20"
        >
          {/* Carrossel de Fotos */}
          {photo_urls && photo_urls.length > 0 && (
            <div className="w-full relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-video bg-black/20 border border-white/10 group">
              {photo_urls.map((url, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentPhotoIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                  <img 
                    src={url} 
                    alt={`Foto ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              
              {/* Indicadores do Carrossel */}
              {photo_urls.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
                  {photo_urls.map((_, index) => (
                    <div 
                      key={index} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${index === currentPhotoIndex ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {message && (
            <div className={`p-8 rounded-3xl shadow-xl backdrop-blur-md text-center border leading-relaxed text-lg ${background_url || isRomance ? 'bg-black/30 border-white/20 text-white/90' : 'bg-white/80 border-rose-100 text-slate-700 shadow-rose-100'}`}>
              {message}
            </div>
          )}

          {music_data?.id && (
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <iframe 
                src={`https://open.spotify.com/embed/track/${music_data.id}?utm_source=generator&theme=0`} 
                width="100%" 
                height="152" 
                frameBorder="0" 
                allowFullScreen 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy" 
              ></iframe>
            </div>
          )}
        </motion.div>

        {/* Branding Footer */}
        <div className="absolute bottom-6 w-full text-center opacity-50 text-xs font-medium tracking-wide z-10">
          Feito com ♥ em Páginas do Amor
        </div>
      </main>
    </div>
  );
}
