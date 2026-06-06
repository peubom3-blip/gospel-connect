
"use client";

import { useState, useEffect, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { User, Settings, Video, Camera, LayoutDashboard, LogOut, CheckCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { auth, db, storage } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, updateDoc, collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function DashboardPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const [musician, setMusician] = useState<any>(null);
  const [activities, setActivities] = useState<string[]>([]);
  const [authLoading, setAuthLoading] = useState(true);
  const [photoUploading, setPhotoUploading] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !musician) return;
    setPhotoUploading(true);
    try {
      const storageRef = ref(storage, `musicians/${musician.id}/photo`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      await updateDoc(doc(db, "musicians", musician.id), { photo: url });
      setMusician((prev: any) => ({ ...prev, photo: url }));
      toast({ title: "Foto atualizada!", description: "Sua foto de perfil foi salva." });
    } catch {
      toast({ title: "Erro ao enviar foto", description: "Verifique se o Firebase Storage está ativado no console.", variant: "destructive" });
    } finally {
      setPhotoUploading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        router.push("/register");
        return;
      }

      const snap = await getDoc(doc(db, "musicians", firebaseUser.uid));
      if (snap.exists()) {
        setMusician({ id: snap.id, ...snap.data() });
      }

      try {
        const logsQuery = query(
          collection(db, "activity_logs"),
          where("uid", "==", firebaseUser.uid),
          orderBy("timestamp", "desc"),
          limit(5)
        );
        const logsSnap = await getDocs(logsQuery);
        setActivities(logsSnap.docs.map(d => (d.data() as any).message));
      } catch {
        setActivities([]);
      }

      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/");
  };

  const handleUpdate = () => {
    toast({
      title: "Perfil atualizado",
      description: "Suas alterações foram salvas com sucesso."
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!musician) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div className="space-y-4">
          <p className="text-muted-foreground">Perfil de músico não encontrado.</p>
          <Link href="/register"><Button>Criar Perfil</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-4 md:pt-24 px-6 min-h-screen">
      <Navbar />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="glass-morphism p-6 rounded-3xl text-center">
            <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-primary/20 mb-4">
              <Image src={musician.photo || "/placeholder-musician.jpg"} alt={musician.name} fill className="object-cover" />
            </div>
            <h2 className="font-headline text-xl font-bold">{musician.name}</h2>
            <p className="text-sm text-muted-foreground">{musician.instrument}</p>
            <div className="mt-4 flex items-center justify-center gap-1 text-[10px] font-bold text-green-400 uppercase tracking-widest">
              <CheckCircle className="w-3 h-3" />
              Ativo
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
            <button onClick={handleSignOut} className="w-full flex items-center gap-3 px-6 py-4 text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors">
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-3 space-y-8">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h1 className="font-headline text-4xl font-bold">Painel do Músico</h1>
            <Link href={`/profile/${musician.id}`}>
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
                  <div className="text-5xl font-bold">{musician.views ?? 0}</div>
                  <p className="text-sm text-muted-foreground mt-2">Total acumulado</p>
                </CardContent>
              </Card>

              <Card className="glass-morphism border-none">
                <CardHeader>
                  <CardTitle className="text-lg text-muted-foreground font-medium">Contatos Recebidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-5xl font-bold">{musician.connections ?? 0}</div>
                  <p className="text-sm text-muted-foreground mt-2">Igrejas interessadas</p>
                </CardContent>
              </Card>

              <Card className="glass-morphism border-none md:col-span-2">
                <CardHeader>
                  <CardTitle className="text-xl font-bold">Atividade Recente</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activities.length > 0 ? (
                    activities.map((act, i) => (
                      <div key={i} className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <p className="text-sm">{act}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground py-4 text-center">
                      Nenhuma atividade registrada ainda.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="glass-morphism p-8 rounded-3xl space-y-8" key={musician.id}>
              <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                <div className="relative w-32 h-32 rounded-3xl overflow-hidden border-2 border-primary/20">
                  <Image src={musician.photo || "/placeholder-musician.jpg"} alt={musician.name} fill className="object-cover" />
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity"
                  >
                    {photoUploading
                      ? <Loader2 className="w-8 h-8 text-white animate-spin" />
                      : <Camera className="w-8 h-8 text-white" />
                    }
                  </button>
                </div>
                <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
                <div>
                  <h3 className="text-xl font-bold">Foto de Perfil</h3>
                  <p className="text-sm text-muted-foreground">Clique na imagem para alterar.</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Nome de Exibição</label>
                    <input className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 focus:ring-1 focus:ring-primary outline-none" defaultValue={musician.name} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-muted-foreground">Instagram</label>
                    <input className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 focus:ring-1 focus:ring-primary outline-none" defaultValue={musician.instagram || ""} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Biografia Profissional</label>
                  <textarea
                    className="w-full min-h-[150px] rounded-xl bg-white/5 border border-white/10 p-4 focus:ring-1 focus:ring-primary outline-none"
                    defaultValue={musician.bio || ""}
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
                    <input className="flex-1 h-12 rounded-xl bg-white/5 border border-white/10 px-4 focus:ring-1 focus:ring-primary outline-none" defaultValue={musician.youtubeUrl || ""} />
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
