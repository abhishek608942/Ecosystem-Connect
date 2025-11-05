

'use client';

import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase';
import { ChatProvider, useChat } from '@/hooks/useChat';
import ChatPanel from '@/components/chat/ChatPanel';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';


const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

function AppLayout({ children }: { children: React.ReactNode }) {
  const { isChatOpen } = useChat();
  const isMobile = useIsMobile();
  
  const mainContentVisible = isMobile ? !isChatOpen : true;

  return (
    <>
      <Header />
      <div className="flex flex-1 container mx-auto w-full">
        {/* The ChatPanel is no longer placed here */}
        <main className={cn("w-full px-4 py-8 flex flex-col", { 'hidden': isMobile && isChatOpen })}>
          {children}
        </main>
      </div>
      <Toaster />
      <footer className="bg-muted text-muted-foreground py-6 text-center">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Ecosystem Connect. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <FirebaseClientProvider>
          <ChatProvider>
            <AppLayout>{children}</AppLayout>
          </ChatProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
