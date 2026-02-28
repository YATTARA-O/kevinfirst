import HeroSlideshow from "@/components/HeroSlideshow";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function Home() {
  const stats = [
    { label: "Années d'Expérience", value: "10+" },
    { label: "Pays Visités", value: "15" },
    { label: "Événements Animés", value: "500+" },
    { label: "Spectateurs Cumulés", value: "1M+" },
  ];

  const logos = [
    { name: "Bataclan", src: "https://picsum.photos/seed/logo1/200/100" },
    { name: "Folies Bergère", src: "https://picsum.photos/seed/logo2/200/100" },
    { name: "Casino de Paris", src: "https://picsum.photos/seed/logo3/200/100" },
    { name: "Zenith", src: "https://picsum.photos/seed/logo4/200/100" },
  ];

  return (
    <div className="flex flex-col w-full">
      <HeroSlideshow />

      {/* Signature Section */}
      <section className="py-24 bg-background border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-headline mb-8 leading-tight">
            L'Élégance de la <span className="gold-text-gradient italic">Présentation</span>,<br />
            Le Dynamisme de l'Instant.
          </h2>
          <p className="max-w-3xl mx-auto text-muted-foreground text-lg mb-12 font-light leading-relaxed">
            Kevin First incarne le Maître de Cérémonie international de nouvelle génération. 
            Alliant prestige institutionnel et énergie culturelle, il transforme chaque événement 
            en une expérience mémorable sur les plus grandes scènes européennes.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {logos.map((logo) => (
              <div key={logo.name} className="relative w-32 h-16">
                <Image src={logo.src} alt={logo.name} fill className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center group">
                <p className="text-5xl font-headline gold-text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Teaser */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative group overflow-hidden">
             <div className="portrait-frame">
               <Image 
                src={PlaceHolderImages.find(img => img.id === "profile-portrait")?.imageUrl || ""} 
                alt="Kevin First Portrait" 
                width={500} 
                height={750} 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
               />
             </div>
          </div>
          <div>
            <h3 className="text-primary font-headline tracking-widest uppercase mb-4 text-sm">Vision & Mission</h3>
            <h2 className="text-4xl md:text-5xl font-headline mb-8 tracking-tighter">UNE PRÉSENCE <br/><span className="italic">INSTITUTIONNELLE</span></h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed font-light">
              Du Palais de la Présidence aux scènes mythiques du Zenith, Kevin First déploie une expertise multiforme. 
              Son engagement pour le rayonnement culturel et son professionnalisme rigoureux font de lui le partenaire 
              privilégié des plus grands événements internationaux.
            </p>
            <div className="space-y-4">
               {["Élégance Protocolaire", "Énergie Scénique", "Expertise Médiatique", "Vision Internationale"].map(item => (
                 <div key={item} className="flex items-center space-x-4 border-l-2 border-primary pl-6 py-2">
                   <span className="font-headline tracking-widest text-sm">{item}</span>
                 </div>
               ))}
            </div>
            <a href="/about" className="inline-block mt-12 text-sm font-bold uppercase tracking-[0.3em] border-b-2 border-primary pb-2 hover:text-primary transition-all">
              Découvrir le parcours
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
