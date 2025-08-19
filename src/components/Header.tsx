"use client";

import Link from 'next/link';
import { Building2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-center items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold text-accent-foreground/80 hover:text-accent-foreground transition-colors">
          <Building2 className="text-primary" />
          <span>Hall Booking System</span>
        </Link>
      </div>
    </header>
  );
}
