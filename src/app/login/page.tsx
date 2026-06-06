
"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Loader2, LogIn, Music } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (error: any) {
      const msg =
        error.code === "auth/invalid-credential" || error.code === "auth/wrong-password"
          ? "E-mail ou senha incorretos."
          : error.code === "auth/user-not-found"
          ? "Nenhuma conta encontrada com este e-mail."
          : error.code === "auth/too-many-requests"
          ? "Muitas tentativas. Tente novamente mais tarde."
          : error.message;
      toast({ title: "Erro ao entrar", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-4 md:pt-0">
      <Navbar />

      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto">
            <Music className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="font-headline text-4xl font-bold">Bem-vindo de volta</h1>
          <p className="text-muted-foreground">Entre com sua conta Gospel Connect</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-morphism p-8 rounded-3xl space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">E-mail</label>
            <Input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/5 border-white/10 h-12"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Senha</label>
            <Input
              type="password"
              placeholder="Sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-white/5 border-white/10 h-12"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-14 text-lg font-bold rounded-2xl bg-gradient-to-r from-[#8E94FF] to-[#6BB5FF] hover:scale-[1.02] transition-transform"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <LogIn className="w-5 h-5 mr-2" />}
            Entrar
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Ainda não tem conta?{" "}
          <Link href="/register" className="text-primary hover:underline font-medium">
            Cadastrar Perfil
          </Link>
        </p>
      </div>
    </div>
  );
}
