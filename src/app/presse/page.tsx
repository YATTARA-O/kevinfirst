import { Download, FileText, Share2, Award } from "lucide-react";
import Image from "next/image";

export default function Press() {
  const partners = [
    { name: "Festival Nimba", logo: "https://picsum.photos/seed/p1/200/100" },
    { name: "4 Cœurs Guinée", logo: "https://picsum.photos/seed/p2/200/100" },
    { name: "Griffe de Lion", logo: "https://picsum.photos/seed/p3/200/100" },
    { name: "Workpress", logo: "https://picsum.photos/seed/p4/200/100" },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <h1 className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm">Communication & Relations</h1>
          <h2 className="text-5xl md:text-7xl font-headline tracking-tighter">ESPACE <span className="gold-text-gradient">PRESSE</span></h2>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="bg-card p-12 border border-white/5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                   <h3 className="text-3xl font-headline mb-2 gold-text-gradient">PRESS KIT 2024</h3>
                   <p className="text-muted-foreground text-sm font-light">Dossier complet pour organisateurs et médias.</p>
                </div>
                <button className="bg-gold-gradient text-background px-8 py-4 font-bold uppercase tracking-widest text-xs flex items-center space-x-3 transition-transform hover:scale-105">
                  <Download size={16} />
                  <span>Télécharger PDF</span>
                </button>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                 <div className="flex flex-col items-center text-center">
                    <div className="bg-background w-16 h-16 flex items-center justify-center rounded-full text-primary mb-4 border border-white/5">
                       <FileText size={24} />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest font-bold">Biographie HD</p>
                 </div>
                 <div className="flex flex-col items-center text-center">
                    <div className="bg-background w-16 h-16 flex items-center justify-center rounded-full text-primary mb-4 border border-white/5">
                       <Award size={24} />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest font-bold">Accréditations</p>
                 </div>
                 <div className="flex flex-col items-center text-center">
                    <div className="bg-background w-16 h-16 flex items-center justify-center rounded-full text-primary mb-4 border border-white/5">
                       <Share2 size={24} />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest font-bold">Réseaux Officiels</p>
                 </div>
              </div>
            </section>

            <section>
               <h3 className="text-2xl font-headline mb-12 tracking-widest uppercase border-b border-primary/20 pb-4 inline-block">Articles & Interviews</h3>
               <div className="space-y-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-card p-8 border-l-4 border-primary hover:bg-white/5 transition-colors">
                       <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-2">Presse Internationale • Mai 2024</p>
                       <h4 className="text-xl font-headline mb-4 italic">"Kevin First : L'art de sublimer l'événementiel institutionnel."</h4>
                       <p className="text-muted-foreground text-sm font-light mb-6">
                         Une interview exclusive sur les coulisses de la gestion médiatique des grands galas parisiens.
                       </p>
                       <button className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-primary pb-1">Lire l'article</button>
                    </div>
                  ))}
               </div>
            </section>
          </div>

          <aside className="space-y-12">
            <div className="bg-card p-8 border border-white/5">
              <h3 className="text-sm font-headline tracking-[0.2em] uppercase mb-8 pb-4 border-b border-white/5">Affiliation Officielle</h3>
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-6">
                   <Image src="https://picsum.photos/seed/workpress/300/300" alt="Workpress" fill className="object-contain" />
                </div>
                <h4 className="font-headline text-lg mb-2">Workpress International</h4>
                <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-4">Union Internationale</p>
                <div className="bg-background p-4 border border-white/5 font-mono text-[10px] text-muted-foreground">
                   REG N°: WP-KF-7521-INT
                </div>
                <p className="text-[10px] text-muted-foreground mt-6 leading-relaxed italic">
                  Garantissant un professionnalisme certifié aux normes internationales.
                </p>
              </div>
            </div>

            <div className="bg-card p-8 border border-white/5">
              <h3 className="text-sm font-headline tracking-[0.2em] uppercase mb-8 pb-4 border-b border-white/5">Partenaires</h3>
              <div className="grid grid-cols-2 gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                {partners.map(p => (
                   <div key={p.name} className="relative aspect-video">
                      <Image src={p.logo} alt={p.name} fill className="object-contain" />
                   </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
