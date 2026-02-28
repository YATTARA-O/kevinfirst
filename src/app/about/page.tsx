import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="sticky top-32">
            <div className="portrait-frame">
              <Image 
                src={PlaceHolderImages.find(img => img.id === "profile-portrait")?.imageUrl || ""} 
                alt="Kevin First Portrait" 
                width={600} 
                height={900} 
                className="object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm">Biographie Officielle</h1>
            <h2 className="text-5xl md:text-7xl font-headline mb-12 tracking-tighter">KEVIN <span className="gold-text-gradient">FIRST</span></h2>
            
            <div className="prose prose-invert prose-lg max-w-none">
              <section className="mb-12">
                <h3 className="text-2xl font-headline mb-6 gold-text-gradient">PRÉSENTATION</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Kevin First est un Maître de Cérémonie international reconnu pour son élégance, sa maîtrise protocolaire et son énergie scénique. Basé à Paris, il intervient sur les plus grandes scènes européennes pour des festivals, concerts live, galas de prestige et événements institutionnels.
                </p>
              </section>

              <section className="mb-12">
                <h3 className="text-2xl font-headline mb-6 gold-text-gradient">PARCOURS ACADÉMIQUE</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Diplômé en communication stratégique et relations presse, son parcours académique solide lui confère une vision 360° de l'événementiel. Cette expertise lui permet de conseiller ses partenaires au-delà de la simple prestation de scène.
                </p>
              </section>

              <section className="mb-12">
                <h3 className="text-2xl font-headline mb-6 gold-text-gradient">VISION & ENGAGEMENT</h3>
                <p className="text-muted-foreground font-light leading-relaxed mb-6">
                  Ambassadeur culturel engagé, il incarne le dynamisme afro-européen. Sa mission est de créer des ponts entre les cultures à travers des événements d'envergure internationale.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-card p-6 border border-white/5">
                    <h4 className="font-headline text-primary mb-2 text-sm uppercase tracking-widest">Identité</h4>
                    <p className="text-xs text-muted-foreground">Excellence & Authenticité</p>
                  </div>
                  <div className="bg-card p-6 border border-white/5">
                    <h4 className="font-headline text-primary mb-2 text-sm uppercase tracking-widest">Ambition</h4>
                    <p className="text-xs text-muted-foreground">Rayonnement Global</p>
                  </div>
                </div>
              </section>
            </div>

            <div className="mt-12 py-10 border-t border-white/10">
               <h3 className="text-xl font-headline mb-8 tracking-widest uppercase">VALEURS</h3>
               <ul className="space-y-4">
                 {["Professionnalisme institutionnel", "Rigueur protocolaire", "Passion culturelle", "Éloquence internationale"].map(val => (
                   <li key={val} className="flex items-center space-x-4">
                     <div className="w-2 h-2 rounded-full bg-primary" />
                     <span className="text-muted-foreground font-light tracking-wide">{val}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
