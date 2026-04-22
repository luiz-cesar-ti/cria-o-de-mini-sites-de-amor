"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ana & Lucas",
    time: "Juntos há 3 anos",
    text: "A página foi o presente mais especial que já dei pro meu namorado. Ele chorou quando viu o contador e nossas fotos com nossa música tocando!"
  },
  {
    name: "Marina & Pedro",
    time: "Juntos há 5 anos",
    text: "Usei no nosso aniversário de namoro e foi um sucesso! Super fácil de criar e o resultado ficou lindo. A qualidade da página é impecável."
  },
  {
    name: "Julia & Rafael",
    time: "Juntos há 2 anos",
    text: "A melhor forma de celebrar nosso amor! A função de música deixou tudo ainda mais emocionante. O Plano Eterno valeu cada centavo."
  }
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Reações Reais</h2>
          <p className="text-lg text-slate-600">O que aconteceu quando esses casais receberam suas páginas criadas aqui.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
            >
              <Card className="p-8 h-full bg-rose-50/50 border-rose-100 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-5 h-5 fill-rose-400 text-rose-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 italic leading-relaxed mb-6">"{t.text}"</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.time}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
