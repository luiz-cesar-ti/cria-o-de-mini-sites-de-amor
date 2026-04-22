import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Heart, Plus, ExternalLink, Edit3, Lock, Clock, LogOut } from "lucide-react";
import { DownloadQRButton } from "@/components/DownloadQRButton";
import { DeleteSiteButton } from "@/components/DeleteSiteButton";
import { SyncDraft } from "@/components/SyncDraft";

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch sites from Supabase
  const { data: sites, error } = await supabase
    .from("sites")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  // 3 Days calculation
  const isEditable = (createdAt: string) => {
    const createdDate = new Date(createdAt).getTime();
    const threeDaysInMs = 3 * 24 * 60 * 60 * 1000;
    return (Date.now() - createdDate) < threeDaysInMs;
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/40 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="bg-white/70 backdrop-blur-md border-b border-rose-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600">
              Páginas do Amor
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-slate-600 hidden md:block">Olá, {user.user_metadata?.name || user.email?.split('@')[0]}</span>
            <form action="/auth/signout" method="post">
              <Button variant="ghost" type="submit" className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center gap-2">
                <LogOut className="w-4 h-4" /> Sair
              </Button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Seus Sites</h1>
            <p className="text-slate-500 mt-1">Gerencie suas homenagens e presentes criados.</p>
          </div>
          <Link href="/criar">
            <Button className="h-12 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg flex items-center gap-2 transition-transform hover:scale-105">
              <Plus className="w-5 h-5" /> Criar Novo Site
            </Button>
          </Link>
        </div>

        <SyncDraft />

        {error ? (
          <div className="p-4 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 font-medium">
            Houve um erro ao carregar seus sites. Crie a tabela 'sites' no Supabase.
          </div>
        ) : sites && sites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sites.map((site) => {
              const canEdit = isEditable(site.created_at);
              return (
                <div key={site.id} className="bg-white/80 backdrop-blur-sm rounded-3xl border border-rose-100 shadow-sm overflow-hidden hover:shadow-xl transition-all flex flex-col group relative">
                  <div className={`h-28 w-full bg-gradient-to-r ${site.theme === 'romance' ? 'from-rose-400 to-pink-500' : site.theme === 'mae' ? 'from-amber-300 to-orange-400' : 'from-indigo-400 to-purple-500'} p-6 flex items-end relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                    <DeleteSiteButton siteId={site.id} siteTitle={site.title || "Sem Título"} />
                    <h3 className="text-xl font-bold text-white relative z-10 truncate drop-shadow-md pr-8 w-full">{site.title || "Sem Título"}</h3>
                  </div>
                  
                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-6 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <ExternalLink className="w-4 h-4 text-slate-400" />
                      <a href={`/${site.slug}`} target="_blank" rel="noreferrer" className="text-rose-500 font-medium hover:underline truncate">
                        paginasdoamor.com.br/{site.slug}
                      </a>
                    </div>

                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between text-xs font-medium border-t border-rose-100 pt-4 pb-2">
                        <span className="text-slate-400">Criado em {formatDate(site.created_at)}</span>
                        {canEdit ? (
                          <span className="flex items-center gap-1 text-emerald-500 bg-emerald-50 px-2 py-1 rounded-md"><Clock className="w-3 h-3"/> Edição Liberada</span>
                        ) : (
                          <span className="flex items-center gap-1 text-slate-400 bg-slate-50 px-2 py-1 rounded-md"><Lock className="w-3 h-3"/> Expirado</span>
                        )}
                      </div>

                      <DownloadQRButton slug={site.slug} />

                      <div className="grid grid-cols-2 gap-3">
                        <Link href={`/${site.slug}`} target="_blank" className="w-full">
                          <Button variant="outline" className="w-full h-11 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl">
                            Ver site
                          </Button>
                        </Link>
                        {canEdit ? (
                          <Link href={`/criar?edit=${site.id}`} className="w-full">
                            <Button className="w-full h-11 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 shadow-none rounded-xl">
                              <Edit3 className="w-4 h-4 mr-2" /> Editar
                            </Button>
                          </Link>
                        ) : (
                          <Button disabled className="w-full h-11 bg-slate-50 text-slate-400 border border-slate-100 rounded-xl">
                            <Lock className="w-4 h-4 mr-2" /> Editar
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-6">
              <Heart className="w-12 h-12 text-rose-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Você ainda não tem sites</h3>
            <p className="text-slate-500 max-w-md mx-auto mb-8 text-lg">
              Crie agora mesmo uma página inesquecível para homenagear quem você ama.
            </p>
            <Link href="/criar">
              <Button className="h-14 px-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-xl shadow-rose-200/50 text-lg transition-transform hover:scale-105">
                <Plus className="w-5 h-5 mr-2" /> Criar Meu Primeiro Site
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
