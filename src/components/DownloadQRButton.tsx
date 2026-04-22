"use client";

import { Download } from "lucide-react";
import { Button } from "./ui/button";

export function DownloadQRButton({ slug }: { slug: string }) {
  const handleDownload = () => {
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&color=e11d48&data=${encodeURIComponent('https://paginasdoamor.com.br/' + slug)}`;
    
    fetch(qrUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `qrcode-${slug}.png`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => alert("Erro ao baixar o QR Code"));
  };

  return (
    <Button 
      onClick={handleDownload}
      variant="outline" 
      className="w-full h-11 border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl"
    >
      <Download className="w-4 h-4 mr-2" /> QR Code
    </Button>
  );
}
