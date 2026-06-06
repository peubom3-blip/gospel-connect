
"use client";

import { useState, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INSTRUMENTS, STATES, MUSICAL_STYLES } from "@/lib/constants";
import { Sparkles, Music, Camera, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { generateMusicianBio } from "@/ai/flows/musician-bio-generator-flow";
import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const [formData, setFormData] = useState({
    name: "",
    city: "",
    state: "",
    instrument: "",
    musicalStyle: "",
    whatsapp: "",
    instagram: "",
    youtubeUrl: "",
    experience: "",
    faithJourney: "",
    bio: "",
    email: "",
    password: "",
  });

  const handleGenerateAiBio = async () => {
    if (!formData.name || !formData.instrument || !formData.experience || !formData.faithJourney) {
      toast({
        title: "Campos incompletos",
        description: "Preencha Nome, Instrumento, Experiência e Jornada de Fé para gerar sua bio com IA.",
        variant: "destructive"
      });
      return;
    }

    setAiLoading(true);
    try {
      const result = await generateMusicianBio({
        name: formData.name,
        instrument: formData.instrument,
        experience: formData.experience,
        faithJourney: formData.faithJourney,
        musicalStyle: formData.musicalStyle || "Gospel Contemporâneo",
      });

      setFormData(prev => ({ ...prev, bio: result.biography }));
      toast({
        title: "Bio gerada com sucesso!",
        description: "Sua biografia profissional foi criada pela nossa IA."
      });
    } catch (error) {
      toast({
        title: "Erro ao gerar bio",
        description: "Não foi possível conectar com o serviço de IA agora.",
        variant: "destructive"
      });
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { getAuth, createUserWithEmailAndPassword, updateProfile } = await import("firebase/auth");
      const { getFirestore, doc, setDoc } = await import("firebase/firestore");
      const { auth, db } = await import("@/lib/firebase");

      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: formData.name });

      let photoUrl = "";
      if (photoFile) {
        const storageRef = ref(storage, `musicians/${user.uid}/photo`);
        await uploadBytes(storageRef, photoFile);
        photoUrl = await getDownloadURL(storageRef);
      }

      await setDoc(doc(db, "musicians", user.uid), {
        ...formData,
        uid: user.uid,
        photo: photoUrl,
        views: 0,
        connections: 0,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Perfil Criado!", description: "Seu perfil foi publicado com sucesso!" });
      router.push("/");
    } catch (error: any) {
      toast({ title: "Erro ao cadastrar", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-32 pt-4 md:pt-24 px-6 min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-4 text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Faça parte da <span className="gradient-text">Rede Gospel</span></h1>
          <p className="text-muted-foreground text-lg">Preencha seus dados para ser encontrado por igrejas e contratantes.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Section 1: Basic Info */}
          <section className="glass-morphism p-8 rounded-3xl space-y-6">
            <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-sm">1</span>
              Informações Básicas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Nome Completo</label>
                <Input
                  required
                  placeholder="Ex: Gabriel Silva"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Instrumento Principal</label>
                <Select required value={formData.instrument} onValueChange={val => setFormData({ ...formData, instrument: val })}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {INSTRUMENTS.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Cidade</label>
                <Input
                  required
                  placeholder="Ex: São Paulo"
                  value={formData.city}
                  onChange={e => setFormData({ ...formData, city: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Estado</label>
                <Select required value={formData.state} onValueChange={val => setFormData({ ...formData, state: val })}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-muted-foreground">Estilo Musical</label>
                <Select required value={formData.musicalStyle} onValueChange={val => setFormData({ ...formData, musicalStyle: val })}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Selecione seu estilo" />
                  </SelectTrigger>
                  <SelectContent>
                    {MUSICAL_STYLES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          {/* Section 2: Contact & Media */}
          <section className="glass-morphism p-8 rounded-3xl space-y-6">
            <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary text-sm">2</span>
              Contatos e Mídia
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">WhatsApp (com DDD)</label>
                <Input
                  required
                  placeholder="Ex: 11999999999"
                  value={formData.whatsapp}
                  onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Instagram (usuário)</label>
                <Input
                  placeholder="Ex: seu.perfil"
                  value={formData.instagram}
                  onChange={e => setFormData({ ...formData, instagram: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Link de Vídeo (YouTube)</label>
                <Input
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={formData.youtubeUrl}
                  onChange={e => setFormData({ ...formData, youtubeUrl: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>

              <div className="md:col-span-2 space-y-4 pt-4">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="relative w-24 h-24 rounded-2xl bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-muted-foreground hover:bg-white/10 transition-colors cursor-pointer overflow-hidden"
                  >
                    {photoPreview ? (
                      <Image src={photoPreview} alt="Preview" fill className="object-cover" unoptimized />
                    ) : (
                      <>
                        <Camera className="w-6 h-6 mb-1" />
                        <span className="text-[10px]">Foto</span>
                      </>
                    )}
                  </button>
                  <div className="text-sm text-muted-foreground">
                    <p className="font-bold text-foreground">Sua melhor foto</p>
                    <p>Recomendado: Vertical (4:5)</p>
                  </div>
                </div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoSelect}
                />
              </div>
            </div>
          </section>

          {/* Section 3: AI Bio Enhancer */}
          <section className="glass-morphism p-8 rounded-3xl space-y-6 border-primary/20 bg-primary/5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
                <Sparkles className="text-primary w-6 h-6" />
                AI Bio Enhancer
              </h2>
              <Button
                type="button"
                onClick={handleGenerateAiBio}
                disabled={aiLoading}
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              >
                {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                Gerar Bio com IA
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">Nossa inteligência artificial cria uma biografia profissional e inspiradora baseada nos seus dados.</p>

            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Sua Experiência Musical (Breve resumo)</label>
                <Textarea
                  placeholder="Anos tocando, bandas anteriores, ministérios que já passou..."
                  value={formData.experience}
                  onChange={e => setFormData({ ...formData, experience: e.target.value })}
                  className="bg-background/50 border-white/10 min-h-[100px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Sua Jornada de Fé</label>
                <Textarea
                  placeholder="Como sua música se conecta com sua fé?"
                  value={formData.faithJourney}
                  onChange={e => setFormData({ ...formData, faithJourney: e.target.value })}
                  className="bg-background/50 border-white/10 min-h-[100px]"
                />
              </div>

              <div className="space-y-2 pt-4">
                <label className="text-sm font-medium text-primary">Resultado da Bio</label>
                <Textarea
                  placeholder="Sua bio aparecerá aqui. Você pode editá-la manualmente se desejar."
                  value={formData.bio}
                  onChange={e => setFormData({ ...formData, bio: e.target.value })}
                  className="bg-background/80 border-primary/20 min-h-[150px] text-foreground"
                />
              </div>
            </div>
          </section>

          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">E-mail</label>
            <Input
              type="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-primary">Senha</label>
            <Input
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full h-16 text-xl font-bold rounded-2xl bg-gradient-to-r from-[#8E94FF] to-[#6BB5FF] hover:scale-[1.02] transition-transform">
            {loading ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Send className="w-6 h-6 mr-2" />}
            Publicar meu Perfil
          </Button>
        </form>
      </div>
    </div>
  );
}
