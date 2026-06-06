
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { MapPin, MessageCircle, Instagram, Youtube, ArrowLeft, Music } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, addDoc, collection, increment, serverTimestamp } from "firebase/firestore";

export default function ProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const [musician, setMusician] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndTrack = async () => {
      const snap = await getDoc(doc(db, "musicians", id));
      if (snap.exists()) {
        setMusician({ id: snap.id, ...snap.data() });

        // Etapa 1.3 — incrementar visualizações e registrar atividade
        await updateDoc(doc(db, "musicians", id), { views: increment(1) });
        await addDoc(collection(db, "activity_logs"), {
          uid: id,
          type: "profile_view",
          message: "Alguém visualizou seu perfil",
          timestamp: serverTimestamp(),
        });
      }
      setLoading(false);
    };
    fetchAndTrack();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Carregando...</div>;
  if (!musician) return notFound();

  const handleWhatsApp = async () => {
    // Etapa 1.3 — incrementar contatos e registrar atividade
    await updateDoc(doc(db, "musicians", musician.id), { connections: increment(1) });
    await addDoc(collection(db, "activity_logs"), {
      uid: musician.id,
      type: "whatsapp_click",
      message: "Alguém clicou em seu WhatsApp",
      timestamp: serverTimestamp(),
    });
    const url = `https://wa.me/${musician.whatsapp}?text=Olá ${musician.name}, vi seu perfil no Gospel Connect e gostaria de conversar sobre uma oportunidade.`;
    window.open(url, "_blank");
  };

  return (
    <div className="pb-24 min-h-screen">
      <Navbar />

      {/* Header / Backdrop */}
      <div className="relative h-[40vh] w-full">
        <Image
          src={musician.photo || "https://picsum.photos/400/300"}
          alt={musician.name}
          fill
          className="object-cover opacity-50 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 to-background" />
        <Link href="/search" className="absolute top-8 left-6 md:top-24">
          <Button variant="outline" className="glass-morphism border-none text-white gap-2">
            <ArrowLeft className="w-4 h-4" />
            Voltar para busca
          </Button>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-8 items-end md:items-center">
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-3xl overflow-hidden border-4 border-background shadow-2xl">
            <Image
              src={musician.photo || "https://picsum.photos/400/300"}
              alt={musician.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 space-y-2 pb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold border border-primary/20">
              <Music className="w-4 h-4" />
              {musician.instrument}
            </div>
            <h1 className="font-headline text-5xl md:text-7xl font-bold">{musician.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground text-lg">
              <MapPin className="w-5 h-5 text-secondary" />
              <span>{musician.city}, {musician.state}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-12">
            <section className="space-y-4">
              <h2 className="font-headline text-3xl font-bold">Biografia</h2>
              <div className="glass-morphism p-8 rounded-3xl text-muted-foreground leading-relaxed text-lg">
                {musician.bio}
              </div>
            </section>

            {musician.youtubeId && (
              <section className="space-y-4">
                <h2 className="font-headline text-3xl font-bold flex items-center gap-2">
                  <Youtube className="text-red-500" />
                  Performance em Vídeo
                </h2>
                <div className="aspect-video w-full rounded-3xl overflow-hidden glass-morphism">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${musician.youtubeId}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar / Contact */}
          <div className="space-y-6">
            <div className="glass-morphism p-8 rounded-3xl sticky top-24 space-y-6">
              <h3 className="font-headline text-2xl font-bold">Contatos</h3>

              <div className="space-y-4">
                <Button onClick={handleWhatsApp} className="w-full h-14 bg-[#25D366] hover:bg-[#128C7E] text-white text-lg gap-3 rounded-2xl">
                  <MessageCircle className="w-6 h-6" />
                  Chamar no WhatsApp
                </Button>

                <Button variant="outline" className="w-full h-14 border-white/10 hover:bg-white/5 text-lg gap-3 rounded-2xl" asChild>
                  <a href={`https://instagram.com/${musician.instagram}`} target="_blank" rel="noopener noreferrer">
                    <Instagram className="w-6 h-6 text-pink-500" />
                    Instagram
                  </a>
                </Button>
              </div>

              <div className="pt-6 border-t border-white/5">
                <p className="text-xs text-muted-foreground text-center">
                  Diga que viu no <strong>Gospel Connect</strong>!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
