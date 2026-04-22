"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, ArrowLeft, Eye, CheckCircle2, XCircle, Loader2, Music, UploadCloud, Heart, Download } from "lucide-react";
import { PhonePreview } from "@/components/PhonePreview";

export default function CriarPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 6;

  // Form State
  const [theme, setTheme] = useState("romance"); // Passo 1
  const [slug, setSlug] = useState(""); // Passo 2
  const [title, setTitle] = useState("");
  const [slugStatus, setSlugStatus] = useState<"idle" | "checking" | "available" | "taken">("idle");
  const [startDate, setStartDate] = useState(""); // Passo 3
  const [skipCounter, setSkipCounter] = useState(false);
  const [message, setMessage] = useState(""); // Passo 4
  const [photos, setPhotos] = useState<File[]>([]); // Passo 5
  const [backgroundFile, setBackgroundFile] = useState<File | null>(null); // Passo 5 (Hero)
  const [musicType, setMusicType] = useState<"spotify" | "youtube" | null>(null); // Passo 6
  const [musicUrl, setMusicUrl] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedTrack, setSelectedTrack] = useState<any>(null);

  // Validar Slug em tempo real (Mock)
  useEffect(() => {
    if (slug.length > 2) {
      setSlugStatus("checking");
      const timer = setTimeout(() => {
        if (slug === "luiz" || slug === "admin") setSlugStatus("taken");
        else setSlugStatus("available");
      }, 600);
      return () => clearTimeout(timer);
    } else {
      setSlugStatus("idle");
    }
  }, [slug]);

  // Busca do Spotify "Dinâmica"
  useEffect(() => {
    if (searchQuery.length > 2) {
      setIsSearching(true);
      const timer = setTimeout(async () => {
        try {
          const res = await fetch(`/api/spotify?q=${encodeURIComponent(searchQuery)}`);
          if (res.ok) {
            const data = await res.json();
            setSearchResults(data);
          } else {
            setSearchResults([]);
          }
        } catch (error) {
          console.error("Erro na busca do Spotify:", error);
          setSearchResults([]);
        } finally {
          setIsSearching(false);
        }
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
    else router.push("/");
  };

  const [isSaving, setIsSaving] = useState(false);

  const [isFinalizing, setIsFinalizing] = useState(false);

  // Botão de Finalizar salva os dados no cache e exibe o QRCode (Passo 7)
  const handleFinalize = async () => {
    setIsFinalizing(true);
    try {
      let uploadedBgUrl = null;
      let uploadedPhotosUrls: string[] = [];

      // Em background, se o usuário já estiver logado, salva automaticamente
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const { data: sessionData } = await supabase.auth.getSession();
      
      if (sessionData.session) {
        try {
          // Faz upload do Background se existir
          if (backgroundFile) {
            const ext = backgroundFile.name.split('.').pop();
            const { data: bgData, error: bgError } = await supabase.storage.from('site-photos').upload(`bg-${slug}-${Date.now()}.${ext}`, backgroundFile);
            if (bgError) throw new Error("Erro no upload do fundo: " + bgError.message);
            if (bgData) {
              uploadedBgUrl = supabase.storage.from('site-photos').getPublicUrl(bgData.path).data.publicUrl;
            }
          }
          
          // Faz upload das Fotos do Carrossel
          if (photos.length > 0) {
            for (let i = 0; i < photos.length; i++) {
              const ext = photos[i].name.split('.').pop();
              const { data: pData, error: pError } = await supabase.storage.from('site-photos').upload(`photo-${slug}-${i}-${Date.now()}.${ext}`, photos[i]);
              if (pError) throw new Error("Erro no upload da foto " + (i+1) + ": " + pError.message);
              if (pData) {
                uploadedPhotosUrls.push(supabase.storage.from('site-photos').getPublicUrl(pData.path).data.publicUrl);
              }
            }
          }
        } catch(e: any) {
          console.error("Upload falhou", e);
          alert("Ocorreu um erro ao enviar as imagens: " + e.message);
          return; // Para a execução se o upload falhar
        }
      }

      const draft = {
        theme, slug, title, startDate, skipCounter, message, selectedTrack,
        backgroundUrl: uploadedBgUrl,
        photoUrls: uploadedPhotosUrls
      };

      localStorage.setItem('@PaginasDoAmor:draftSite', JSON.stringify(draft));
      
      if (sessionData.session) {
        const res = await fetch('/api/sites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(draft)
        });
        
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Erro desconhecido ao salvar no banco");
        }
        
        localStorage.removeItem('@PaginasDoAmor:draftSite');
      }

      setStep(7); // Vai pro 7 na mesma hora para o usuário ver o QR code
    } catch (error: any) {
      console.error("Erro geral no handleFinalize:", error);
      alert("Erro ao finalizar o site: " + error.message);
    } finally {
      setIsFinalizing(false);
    }
  }

  // Função para baixar o QR Code
  const handleDownloadQR = () => {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&color=e11d48&data=${encodeURIComponent('https://paginasdoamor.com.br/' + slug)}`;
    
    fetch(qrUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `qrcode-${slug || 'site'}.png`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => alert("Erro ao baixar o QR Code"));
  };



  // Verifica se o botão "Continuar" deve estar desabilitado
  const isNextDisabled = () => {
    if (step === 2 && (slugStatus !== "available" || title.trim() === "")) return true;
    if (step === 3 && !skipCounter && startDate === "") return true;
    if (step === 4 && message.trim() === "") return true;
    // photos and music can be optional or have their own checks
    return false;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-center px-4 shrink-0">
        <div className="w-full max-w-4xl flex flex-col relative">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-2 text-rose-500 font-medium text-sm">
              <Sparkles className="w-4 h-4" />
              <span>{step === 1 ? "Ótimo começo!" : step >= totalSteps ? "Tudo pronto!" : "Mandou bem!"}</span>
            </div>
            <span className="text-rose-500 font-bold text-sm">
              {Math.min(100, Math.round((step / totalSteps) * 100))}%
            </span>
          </div>
          {/* Progress Bar */}
          <div className="w-full h-2 bg-rose-100 rounded-full overflow-hidden flex gap-1">
            {Array.from({length: totalSteps}).map((_, i) => (
              <div 
                key={i} 
                className={`h-full flex-1 rounded-full transition-all duration-500 ${i + 1 <= step ? 'bg-gradient-to-r from-rose-400 to-pink-500' : 'bg-transparent'}`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 container mx-auto px-4 py-8 md:py-12 flex flex-col lg:flex-row gap-12 items-center lg:items-start max-w-6xl">
        
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between h-full min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              
              {/* Passo 1: Temas */}
              {step === 1 && (
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Qual o tema da página?</h1>
                  <p className="text-slate-500 mb-10">Isso definirá as cores e a vibração visual do seu presente.</p>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div onClick={() => setTheme('romance')} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${theme === 'romance' ? 'border-rose-500 bg-rose-50' : 'border-slate-200 hover:border-rose-200'}`}>
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">❤️ Tema para namorado(a) ou esposo(a)</h3>
                      <p className="text-sm text-slate-500">Tons noturnos, paixão, romantismo clássico e elegância.</p>
                    </div>
                    <div onClick={() => setTheme('mae')} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${theme === 'mae' ? 'border-rose-500 bg-rose-50' : 'border-slate-200 hover:border-rose-200'}`}>
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">🌸 Tema para mãe ou família</h3>
                      <p className="text-sm text-slate-500">Tons claros, luz, pureza, aconchego e amor familiar.</p>
                    </div>
                    <div onClick={() => setTheme('amizade')} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${theme === 'amizade' ? 'border-rose-500 bg-rose-50' : 'border-slate-200 hover:border-rose-200'}`}>
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">✨ Tema para amigos(as)</h3>
                      <p className="text-sm text-slate-500">Tons vibrantes, modernos, energia e companheirismo.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Passo 2: Link e Título */}
              {step === 2 && (
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Vamos criar seu presente!</h1>
                  <p className="text-slate-500 mb-10">Escolha o link exclusivo e o título da página especial.</p>

                  <div className="space-y-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-semibold">Link da sua página</Label>
                      <div className="flex flex-col items-center">
                        <span className="text-slate-400 text-sm mb-1">paginasdoamor.com.br/</span>
                        <div className="relative w-full">
                          <Input 
                            value={slug}
                            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                            placeholder="nome-do-casal" 
                            className={`h-14 text-center text-lg font-medium border-2 focus-visible:ring-0 rounded-xl transition-colors ${slugStatus === 'taken' ? 'border-red-400 focus-visible:border-red-400 bg-red-50' : slugStatus === 'available' ? 'border-emerald-400 focus-visible:border-emerald-400 bg-emerald-50' : 'border-slate-200 focus-visible:border-rose-400'}`}
                          />
                        </div>
                        {/* Status Message */}
                        <div className="h-6 mt-2 flex items-center justify-center text-sm">
                          {slugStatus === "idle" && <span className="text-slate-400 text-xs">Ex: luiz-e-vitoria</span>}
                          {slugStatus === "checking" && <span className="text-slate-500 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin"/> Verificando disponibilidade...</span>}
                          {slugStatus === "available" && <span className="text-emerald-600 flex items-center gap-1 font-medium"><CheckCircle2 className="w-4 h-4"/> Link disponível!</span>}
                          {slugStatus === "taken" && <span className="text-red-500 flex items-center gap-1 font-medium"><XCircle className="w-4 h-4"/> Este link já está em uso por outro usuário.</span>}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-slate-700 font-semibold">Título da página</Label>
                      <Input 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Ex: Para o amor da minha vida" 
                        className="h-14 text-center bg-slate-50 border-slate-200 focus-visible:ring-1 focus-visible:ring-rose-200 rounded-xl"
                      />
                      <p className="text-slate-400 text-xs text-center">Este título aparecerá em destaque no topo da página.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Passo 3: Data / Contador */}
              {step === 3 && (
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Quando essa história começou?</h1>
                  <p className="text-slate-500 mb-10">A data que marca o início de tudo</p>
                  
                  <div className="w-full max-w-sm space-y-6">
                    <div className="flex flex-col items-center">
                      <Input 
                        type="date"
                        value={startDate}
                        onChange={(e) => {
                          setStartDate(e.target.value);
                          setSkipCounter(false);
                        }}
                        className={`h-14 w-full text-center bg-white rounded-full text-lg shadow-sm transition-colors ${startDate ? 'border-emerald-400 focus-visible:ring-emerald-200' : 'border-slate-200 focus-visible:ring-rose-200'}`}
                      />
                      <div className="h-6 mt-2">
                        {startDate ? (
                           <span className="text-emerald-500 text-sm font-medium flex items-center justify-center gap-1">
                             <CheckCircle2 className="w-4 h-4" /> Data registrada!
                           </span>
                        ) : null}
                      </div>
                      <p className="text-slate-400 text-xs mt-2">O contador mostrará quanto tempo vocês estão juntos</p>
                    </div>

                    <button 
                      onClick={() => {
                        setSkipCounter(true);
                        setStartDate("");
                      }} 
                      className="text-xs text-slate-400 hover:text-slate-600 underline underline-offset-2 transition-colors mt-8"
                    >
                      Pular esta etapa
                    </button>
                  </div>
                </div>
              )}

              {/* Passo 4: Mensagem Escrita */}
              {step === 4 && (
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Escreva sua declaração de amor</h1>
                  <p className="text-slate-500 mb-10">As palavras que vão emocionar quem você ama</p>

                  <div className="w-full max-w-lg space-y-4">
                    <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold h-12 rounded-xl shadow-md border-0 transition-all flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5" />
                      Gerar declaração automática
                    </Button>
                    
                    <div className="flex items-center justify-center gap-4 py-2">
                      <div className="h-px bg-slate-200 flex-1"></div>
                      <span className="text-xs text-slate-400 px-2 bg-slate-50">ou escreva manualmente</span>
                      <div className="h-px bg-slate-200 flex-1"></div>
                    </div>

                    <div className="relative">
                      <Textarea 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Escreva aqui tudo o que você sente..."
                        className={`min-h-[160px] p-5 text-base resize-none bg-white rounded-2xl shadow-sm transition-colors ${!message ? 'border-red-500 focus-visible:ring-red-200' : 'border-slate-200 focus-visible:ring-rose-200'}`}
                      />
                      <div className="flex justify-between items-center mt-2 px-1">
                        <span className={`text-xs flex items-center gap-1 ${!message ? 'text-red-500' : 'opacity-0'}`}>
                          <XCircle className="w-3 h-3" /> Escreva algo especial para quem você ama
                        </span>
                        <span className="text-slate-400 text-xs">{message.length} caracteres</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Passo 5: Fotos */}
              {step === 5 && (
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Suas melhores memórias</h1>
                  <p className="text-slate-500 mb-8">Personalize sua página com imagens inesquecíveis.</p>

                  <div className="space-y-6">
                    {/* Background Hero */}
                    <div className="space-y-2">
                      <Label className="text-slate-700 font-semibold flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-rose-500" /> Imagem de Fundo (Horizontal)
                      </Label>
                      <label className="border-2 border-dashed border-rose-200 bg-rose-50/30 hover:bg-rose-50 transition-colors rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer min-h-[120px]">
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setBackgroundFile(e.target.files[0]);
                            }
                          }} 
                        />
                        {backgroundFile ? (
                          <div className="text-emerald-600 font-bold flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5" /> Fundo selecionado: {backgroundFile.name}
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-6 h-6 text-rose-400 mb-2" />
                            <span className="text-sm font-medium text-slate-700">Clique para enviar a foto de destaque</span>
                            <span className="text-xs text-slate-400 mt-1">Essa foto ficará linda no topo da sua página!</span>
                          </>
                        )}
                      </label>
                    </div>

                    {/* Carrossel */}
                    <div className="space-y-2">
                      <Label className="text-slate-700 font-semibold flex items-center gap-2">
                        <Heart className="w-4 h-4 text-rose-500" /> Fotos do Carrossel (Até 10 fotos)
                      </Label>
                      <label className="border-2 border-dashed border-rose-200 bg-rose-50/30 hover:bg-rose-50 transition-colors rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[180px]">
                        <input 
                          type="file" 
                          multiple 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files) {
                              setPhotos(Array.from(e.target.files).slice(0, 10)); // Limita a 10 fotos
                            }
                          }} 
                        />
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 text-rose-500">
                          <UploadCloud className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-800 text-base mb-1">Upload para o Carrossel</h3>
                        <p className="text-slate-500 text-xs">Selecione várias imagens segurando CTRL ou selecionando tudo.</p>
                        
                        {photos.length > 0 ? (
                          <div className="mt-4 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4" /> {photos.length} foto(s) selecionada(s)!
                          </div>
                        ) : (
                          <p className="text-rose-400 text-[10px] mt-4 font-medium uppercase tracking-wider">Apenas para usuários logados</p>
                        )}
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Passo 6: Spotify / YouTube */}
              {step === 6 && (
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">A Trilha Sonora</h1>
                  <p className="text-slate-500 mb-8">Adicione uma música do Spotify ou clipe do YouTube para tocar na sua página.</p>

                  <div className="space-y-6">
                    {/* Se não escolheu nenhum ainda, exibe os botões de escolha */}
                    {!musicType && (
                      <div className="grid grid-cols-2 gap-4">
                        <div onClick={() => setMusicType('spotify')} className="border-2 border-slate-200 hover:border-green-400 p-6 rounded-2xl cursor-pointer flex flex-col items-center text-center transition-all bg-white hover:bg-green-50 shadow-sm">
                          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3">
                            <Music className="w-6 h-6" />
                          </div>
                          <h4 className="font-bold text-slate-800">Spotify</h4>
                          <p className="text-xs text-slate-500 mt-1">Busque pelo nome da música</p>
                        </div>
                        <div onClick={() => setMusicType('youtube')} className="border-2 border-slate-200 hover:border-red-400 p-6 rounded-2xl cursor-pointer flex flex-col items-center text-center transition-all bg-white hover:bg-red-50 shadow-sm">
                          <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-3">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                          </div>
                          <h4 className="font-bold text-slate-800">YouTube</h4>
                          <p className="text-xs text-slate-500 mt-1">Cole o link do vídeo</p>
                        </div>
                      </div>
                    )}

                    {/* Formulário dependendo da escolha */}
                    {musicType === 'spotify' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <div className="flex items-center justify-between mb-2">
                          <Label className="text-pink-600 font-semibold flex items-center gap-2">
                            <Music className="w-4 h-4" /> Buscar no Spotify
                          </Label>
                          <button onClick={() => {
                            setMusicType(null);
                            setSelectedTrack(null);
                            setSearchResults([]);
                            setSearchQuery("");
                          }} className="text-xs text-slate-400 hover:text-pink-500 transition-colors">Voltar às opções</button>
                        </div>
                        
                        {!selectedTrack ? (
                          <div className="relative">
                            <div className="relative flex items-center">
                              <svg className="w-5 h-5 text-slate-400 absolute left-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                              <Input 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Buscar música ou artista..." 
                                className="h-12 pl-12 pr-10 bg-white border-2 border-pink-200 focus-visible:ring-0 focus-visible:border-pink-400 rounded-full shadow-sm text-slate-700 font-medium"
                              />
                              {searchQuery && (
                                <button onClick={() => setSearchQuery("")} className="absolute right-4 text-slate-400 hover:text-pink-500">
                                  <XCircle className="w-5 h-5" />
                                </button>
                              )}
                            </div>

                            {/* Popover / Dropdown de Resultados */}
                            {(searchResults.length > 0 || isSearching) && (
                              <div className="absolute top-14 left-0 w-full bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden">
                                {isSearching ? (
                                  <div className="p-8 flex justify-center text-pink-500">
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                  </div>
                                ) : (
                                  <div className="max-h-[250px] overflow-y-auto">
                                    {searchResults.map((track) => (
                                      <div 
                                        key={track.id} 
                                        onClick={() => setSelectedTrack(track)}
                                        className="flex items-center gap-4 p-3 hover:bg-pink-50 cursor-pointer border-b border-slate-50 last:border-0 transition-colors"
                                      >
                                        <div className="w-10 h-10 rounded shadow-sm bg-slate-200 overflow-hidden shrink-0">
                                          <img src={track.cover} alt={track.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 text-left truncate">
                                          <p className="font-bold text-slate-800 text-sm truncate">{track.name}</p>
                                          <p className="text-[10px] text-slate-500 truncate">{track.artist}</p>
                                        </div>
                                        <div className="text-[10px] text-slate-400 font-medium pr-2">
                                          {track.time}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        ) : (
                          /* Música Selecionada */
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm font-medium shadow-sm">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" /> Música selecionada!
                              </div>
                              <button onClick={() => setSelectedTrack(null)} className="text-slate-500 hover:text-slate-700 transition-colors">
                                Remover
                              </button>
                            </div>
                            
                            <iframe 
                              src={`https://open.spotify.com/embed/track/${selectedTrack.id}?utm_source=generator`} 
                              width="100%" 
                              height="152" 
                              frameBorder="0" 
                              allowFullScreen 
                              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                              loading="lazy" 
                              className="rounded-xl shadow-sm border border-slate-100"
                            ></iframe>

                            <div className="text-center text-xs text-slate-400 my-2">ou cole um link</div>
                            
                            <Input 
                              value={`https://open.spotify.com/track/${selectedTrack.id}`}
                              readOnly
                              className="h-12 bg-white border-2 border-green-400 text-slate-600 focus-visible:ring-0 rounded-xl text-center text-sm font-medium shadow-sm"
                            />
                            
                            <div className="pt-2 flex flex-col gap-2">
                              <button className="w-full text-xs text-slate-400 flex items-center justify-center gap-1 hover:text-slate-600">
                                <Music className="w-3 h-3" /> Ver músicas populares <span>▼</span>
                              </button>
                              <button className="w-full h-12 bg-pink-50/50 text-pink-400 border border-pink-100 rounded-xl text-sm font-medium hover:bg-pink-50 transition-colors mt-2">
                                → Pular — adicionar depois
                              </button>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {musicType === 'youtube' && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label className="text-slate-700 font-semibold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span> Link do YouTube
                          </Label>
                          <button onClick={() => setMusicType(null)} className="text-xs text-slate-400 hover:text-rose-500">Voltar às opções</button>
                        </div>
                        <Input 
                          placeholder="https://www.youtube.com/watch?v=..." 
                          className="h-14 bg-white border-slate-200 focus-visible:ring-red-200 focus-visible:border-red-400 rounded-xl"
                        />
                      </motion.div>
                    )}
                  </div>
                </div>
              )}

              {/* Passo 7: Sucesso e QR Code */}
              {step === 7 && (
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center text-rose-500 mb-6 shadow-sm">
                    <Heart className="w-10 h-10 fill-rose-500" />
                  </div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Página Gerada com Sucesso!</h1>
                  <p className="text-slate-500 mb-8">Seu presente está pronto e já está salvo no seu painel.</p>
                  
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-rose-100 w-full max-w-sm flex flex-col items-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-rose-400 to-pink-500" />
                    
                    <h3 className="font-bold text-slate-800 mb-4">Escaneie para acessar:</h3>
                    <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100 mb-4 pointer-events-none">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=e11d48&data=${encodeURIComponent('https://paginasdoamor.com.br/' + slug)}`} 
                        alt="QR Code" 
                        className="w-40 h-40" 
                      />
                    </div>
                    
                    <div className="w-full bg-rose-50/50 p-3 rounded-xl border border-rose-100 mb-6 flex flex-col items-center justify-center text-center">
                      <span className="text-xs text-rose-400 mb-1 font-medium">Link oficial:</span>
                      <span className="text-sm font-bold text-slate-700 truncate w-full px-2">
                        paginasdoamor.com.br/{slug || 'demo'}
                      </span>
                    </div>

                    <div className="w-full space-y-3">
                      <Button 
                        onClick={handleDownloadQR} 
                        className="w-full h-14 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-rose-200 transition-all text-base"
                      >
                        <Download className="w-5 h-5 mr-2" /> Fazer download do QR Code
                      </Button>
                      
                      <Button 
                        onClick={() => router.push("/dashboard")} 
                        variant="outline"
                        className="w-full h-12 border-rose-200 text-rose-600 hover:bg-rose-50 font-bold rounded-xl transition-all"
                      >
                        Acessar Meu Painel
                      </Button>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* Footer Navigation */}
          {step < 7 && (
            <div className="flex items-center justify-between mt-12 pt-6 border-t border-slate-100">
              <Button variant="ghost" onClick={handlePrev} className="text-slate-500 hover:text-slate-800">
                <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
              </Button>
              
              {/* Step context indicator (mobile hidden) */}
              <div className="hidden md:flex items-center text-slate-400 text-sm font-medium gap-2">
                {step === 1 && <span>🎨 Tema</span>}
                {step === 2 && <span>🔗 Link e Título</span>}
                {step === 3 && <span>🗓️ Data</span>}
                {step === 4 && <span>💌 Mensagem</span>}
                {step === 5 && <span>📸 Fotos</span>}
                {step === 6 && <span>🎵 Música</span>}
              </div>

              {step < totalSteps ? (
                <Button 
                  onClick={handleNext} 
                  disabled={isNextDisabled()}
                  className="bg-pink-400 hover:bg-pink-500 text-white font-bold px-8 h-12 rounded-xl shadow-md transition-all"
                >
                  Continuar <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button 
                  onClick={handleFinalize} 
                  disabled={isFinalizing}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 h-12 rounded-xl shadow-md shadow-slate-300 transition-all flex items-center"
                >
                  {isFinalizing ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Gerando sua página...</>
                  ) : (
                    <>Finalizar <Sparkles className="w-4 h-4 ml-2 text-rose-300" /></>
                  )}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Right Side - Live Preview (Oculto no passo 7) */}
        {step < 7 && (
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative mt-10 lg:mt-0">
            <div className="absolute -top-10 flex items-center gap-2 text-slate-400 text-sm font-medium z-20">
              <Eye className="w-4 h-4" /> Preview em tempo real
            </div>
            
            <PhonePreview title={title} theme={theme} step={step} skipCounter={skipCounter} startDate={startDate} />
            
            {/* Fundo decorativo sutil por trás do celular */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-rose-100/50 rounded-full blur-[80px] -z-10 pointer-events-none" />
          </div>
        )}

      </div>
    </div>
  );
}
