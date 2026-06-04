
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Music, Search, Users, Sparkles } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="pb-24 md:pt-20">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1501612722-29828594458d?auto=format&fit=crop&q=80&w=1200"
            alt="Worship Concert"
            fill
            className="object-cover opacity-30 scale-110"
            priority
            data-ai-hint="concert worship"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-4xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span>A plataforma nº 1 para Músicos Gospel</span>
          </div>
          
          <h1 className="font-headline text-5xl md:text-8xl font-bold leading-tight md:leading-none">
            A música certa para <br />
            <span className="gradient-text">o momento sagrado.</span>
          </h1>
          
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto">
            Conectamos guitarristas, vocalistas e ministros do louvor a igrejas e organizadores de eventos em todo o Brasil.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/search" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg gap-2">
                <Search className="w-5 h-5" />
                Encontrar Músicos
              </Button>
            </Link>
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-primary/20 hover:bg-primary/5 text-primary gap-2">
                <Music className="w-5 h-5" />
                Cadastrar Perfil
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-4xl md:text-6xl font-bold">Como Funciona</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Tornamos a conexão entre talentos e ministérios simples e eficiente.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Crie seu Perfil",
              desc: "Músicos cadastram suas habilidades, vídeos do YouTube e bio otimizada por IA.",
              icon: UserIcon,
              color: "bg-[#8E94FF]"
            },
            {
              title: "Busque Talentos",
              desc: "Igrejas filtram músicos por instrumento, cidade e estilo musical.",
              icon: Search,
              color: "bg-[#6BB5FF]"
            },
            {
              title: "Conecte-se",
              desc: "Entre em contato direto via WhatsApp e feche as datas do seu evento.",
              icon: MessageIcon,
              color: "bg-[#8E94FF]"
            }
          ].map((step, i) => (
            <div key={i} className="glass-morphism p-8 rounded-3xl relative overflow-hidden group">
              <div className={`w-12 h-12 rounded-2xl ${step.color} flex items-center justify-center text-background mb-6 group-hover:scale-110 transition-transform`}>
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="font-headline text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function MessageIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
