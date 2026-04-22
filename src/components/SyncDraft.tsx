"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export function SyncDraft() {
  const router = useRouter();
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const syncDraft = async () => {
      const draftStr = localStorage.getItem("@PaginasDoAmor:draftSite");
      if (draftStr) {
        try {
          setIsSyncing(true);
          const draft = JSON.parse(draftStr);
          
          const res = await fetch("/api/sites", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(draft),
          });

          if (res.ok) {
            localStorage.removeItem("@PaginasDoAmor:draftSite");
            router.refresh();
          } else {
            console.error("Erro ao sincronizar rascunho:", await res.text());
          }
        } catch (error) {
          console.error("Falha ao ler rascunho", error);
        } finally {
          setIsSyncing(false);
        }
      }
    };

    syncDraft();
  }, [router]);

  if (isSyncing) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-xl flex items-center justify-center gap-3 mb-6 shadow-sm">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="font-medium">Sincronizando o site que você acabou de criar...</span>
      </div>
    );
  }

  return null;
}
