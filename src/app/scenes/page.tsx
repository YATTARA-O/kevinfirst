import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Scenes() {
  const venues = [
    { name: "Bataclan", city: "Paris, France", img: PlaceHolderImages.find(i => i.id === "event-bataclan")?.imageUrl },
    { name: "Folies Bergère", city: "Paris, France", img: "https://picsum.photos/seed/folies/800/1200" },
    { name: "Casino de Paris", city: "Paris, France", img: PlaceHolderImages.find(i => i.id === "event-casino")?.imageUrl },
    { name: "Zénith de Paris", city: "Paris, France", img: PlaceHolderImages.find(i => i.id === "event-zenith")?.imageUrl },
    { name: "Dôme de Charleroi", city: "Charleroi, Belgique", img: "https://picsum.photos/seed/dome/800/1200" },
    { name: "New Morning", city: "Paris, France", img: "https://picsum.photos/seed/newmorning/800/1200" },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <h1 className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm">Le Prestige des Lieux</h1>
          <h2 className="text-5xl md:text-7xl font-headline tracking-tighter">GRANDES <span className="gold-text-gradient">SCÈNES</span></h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {venues.map((venue, idx) => (
            <div key={idx} className="group relative overflow-hidden bg-card">
              <div className="aspect-[2/3] relative">
                <Image 
                  src={venue.img || ""} 
                  alt={venue.name} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                   <h3 className="text-2xl font-headline mb-2">{venue.name}</h3>
                   <p className="text-primary text-xs uppercase tracking-widest font-bold">{venue.city}</p>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center bg-background/80 border border-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-primary font-bold text-lg">0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-32 py-24 border-t border-white/5">
           <div className="grid lg:grid-cols-2 gap-20">
             <div>
               <h3 className="text-3xl font-headline mb-8 gold-text-gradient italic">Un Cadre d'Excellence</h3>
               <p className="text-muted-foreground font-light leading-relaxed mb-6">
                 Kevin First a foulé les planches des institutions les plus prestigieuses. De l'ambiance intimiste du New Morning à l'immensité du Zénith, il adapte son aura à chaque configuration scénique.
               </p>
               <div className="grid grid-cols-2 gap-8 mt-12">
                 <div className="text-center p-8 bg-card border border-white/5">
                   <p className="text-3xl font-headline text-primary mb-2">10k+</p>
                   <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Places Assises Max</p>
                 </div>
                 <div className="text-center p-8 bg-card border border-white/5">
                   <p className="text-3xl font-headline text-primary mb-2">6</p>
                   <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Salles Mythiques</p>
                 </div>
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="h-64 relative bg-card overflow-hidden">
                  <Image src="https://picsum.photos/seed/gall1/400/400" alt="Gallery 1" fill className="object-cover" />
                </div>
                <div className="h-64 relative bg-card overflow-hidden mt-8">
                  <Image src="https://picsum.photos/seed/gall2/400/400" alt="Gallery 2" fill className="object-cover" />
                </div>
                <div className="h-64 relative bg-card overflow-hidden -mt-8">
                  <Image src="https://picsum.photos/seed/gall3/400/400" alt="Gallery 3" fill className="object-cover" />
                </div>
                <div className="h-64 relative bg-card overflow-hidden">
                  <Image src="https://picsum.photos/seed/gall4/400/400" alt="Gallery 4" fill className="object-cover" />
                </div>
             </div>
           </div>
        </section>
      </div>
    </div>
  );
}
