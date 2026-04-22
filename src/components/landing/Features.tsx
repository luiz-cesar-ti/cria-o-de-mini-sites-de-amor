"use client";

import { motion } from "framer-motion";
import { Clock, Image as ImageIcon, Music, HeartHandshake } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Clock,
    title: "Contador de Tempo",
    description: "Um relógio que nunca para, mostrando anos, meses, dias, horas, minutos e segundos do amor de vocês em tempo real.",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    icon: ImageIcon,
    title: "Álbum de Fotos",
    description: "Relembre seus melhores momentos organizando suas fotos em uma galeria interativa e elegante.",
    color: "text-rose-500",
    bg: "bg-rose-50"
  },
  {
    icon: Music,
    title: "Música Especial",
    description: "Adicione a trilha sonora perfeita do Spotify para tocar diretamente na página de vocês.",
    color: "text-green-500",
    bg: "bg-green-50"
  },
  {
    icon: HeartHandshake,
    title: "Declaração de Amor",
    description: "Espaço de destaque para você escrever tudo o que sente. A carta de amor digital mais bonita que já existiu.",
    color: "text-purple-500",
    bg: "bg-purple-50"
  }
];

export function Features() {
  return (
    <section id="como-funciona" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Cada detalhe é uma memória</h2>
          <p className="text-lg text-slate-600">Não é apenas uma página, é a história de vocês transformada em uma experiência digital inesquecível.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <Card className="p-6 h-full border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${feature.bg}`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
