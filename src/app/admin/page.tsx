import { Users, Ticket, TrendingUp, ShieldCheck } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Ventes Totales", value: "24,500 €", icon: TrendingUp },
    { label: "Billets Vendus", value: "342", icon: Ticket },
    { label: "Check-ins", value: "156", icon: ShieldCheck },
    { label: "Clients", value: "298", icon: Users },
  ];

  const recentTickets = [
    { id: "TK-9482", buyer: "Jean Dupont", event: "Gala Prestige", date: "2024-05-12", status: "Payé" },
    { id: "TK-9483", buyer: "Marie Curie", event: "Festival Nimba", date: "2024-05-12", status: "En attente" },
    { id: "TK-9484", buyer: "Albert Einstein", event: "Gala Prestige", date: "2024-05-11", status: "Payé" },
    { id: "TK-9485", buyer: "Nicola Tesla", event: "Festival Nimba", date: "2024-05-11", status: "Utilisé" },
  ];

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-primary font-headline tracking-[0.3em] uppercase mb-4 text-sm">Gestion Backend</h1>
            <h2 className="text-4xl md:text-5xl font-headline tracking-tighter">ADMIN <span className="gold-text-gradient">DASHBOARD</span></h2>
          </div>
          <div className="flex space-x-4">
            <a href="/admin/scanner" className="bg-white/5 border border-white/10 px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
              Scanner Entrée
            </a>
            <button className="bg-gold-gradient text-background px-6 py-3 text-xs font-bold uppercase tracking-widest">
              Exporter CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-card border border-white/5 p-8 flex items-center space-x-6">
              <div className="bg-primary/10 p-4 rounded-full text-primary">
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-2xl font-headline text-white">{stat.value}</p>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 bg-card border border-white/5 overflow-hidden">
             <div className="p-6 border-b border-white/5 flex justify-between items-center">
               <h3 className="font-headline tracking-widest text-sm uppercase">Billets Récents</h3>
               <button className="text-[10px] uppercase tracking-widest text-primary hover:underline">Voir tout</button>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-background/50">
                    <tr className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      <th className="p-6">ID</th>
                      <th className="p-6">Acheteur</th>
                      <th className="p-6">Événement</th>
                      <th className="p-6">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {recentTickets.map((ticket) => (
                      <tr key={ticket.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-6 text-xs font-mono">{ticket.id}</td>
                        <td className="p-6 text-xs">{ticket.buyer}</td>
                        <td className="p-6 text-xs">{ticket.event}</td>
                        <td className="p-6">
                          <span className={`px-3 py-1 text-[8px] font-bold uppercase tracking-widest ${
                            ticket.status === 'Payé' ? 'bg-green-500/10 text-green-500' : 
                            ticket.status === 'Utilisé' ? 'bg-blue-500/10 text-blue-500' : 
                            'bg-yellow-500/10 text-yellow-500'
                          }`}>
                            {ticket.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
           </div>
           
           <div className="bg-card border border-white/5 p-6">
              <h3 className="font-headline tracking-widest text-sm uppercase mb-8 pb-6 border-b border-white/5">Actions Comptables</h3>
              <div className="space-y-4">
                 <button className="w-full text-left p-4 bg-background border border-white/5 hover:border-primary transition-all group">
                   <p className="text-xs font-bold uppercase tracking-widest group-hover:text-primary transition-colors">Journal des Ventes</p>
                   <p className="text-[10px] text-muted-foreground italic mt-1">Export CSV mensuel</p>
                 </button>
                 <button className="w-full text-left p-4 bg-background border border-white/5 hover:border-primary transition-all group">
                   <p className="text-xs font-bold uppercase tracking-widest group-hover:text-primary transition-colors">Export FEC Simplifié</p>
                   <p className="text-[10px] text-muted-foreground italic mt-1">Conforme DGFiP</p>
                 </button>
                 <button className="w-full text-left p-4 bg-background border border-white/5 hover:border-primary transition-all group">
                   <p className="text-xs font-bold uppercase tracking-widest group-hover:text-primary transition-colors">Rapport TVA</p>
                   <p className="text-[10px] text-muted-foreground italic mt-1">Calcul automatique 20%</p>
                 </button>
              </div>
              <div className="mt-12 p-6 bg-primary/5 border border-primary/20">
                <p className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold mb-4">Système Archivage</p>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Toutes les factures sont archivées cryptographiquement pour une durée légale de 10 ans.
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
