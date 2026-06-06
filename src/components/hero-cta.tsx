
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Music, LogIn } from "lucide-react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

export function HeroCTA() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <Link href="/search" className="w-full sm:w-auto">
        <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg gap-2">
          <Search className="w-5 h-5" />
          Encontrar Músicos
        </Button>
      </Link>

      {!loggedIn && (
        <>
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-primary/20 hover:bg-primary/5 text-primary gap-2">
              <Music className="w-5 h-5" />
              Cadastrar Perfil
            </Button>
          </Link>

          <Link href="/login" className="w-full sm:w-auto">
            <Button size="lg" variant="ghost" className="w-full sm:w-auto h-14 px-8 text-lg gap-2 hover:bg-white/5">
              <LogIn className="w-5 h-5" />
              Entrar
            </Button>
          </Link>
        </>
      )}
    </div>
  );
}
