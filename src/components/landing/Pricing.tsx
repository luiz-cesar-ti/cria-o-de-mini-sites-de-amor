"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Pricing() {
  return (
    <section id="planos" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Quanto vale um momento de emoção?</h2>
          <p className="text-lg text-slate-600">Um presente surpresa que custa menos que um buquê de flores. Pagamento único.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Plano 1 Dia */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 h-full border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Plano 1 Dia</h3>
              <p className="text-slate-500 mb-6">Perfeito para presentear e surpreender.</p>
              <div className="text-4xl font-extrabold text-slate-900 mb-6">
                R$ 19,90 <span className="text-sm font-normal text-slate-500">/ único</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {["1 página de amor", "Até 10 fotos na galeria", "Contador de tempo", "Música personalizada", "6 temas de cores", "Válido por 24 horas"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-12 text-lg">
                Escolher 1 Dia
              </Button>
            </Card>
          </motion.div>

          {/* Plano Eterno */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 h-full border-rose-200 shadow-xl shadow-rose-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Mais Popular
              </div>
              <h3 className="text-2xl font-bold text-rose-600 mb-2">Plano Eterno</h3>
              <p className="text-slate-500 mb-6">Para um amor sem prazo de validade.</p>
              <div className="text-4xl font-extrabold text-slate-900 mb-6">
                R$ 34,90 <span className="text-sm font-normal text-slate-500">/ único</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {["1 página de amor", "Fotos Ilimitadas", "Contador de tempo", "Música personalizada", "6 temas de cores", "Nunca expira"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-rose-500 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-full h-12 text-lg shadow-lg shadow-rose-200">
                Escolher Eterno
              </Button>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
