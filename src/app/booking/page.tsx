"use client";

import { useState } from "react";
import Image from "next/image";
import { CreditCard, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Booking() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const events = [
    {
      id: "ev1",
      title: "Gala Prestige Paris 2026",
      date: "15 Septembre 2026",
      location: "Casino de Paris",
      price: 150,
      img: "https://picsum.photos/seed/ev1/800/1200",
    },
    {
      id: "ev2",
      title: "Festival Nimba Lille",
      date: "10 Octobre 2026",
      location: "Grand Sud, Lille",
      price: 45,
      img: "https://picsum.photos/seed/ev2/800/1200",
    }
  ];

  const handleCheckout = (event: any) => {
    setLoading(true);
    // Simulation logic for Stripe
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="pt-40 pb-24 container mx-auto px-6 text-center">
        <div className="max-w-xl mx-auto bg-card p-12 border border-primary/20">
          <CheckCircle2 className="mx-auto text-primary mb-6" size={64} />
          <h1 className="text-4xl font-headline mb-4">Paiement Confirmé</h1>
          <p className="text-muted-foreground mb-10 font-light">
            Votre billet a été généré avec succès. Un QR code unique et votre facture ont été envoyés par email et WhatsApp.
          </p>
          <div className="space-y-4">
             <button className="w-full bg-gold-gradient text-background py-4 font-bold uppercase tracking-widest text-sm">
               Télécharger mon billet (PDF)
             </button>
             <button className="w-full border border-white/10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-colors">
               Voir ma facture
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <h1 className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm">Billetterie Officielle</h1>
          <h2 className="text-5xl md:text-7xl font-headline tracking-tighter">VIVEZ <span className="gold-text-gradient">L'INSTANT</span></h2>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {events.map((event) => (
            <motion.div 
              key={event.id}
              whileHover={{ y: -10 }}
              className="bg-card flex flex-col md:flex-row overflow-hidden border border-white/5 group"
            >
              <div className="md:w-1/2 relative h-96 md:h-auto">
                 <Image src={event.img} alt={event.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-between">
                <div>
                   <h3 className="text-2xl font-headline mb-4 leading-tight">{event.title}</h3>
                   <div className="space-y-3 mb-8">
                     <div className="flex items-center space-x-3 text-muted-foreground">
                        <Calendar size={14} className="text-primary" />
                        <span className="text-xs uppercase tracking-widest">{event.date}</span>
                     </div>
                     <div className="flex items-center space-x-3 text-muted-foreground">
                        <MapPin size={14} className="text-primary" />
                        <span className="text-xs uppercase tracking-widest">{event.location}</span>
                     </div>
                   </div>
                </div>
                <div className="pt-6 border-t border-white/5">
                   <div className="flex justify-between items-center mb-6">
                      <p className="text-3xl font-headline gold-text-gradient">{event.price} €</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest italic">TVA incluse</p>
                   </div>
                   <button 
                    disabled={loading}
                    onClick={() => handleCheckout(event)}
                    className="w-full bg-gold-gradient text-background py-3 font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-3 hover:shadow-[0_0_20px_rgba(198,167,94,0.4)] disabled:opacity-50"
                   >
                     {loading ? "Traitement..." : (
                       <>
                         <CreditCard size={14} />
                         <span>Réserver ma place</span>
                       </>
                     )}
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <section className="mt-32 max-w-4xl mx-auto">
           <div className="bg-background p-12 border-2 border-primary/10">
              <h3 className="text-2xl font-headline mb-8 text-center uppercase tracking-widest">Demande de Prestation Sur Mesure</h3>
              <form className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Organisation</label>
                   <input type="text" className="w-full bg-card border-white/10 p-4 text-sm focus:border-primary outline-none transition-colors" placeholder="Nom de l'entité" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Type d'Événement</label>
                   <select className="w-full bg-card border-white/10 p-4 text-sm focus:border-primary outline-none transition-colors">
                     <option>Gala / Soirée de Prestige</option>
                     <option>Festival / Concert</option>
                     <option>Conférence Institutionnelle</option>
                     <option>Autre</option>
                   </select>
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-[10px] uppercase tracking-widest font-bold text-primary">Message</label>
                   <textarea rows={4} className="w-full bg-card border-white/10 p-4 text-sm focus:border-primary outline-none transition-colors" placeholder="Détails de votre projet..." />
                </div>
                <div className="md:col-span-2 mt-4">
                  <button className="w-full py-5 border-2 border-primary text-primary hover:bg-primary hover:text-background font-bold uppercase tracking-widest transition-all">
                    Envoyer la demande de booking
                  </button>
                </div>
              </form>
           </div>
        </section>
      </div>
    </div>
  );
}
