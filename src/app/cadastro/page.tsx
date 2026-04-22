"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";

export default function CadastroPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const checkSession = async () => {
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        router.push("/dashboard");
      }
    };
    checkSession();
  }, [router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
        }
      }
    });

    if (error) {
      setErrorMsg(error.message);
      setIsLoading(false);
      return;
    }

    if (data.session) {
      // Tentar salvar o site rascunho (draft) no banco
      const draftStr = localStorage.getItem('@PaginasDoAmor:draftSite');
      if (draftStr) {
        try {
          const draft = JSON.parse(draftStr);
          await fetch('/api/sites', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(draft)
          });
          localStorage.removeItem('@PaginasDoAmor:draftSite');
        } catch (e) {
          console.error("Erro ao salvar rascunho", e);
        }
      }

      router.push("/dashboard");
      router.refresh();
    } else {
      setSuccessMsg("Conta criada com sucesso! Verifique sua caixa de entrada para confirmar seu e-mail.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row-reverse bg-slate-50 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-200/50 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/50 rounded-full blur-[100px]" />
      </div>

      {/* Lado Direito - Branding (Escondido no Mobile) */}
      <div className="hidden md:flex flex-col justify-center items-center w-1/2 p-12 bg-white/40 backdrop-blur-md border-l border-rose-100">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center shadow-inner">
              <Heart className="w-10 h-10 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Crie uma memória inesquecível.</h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Em menos de 2 minutos você terá acesso ao painel para construir a página que vai emocionar quem você ama.
          </p>
          
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="bg-white/80 p-4 rounded-xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-800 text-sm mb-1">Upload Simples</h4>
              <p className="text-xs text-slate-500">Adicione suas melhores fotos com um clique.</p>
            </div>
            <div className="bg-white/80 p-4 rounded-xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-800 text-sm mb-1">Contador Real</h4>
              <p className="text-xs text-slate-500">Cálculo exato de anos, meses e dias juntos.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lado Esquerdo - Formulário */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 relative z-10">
        
        {/* Logo visível apenas no mobile */}
        <Link href="/" className="md:hidden flex items-center gap-2 mb-10">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600">
            Páginas do Amor
          </span>
        </Link>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Criar Nova Conta</h2>
            <p className="text-sm text-slate-500 mt-2">Comece a construir sua página de amor agora</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-700 text-sm rounded-lg border border-emerald-100">
                {successMsg}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700 font-medium">Seu Nome</Label>
              <Input 
                id="name" 
                type="text" 
                placeholder="Como quer ser chamado?" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="h-12 bg-slate-50 border-slate-200 focus:border-rose-300 focus:ring-rose-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700 font-medium">E-mail</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="seu@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 bg-slate-50 border-slate-200 focus:border-rose-300 focus:ring-rose-200"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700 font-medium">Senha</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Crie uma senha segura" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-12 bg-slate-50 border-slate-200 focus:border-rose-300 focus:ring-rose-200"
              />
            </div>

            <Button 
              type="submit" 
              disabled={isLoading}
              className="w-full h-12 text-base rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white transition-all shadow-lg shadow-rose-200"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Criar minha conta"}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-600">
            Já tem uma conta?{" "}
            <Link href="/login" className="font-semibold text-rose-600 hover:text-rose-700 hover:underline">
              Entrar
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
