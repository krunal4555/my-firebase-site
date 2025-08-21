
"use client";

import Link from 'next/link';
import { Building2, Lightbulb, UserCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 text-xl font-headline font-bold text-primary hover:text-primary/90 transition-colors">
          <div className="bg-primary text-primary-foreground p-2 rounded-md">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg leading-tight">GMC</span>
            <span className="text-xs font-normal tracking-widest text-muted-foreground leading-tight">CORPORATION</span>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
            <Link href="/ai-suggestion" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <Lightbulb className="w-4 h-4" />
                <span>AI Suggestion</span>
            </Link>
             <Link href="/login" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <UserCircle className="w-4 h-4" />
                <span>Login</span>
            </Link>
        </nav>
      </div>
    </header>
  );
}
