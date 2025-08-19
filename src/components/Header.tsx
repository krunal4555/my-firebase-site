"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, LogIn, LogOut, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check for auth token in localStorage on mount
    const token = localStorage.getItem('amc-hall-token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('amc-hall-token');
    setIsLoggedIn(false);
    router.push('/');
  };

  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-headline font-bold text-accent-foreground/80 hover:text-accent-foreground transition-colors">
          <Building2 className="text-primary" />
          <span>AMC Hall Booker</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Book a Hall
          </Link>
          <Link href="/ai-suggestion" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            AI Suggestions
          </Link>
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <UserCircle className="text-accent" />
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut />
                Logout
              </Button>
            </div>
          ) : (
            <Button asChild variant="default" size="sm">
              <Link href="/login">
                <LogIn />
                Login
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
