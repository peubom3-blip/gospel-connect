
"use client";

import { useState, useMemo, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { MusicianCard } from "@/components/musician-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search as SearchIcon, FilterX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [instrument, setInstrument] = useState("all");
  const [state, setState] = useState("all");
  const [musicians, setMusicians] = useState<any[]>([]);

  useEffect(() => {
    const fetchMusicians = async () => {
      const { getFirestore, collection, getDocs } = await import("firebase/firestore");
      const { getApps } = await import("firebase/app");
      const app = getApps()[0];
      const db = getFirestore(app);
      const snapshot = await getDocs(collection(db, "musicians"));
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMusicians(data);
    };
    fetchMusicians();
  }, []);

  const filteredMusicians = useMemo(() => {
    return musicians.filter((m) => {
      const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.city.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesInstrument = instrument === "all" || m.instrument === instrument;
      const matchesState = state === "all" || m.state === state;
      return matchesSearch && matchesInstrument && matchesState;
    });
  }, [searchTerm, instrument, state]);

  const resetFilters = () => {
    setSearchTerm("");
    setInstrument("all");
    setState("all");
  };

  return (
    <div className="pb-24 pt-4 md:pt-24 px-6 min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto space-y-10">
        <header className="space-y-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Encontre o <span className="gradient-text">talento perfeito</span></h1>
          <p className="text-muted-foreground">Filtre por instrumento, localização ou nome para encontrar seu próximo colaborador.</p>
        </header>

        {/* Filters */}
        <section className="glass-morphism p-6 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-4 sticky top-4 md:top-24 z-30 shadow-xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou cidade..."
              className="pl-10 bg-white/5 border-white/10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Select value={instrument} onValueChange={setInstrument}>
            <SelectTrigger className="bg-white/5 border-white/10">
              <SelectValue placeholder="Instrumento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Instrumentos</SelectItem>
              {["Violão", "Guitarra", "Teclado", "Bateria", "Baixo", "Voz"].map((inst) => (
                <SelectItem key={inst} value={inst}>{inst}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={state} onValueChange={setState}>
            <SelectTrigger className="bg-white/5 border-white/10">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos Estados</SelectItem>
              {["SP", "RJ", "MG", "RS", "PR", "SC", "BA", "GO"].map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="ghost" className="gap-2 text-muted-foreground" onClick={resetFilters}>
            <FilterX className="w-4 h-4" />
            Limpar Filtros
          </Button>
        </section>

        {/* Results */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMusicians.length > 0 ? (
            filteredMusicians.map((musician) => (
              <MusicianCard key={musician.id} musician={musician} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center space-y-4">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                <SearchIcon className="w-10 h-10" />
              </div>
              <h3 className="font-headline text-2xl font-bold">Nenhum músico encontrado</h3>
              <p className="text-muted-foreground">Tente ajustar seus filtros ou termos de busca.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
