"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

export function DeleteSiteButton({ siteId, siteTitle }: { siteId: string, siteTitle: string }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm(`Tem certeza que deseja apagar o site "${siteTitle}"? Essa ação não pode ser desfeita.`)) {
      setIsDeleting(true);
      try {
        const res = await fetch(`/api/sites?id=${siteId}`, {
          method: "DELETE",
        });
        
        if (res.ok) {
          router.refresh();
        } else {
          alert("Erro ao apagar o site. Tente novamente.");
          setIsDeleting(false);
        }
      } catch (error) {
        console.error("Failed to delete site", error);
        alert("Erro ao conectar com o servidor.");
        setIsDeleting(false);
      }
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isDeleting}
      className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/20 hover:bg-red-500/80 backdrop-blur-sm flex items-center justify-center text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      title="Apagar Site"
    >
      {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
    </button>
  );
}
