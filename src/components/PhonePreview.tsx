import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface PhonePreviewProps {
  title: string;
  theme: string;
  step: number;
  startDate?: string;
  skipCounter?: boolean;
}

export function PhonePreview({ title, theme, step, startDate, skipCounter }: PhonePreviewProps) {
  const isRomance = theme === "romance";
  const isMae = theme === "mae";
  const isAmizade = theme === "amizade";

  // Formata a data se existir
  const formattedDate = startDate 
    ? new Date(startDate + "T00:00:00").toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
    : "";

  // Calculadora de tempo juntos
  let years = 0, months = 0, days = 0, totalDays = 0;
  if (startDate) {
    const start = new Date(startDate + "T00:00:00");
    const now = new Date();
    
    const diffTime = Math.abs(now.getTime() - start.getTime());
    totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    let current = new Date(start);
    while (new Date(current.getFullYear() + 1, current.getMonth(), current.getDate()) <= now) {
      years++;
      current.setFullYear(current.getFullYear() + 1);
    }
    while (new Date(current.getFullYear(), current.getMonth() + 1, current.getDate()) <= now) {
      months++;
      current.setMonth(current.getMonth() + 1);
    }
    days = Math.floor((now.getTime() - current.getTime()) / (1000 * 60 * 60 * 24));
  }

  // Relógio em tempo real
  const [time, setTime] = useState("");
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(`${now.getHours().toString().padStart(2, '0')} : ${now.getMinutes().toString().padStart(2, '0')} : ${now.getSeconds().toString().padStart(2, '0')}`);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-[280px] h-[580px] bg-zinc-900 rounded-[50px] shadow-2xl ring-1 ring-white/10 flex flex-col z-10 transition-transform duration-500 hover:scale-105">
      {/* Outer metal edge */}
      <div className="absolute inset-0 rounded-[50px] border-4 border-zinc-700/50 shadow-inner overflow-hidden pointer-events-none" />
      
      {/* Inner bezel */}
      <div className="absolute inset-[4px] rounded-[46px] bg-black overflow-hidden flex flex-col">
        
        {/* Dynamic Island & Status Bar */}
        <div className="absolute top-0 inset-x-0 h-10 flex justify-between items-center px-5 z-30 pt-1 pointer-events-none">
          <span className="text-white text-[10px] font-medium tracking-wider">19:44</span>
          
          <div className="w-24 h-[22px] bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-2 flex justify-end items-center pr-2 shadow-sm">
            <div className="absolute right-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#111] border border-white/5" />
          </div>
          
          <div className="w-8"></div>
        </div>

        {/* Content Area */}
        <div className={`w-full h-full relative p-6 pt-24 flex flex-col items-center overflow-hidden ${
          isRomance ? 'bg-gradient-to-b from-rose-950 via-rose-900 to-black' : 
          isMae ? 'bg-gradient-to-b from-rose-50 via-white to-pink-50' : 
          'bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-100'
        }`}>
          {/* Background Illustrations */}
          {isRomance && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-10 left-10 w-40 h-40 bg-pink-500/20 blur-3xl rounded-full" />
              <div className="absolute bottom-20 right-10 w-40 h-40 bg-rose-500/20 blur-3xl rounded-full" />
              <div className="absolute top-1/4 left-4 text-white/10 text-2xl rotate-12">♥</div>
              <div className="absolute top-1/2 right-6 text-white/10 text-xl -rotate-12">♥</div>
              <div className="absolute bottom-1/3 left-8 text-white/10 text-3xl rotate-45">♥</div>
            </div>
          )}
          {isMae && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-48 h-48 bg-rose-200/40 blur-3xl rounded-full" />
              <div className="absolute bottom-10 left-0 w-40 h-40 bg-pink-200/40 blur-3xl rounded-full" />
              <div className="absolute top-1/4 left-6 text-rose-300/30 text-2xl rotate-12">🌸</div>
              <div className="absolute bottom-1/3 right-8 text-rose-300/30 text-xl -rotate-12">🌸</div>
            </div>
          )}
          {isAmizade && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-200/40 blur-3xl rounded-full" />
              <div className="absolute bottom-10 left-0 w-40 h-40 bg-purple-200/40 blur-3xl rounded-full" />
              <div className="absolute top-1/3 left-6 text-indigo-300/30 text-2xl rotate-12">✨</div>
              <div className="absolute bottom-1/4 right-8 text-purple-300/30 text-xl -rotate-12">✨</div>
            </div>
          )}

          {/* Icon sempre visível */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-4 z-10 mt-4"
          >
            {isRomance ? (
              <span className="text-5xl drop-shadow-lg filter drop-shadow-rose-500">🤍</span>
            ) : isMae ? (
              <span className="text-5xl drop-shadow-md">🌸</span>
            ) : (
              <span className="text-5xl drop-shadow-md">✨</span>
            )}
          </motion.div>

          {/* Título aparece apenas a partir do passo 2 */}
          {step >= 2 && (
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-xl font-bold text-center mb-6 z-10 px-2 ${isRomance ? 'text-white font-serif tracking-wide' : 'text-slate-900 font-sans'}`}
            >
              {title || "Título da página"}
            </motion.h3>
          )}

          {/* Contador detalhado aparece a partir do passo 3, se houver data e skipCounter for falso */}
          {step >= 3 && startDate && !skipCounter && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center z-10 w-full"
            >
              <div className={`flex items-center gap-1.5 text-[9px] mb-4 tracking-wide ${isRomance ? 'text-white/70' : 'text-slate-600'}`}>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Juntos desde {formattedDate}
              </div>

              <div className="flex gap-3 mb-4">
                <div className={`w-14 h-16 rounded-[14px] flex flex-col items-center justify-center border shadow-lg backdrop-blur-md ${isRomance ? 'bg-white/5 border-white/10 text-white' : 'bg-white/40 border-rose-200 text-rose-900'}`}>
                  <span className="text-xl font-bold">{years}</span>
                  <span className="text-[7px] uppercase tracking-widest mt-0.5 opacity-70">{years === 1 ? 'Ano' : 'Anos'}</span>
                </div>
                <div className={`w-14 h-16 rounded-[14px] flex flex-col items-center justify-center border shadow-lg backdrop-blur-md ${isRomance ? 'bg-white/5 border-white/10 text-white' : 'bg-white/40 border-rose-200 text-rose-900'}`}>
                  <span className="text-xl font-bold">{months}</span>
                  <span className="text-[7px] uppercase tracking-widest mt-0.5 opacity-70">{months === 1 ? 'Mês' : 'Meses'}</span>
                </div>
                <div className={`w-14 h-16 rounded-[14px] flex flex-col items-center justify-center border shadow-lg backdrop-blur-md ${isRomance ? 'bg-white/5 border-white/10 text-white' : 'bg-white/40 border-rose-200 text-rose-900'}`}>
                  <span className="text-xl font-bold">{days}</span>
                  <span className="text-[7px] uppercase tracking-widest mt-0.5 opacity-70">Dias</span>
                </div>
              </div>

              <div className={`px-4 py-1.5 rounded-full border text-[10px] font-mono tracking-widest shadow-inner mb-4 ${isRomance ? 'bg-black/20 border-white/10 text-white/90' : 'bg-white/50 border-rose-200 text-rose-900'}`}>
                {time}
              </div>

              <div className={`flex items-center gap-1.5 text-[8px] tracking-wider ${isRomance ? 'text-white/50' : 'text-slate-500'}`}>
                ✨ São <span className={`font-bold ${isRomance ? 'text-white/80' : 'text-slate-700'}`}>{totalDays}</span> dias de amor ✨
              </div>
            </motion.div>
          )}

          <div className="absolute bottom-16 mt-auto flex flex-col items-center opacity-40 z-10">
            <div className={`w-3.5 h-5 border-[1.5px] rounded-full flex justify-center p-0.5 ${isRomance ? 'border-white/50' : 'border-slate-400'}`}>
              <motion.div 
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className={`w-1 h-1 rounded-full ${isRomance ? 'bg-white/50' : 'bg-slate-400'}`}
              />
            </div>
          </div>
        </div>

        {/* Hardware Buttons */}
        <div className="absolute top-24 -left-[6px] w-[6px] h-8 bg-zinc-800 rounded-l-md border-l border-white/10" />
        <div className="absolute top-36 -left-[6px] w-[6px] h-12 bg-zinc-800 rounded-l-md border-l border-white/10" />
        <div className="absolute top-52 -left-[6px] w-[6px] h-12 bg-zinc-800 rounded-l-md border-l border-white/10" />
        <div className="absolute top-40 -right-[6px] w-[6px] h-16 bg-zinc-800 rounded-r-md border-r border-white/10" />
      </div>
    </div>
  );
}
