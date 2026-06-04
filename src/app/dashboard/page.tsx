
"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { User, Settings, Video, Camera, LayoutDashboard, LogOut, CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function DashboardPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock current user data
  const user = {
    name: "Gabriel Silva",
    instrument: "Guitarrista",
    photo: "https://picsum.photos/seed/101/400/500",
    status: "Ativo",
    views: 154,
    connections: 12
  };

  const handleUpdate = () => {
    toast({
      title: "Perfil atualizado",
      description: "Suas alterações foram salvas com sucesso."
    });
  };

  return (
    <div className="pb-24 pt-4 md:pt-24 px-6 min-h-screen">
      <Navbar />
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="glass-morphism p-6 rounded-3xl text-center">
            <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-primary/20 mb-4">
              <Image src={user.photo} alt={user.name} fill className="object-cover" />
            </div>
            <h2 className="font-headline text-xl font-bold">{user.name}</h2>
            <p className="text-sm text-muted-foreground">{user.instrument}</p>
            <div className="mt-4 flex items-center justify-center gap-1 text-[10px] font-bold text-green-400 uppercase tracking-widest">
              <CheckCircle className="w-3 h-3" />
              {user.status}
            </div>
          </div>

          <div className="glass-morphism rounded-3xl overflow-hidden">
            {[
              { id: "overview", label: "Visão Geral", icon: LayoutDashboard },
              { id: "profile", label: "Editar Perfil", icon: User },
              { id: "media", label: "Mídias & Vídeos", icon: Video },
              { id: "settings", label: "Configurações", icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${
                  activeTab === item.id ? "bg-primary text-primary-foreground" : "hover:bg-white/5"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
            <button className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors">
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-3 space-y-8">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="font-headline text-4xl font-bold">Painel do Músico</h1>
            <Link href="/profile/1">
              <Button variant="outline" className="border-white/10">Ver Perfil Público</Button>
            </Link>
          </header>

          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="glass-morphism border-none">
                <CardHeader>
                  <CardTitle className="text-lg text-muted-foreground font-medium">Visualizações do Perfil</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold">{user.views}</div>
                  <p className="text-sm text-green-400 mt-2">+12% esta semana</p>
                </CardContent>
              </Card>

              <Card className="glass-morphism border-none">
                <CardHeader>
                  <CardTitle className="text-lg text-muted-foreground font-medium">Contatos Recebidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold">{user.connections}</div>
                  <p className="text-sm text-muted-foreground mt-2">Igrejas interessadas</p>
                </CardContent>
              </Card>

              <Card className="glass-morphism border-none md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">Atividade Recente</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Igreja Batista Central clicou em seu WhatsApp",
                    "Ministério Saravah visualizou seu vídeo",
                    "Seu perfil apareceu em 45 novas buscas"
                  ].map((act, i) => (
                    <div key={i} className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <p className="text-sm">{act}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="glass-morphism p-8 rounded-3xl space-y-8">
              <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-2 border-primary/20">
                  <Image src={user.photo} alt={user.name} fill className="object-cover" />
                  <button className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
                    <Camera className="w-8 h-8 text-white" />
                  </button>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Foto de Perfil</h3>
                  <p className="text-sm text-muted-foreground">Clique na imagem para alterar.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Nome de Exibição</label>
                    <input className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 focus:ring-1 focus:ring-primary outline-none" defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Instagram</label>
                    <input className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 focus:ring-1 focus:ring-primary outline-none" defaultValue="@gabriel.guitar" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Biografia Profissional</label>
                  <textarea 
                    className="w-full min-h-[150px] rounded-xl bg-white/5 border border-white/10 p-4 focus:ring-1 focus:ring-primary outline-none" 
                    defaultValue="Músico experiente em busca de servir ao Reino através da excelência técnica."
                  />
                </div>

                <Button onClick={handleUpdate} className="w-full h-14 bg-primary text-primary-foreground font-bold rounded-xl">Salvar Alterações</Button>
              </div>
            </div>
          )}

          {activeTab === "media" && (
            <div className="glass-morphism p-8 rounded-3xl space-y-6">
              <h2 className="font-headline text-2xl font-bold">Mídias em Destaque</h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Link do Vídeo do YouTube</label>
                  <div className="flex gap-2">
                    <input className="flex-1 h-12 rounded-xl bg-white/5 border border-white/10 px-4 focus:ring-1 focus:ring-primary outline-none" defaultValue="https://youtube.com/watch?v=123" />
                    <Button onClick={handleUpdate} className="h-12 bg-secondary text-secondary-foreground">Atualizar</Button>
                  </div>
                </div>
                
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black/50 border border-white/5 flex items-center justify-center">
                  <Video className="w-12 h-12 text-muted-foreground" />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
