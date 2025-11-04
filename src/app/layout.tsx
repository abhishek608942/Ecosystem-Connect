
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import { Toaster } from '@/components/ui/toaster';
import LeftSidebar from '@/components/layout/LeftSidebar';
import { FirebaseClientProvider } from '@/firebase';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Ecosystem Connect',
  description: 'Connecting innovators, investors, and experts.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}>
        <FirebaseClientProvider>
          <Header />
          <div className="flex flex-1 container mx-auto w-full">
            <LeftSidebar />
            <main className="w-full md:min-w-[555px] md:max-w-[580px] flex-shrink-0 px-4 py-8 flex flex-col">
              {children}
            </main>
          </div>
          <Toaster />
          <footer className="bg-muted text-muted-foreground py-6 text-center">
            <div className="container mx-auto px-4">
              <p>&copy; {new Date().getFullYear()} Ecosystem Connect. All rights reserved.</p>
            </div>
          </footer>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
