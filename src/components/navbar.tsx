
"use client";

import Link from "next/link";
import { Music, Search, User, Home } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";

const PUBLIC_ITEMS = [
  { name: "Início", href: "/", icon: Home },
  { name: "Buscar", href: "/search", icon: Search },
];

const PRIVATE_ITEMS = [
  { name: "Início", href: "/", icon: Home },
  { name: "Buscar", href: "/search", icon: Search },
  { name: "Painel", href: "/dashboard", icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setLoggedIn(!!user);
    });
    return () => unsubscribe();
  }, []);

  const navItems = loggedIn ? PRIVATE_ITEMS : PUBLIC_ITEMS;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:top-0 md:bottom-auto glass-morphism border-t md:border-t-0 md:border-b py-2 md:py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="hidden md:flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform">
            <Music className="w-6 h-6" />
          </div>
          <span className="font-headline text-2xl font-bold gradient-text">Gospel Connect</span>
        </Link>

        <div className="flex flex-1 md:flex-initial justify-around md:gap-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-2 text-xs md:text-sm font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
