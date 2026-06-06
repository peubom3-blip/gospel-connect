
"use client";

import { Musician } from "@/types/musician";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, MessageCircle, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface MusicianCardProps {
  musician: Musician;
}

export function MusicianCard({ musician }: MusicianCardProps) {
  const handleWhatsApp = () => {
    const url = `https://wa.me/${musician.whatsapp}?text=Olá ${musician.name}, vi seu perfil no Gospel Connect e gostaria de conversar sobre uma oportunidade.`;
    window.open(url, "_blank");
  };

  return (
    <Card className="overflow-hidden group border-none glass-morphism transition-all duration-300 hover:-translate-y-2">
      <div className="relative h-64 w-full">
        <Image
          src={musician.photo || "https://picsum.photos/400/300"}
          alt={musician.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-block px-2 py-1 rounded-full bg-primary/20 backdrop-blur-md text-primary text-[10px] uppercase tracking-wider font-bold mb-1 border border-primary/20">
            {musician.instrument}
          </span>
          <h3 className="font-headline text-2xl font-bold text-white leading-none">
            {musician.name}
          </h3>
        </div>
      </div>
      <CardContent className="pt-4 pb-2">
        <div className="flex items-center gap-1 text-muted-foreground text-sm">
          <MapPin className="w-4 h-4 text-secondary" />
          <span>{musician.city}, {musician.state}</span>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 pt-2">
        <Link href={`/profile/${musician.id}`} className="flex-1">
          <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 gap-2">
            <ExternalLink className="w-4 h-4" />
            Perfil
          </Button>
        </Link>
        <Button onClick={handleWhatsApp} className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white gap-2">
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </Button>
      </CardFooter>
    </Card>
  );
}
