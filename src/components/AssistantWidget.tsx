"use client";

import { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 left-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-72 bg-card border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="bg-gold-gradient p-4 flex justify-between items-center text-background">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 rounded-full bg-green-900 animate-pulse" />
                <span className="font-bold text-xs uppercase tracking-widest">Assistant Prestige</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 h-48 overflow-y-auto space-y-4 bg-background/50">
               <div className="bg-muted p-3 rounded-tr-xl rounded-b-xl text-xs font-light">
                 Bonjour, je suis l'assistant de Kevin First. Comment puis-je vous aider pour votre prochain événement ?
               </div>
            </div>
            <div className="p-3 border-t border-white/5 flex items-center space-x-2">
              <input 
                type="text" 
                placeholder="Message..." 
                className="bg-transparent border-none text-xs focus:ring-0 flex-1 py-1"
              />
              <button className="text-primary p-1">
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-card border border-white/10 p-4 rounded-full shadow-xl hover:bg-muted transition-colors flex items-center justify-center text-primary"
      >
        <MessageSquare size={24} />
      </button>
    </div>
  );
}
