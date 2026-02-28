import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-card pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <Link href="/" className="text-3xl font-headline font-bold gold-text-gradient tracking-tighter mb-8 block">
              KEVIN FIRST
            </Link>
            <p className="text-muted-foreground font-light leading-relaxed max-w-sm">
              Maître de Cérémonie international & Consultant en Communication. 
              Le partenaire de vos événements d'exception.
            </p>
          </div>
          <div>
            <h4 className="font-headline text-primary text-sm uppercase tracking-[0.2em] mb-8">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-white transition-colors">Profil</Link></li>
              <li><Link href="/experience" className="text-sm text-muted-foreground hover:text-white transition-colors">Expérience</Link></li>
              <li><Link href="/presse" className="text-sm text-muted-foreground hover:text-white transition-colors">Presse</Link></li>
              <li><Link href="/booking" className="text-sm text-muted-foreground hover:text-white transition-colors">Billetterie</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-headline text-primary text-sm uppercase tracking-[0.2em] mb-8">Contact</h4>
            <ul className="space-y-4">
              <li className="text-sm text-muted-foreground italic">contact@kevinfirst.com</li>
              <li className="text-sm text-muted-foreground">+33 7 52 52 32 75</li>
              <li className="text-sm text-muted-foreground">Paris, France</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
            © 2024 Kevin First Prestige Hub. Site créé par <span className="text-primary">Yattara Ousmane</span>.
          </p>
          <div className="flex space-x-8">
            <Link href="/mentions-legales" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-white">Mentions Légales</Link>
            <Link href="/cgv" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-white">CGV Billetterie</Link>
            <Link href="/rgpd" className="text-[10px] uppercase tracking-widest text-muted-foreground hover:text-white">RGPD</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
