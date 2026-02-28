"use client";

import { useState } from "react";
import { Camera, ShieldCheck, XCircle, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Scanner() {
  const [scanning, setScanning] = useState(true);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const mockScan = (isValid: boolean) => {
    setScanning(false);
    setStatus(isValid ? "success" : "error");
  };

  const reset = () => {
    setScanning(true);
    setStatus("idle");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <header className="mb-12">
          <h1 className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm">Contrôle d'Accès</h1>
          <h2 className="text-3xl font-headline tracking-tighter">SCANNER <span className="gold-text-gradient">TICKET</span></h2>
        </header>

        <div className="relative aspect-square w-full bg-card border-2 border-white/10 overflow-hidden flex items-center justify-center mb-12">
           <AnimatePresence mode="wait">
             {scanning ? (
               <motion.div 
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
               >
                 <div className="relative w-64 h-64 border-2 border-primary/40">
                    <motion.div 
                      animate={{ top: ["0%", "100%", "0%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 w-full h-1 bg-primary shadow-[0_0_15px_#C6A75E]"
                    />
                 </div>
                 <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-primary animate-pulse">Recherche de QR Code...</p>
                 <button onClick={() => mockScan(true)} className="mt-8 text-xs text-muted-foreground underline">Simuler Scan Valide</button>
               </motion.div>
             ) : (
               <motion.div 
                key="result"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-8 text-center"
               >
                  {status === "success" ? (
                    <>
                      <ShieldCheck size={80} className="mx-auto text-green-500 mb-6" />
                      <h3 className="text-2xl font-headline mb-2">ACCÈS AUTORISÉ</h3>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8">Billet: Gala Prestige - ID: TK-9482</p>
                    </>
                  ) : (
                    <>
                      <XCircle size={80} className="mx-auto text-red-500 mb-6" />
                      <h3 className="text-2xl font-headline mb-2">BILLET INVALIDE</h3>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-8">Déjà scanné ou frauduleux</p>
                    </>
                  )}
                  <button onClick={reset} className="bg-white/5 border border-white/10 px-8 py-3 text-xs font-bold uppercase tracking-widest flex items-center space-x-3 mx-auto">
                    <RefreshCw size={14} />
                    <span>Nouveau Scan</span>
                  </button>
               </motion.div>
             )}
           </AnimatePresence>
        </div>

        <div className="flex justify-between items-center p-4 bg-card border border-white/5 rounded-lg">
           <div className="flex items-center space-x-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Appareil Connecté</p>
           </div>
           <button className="text-[10px] uppercase tracking-widest text-primary font-bold">Paramètres Caméra</button>
        </div>
      </div>
    </div>
  );
}
