import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/Header';


export const metadata: Metadata = {
  title: 'AMC Hall Booker',
  description: 'Book Amdavad Municipal Corporation halls with ease.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <footer className="bg-card shadow-inner mt-auto py-4">
            <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
                COPYRIGHT BY GANDHINAGAR MUNICIPAL CORPORATION 2025
            </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}
