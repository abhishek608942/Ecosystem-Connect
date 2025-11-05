
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Menu,
  Rocket,
  LogOut,
  LogIn,
  Home,
  Users,
  Newspaper,
  LayoutDashboard,
  Flame,
  MessageSquare,
} from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useChat } from '@/hooks/useChat';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/startups-funding-pitch', label: 'PitchCircle', icon: Flame },
  { href: '/directory', label: 'Directory', icon: Users },
  { href: '/newsfeed', label: 'Newsfeed', icon: Newspaper },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export default function Header() {
  const pathname = usePathname();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const { toggleChat } = useChat();

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
    }
    router.push('/');
  };

  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Rocket className="h-7 w-7" />
          Ecosystem Connect
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-2 items-center">
          {navLinks.map((link) => (
            <Button key={link.href} variant={pathname === link.href ? 'default' : 'ghost'} asChild>
              <Link href={link.href}>
                <link.icon className="mr-2 h-4 w-4" />
                {link.label}
              </Link>
            </Button>
          ))}
           <Button variant="ghost" onClick={toggleChat}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Messages
            </Button>
          {!isUserLoading &&
            (user ? (
              <Button variant="outline" onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" /> Sign Out
              </Button>
            ) : (
              <Button asChild>
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" /> Login
                </Link>
              </Button>
            ))}
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-lg font-bold text-primary mb-4"
                >
                  <Rocket className="h-6 w-6" />
                  Ecosystem Connect
                </Link>
                {navLinks.map((link) => (
                  <Button
                    key={link.href}
                    variant={pathname === link.href ? 'default' : 'ghost'}
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href={link.href}>
                      <link.icon className="mr-2 h-4 w-4" />
                      {link.label}
                    </Link>
                  </Button>
                ))}
                 <Button variant="ghost" onClick={toggleChat} className="w-full justify-start">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Messages
                  </Button>
                 <div className="border-t pt-4 mt-4">
                  {!isUserLoading &&
                    (user ? (
                      <Button variant="outline" onClick={handleSignOut} className="w-full justify-start">
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                      </Button>
                    ) : (
                      <Button asChild className="w-full justify-start">
                        <Link href="/login">
                          <LogIn className="mr-2 h-4 w-4" /> Login
                        </Link>
                      </Button>
                    ))}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
