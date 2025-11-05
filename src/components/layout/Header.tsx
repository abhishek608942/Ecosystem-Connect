'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
  Search,
  User as UserIcon,
  ChevronDown,
  Settings,
  HelpCircle,
  Database,
} from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useFirestore } from '@/firebase';
import { seedDatabase } from '@/lib/seed';
import { useToast } from '@/hooks/use-toast';

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/startups-funding-pitch', label: 'PitchCircle', icon: Flame },
  { href: '/directory', label: 'Directory', icon: Users },
  { href: '/newsfeed', label: 'Newsfeed', icon: Newspaper },
];

export default function Header() {
  const pathname = usePathname();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSignOut = async () => {
    if (auth) {
      await auth.signOut();
    }
    router.push('/');
  };
  
  const getInitials = (email: string | null | undefined) => {
    if (!email) return 'U';
    return email[0].toUpperCase();
  }
  
  const handleSeedDatabase = async () => {
    if (!firestore) return;
    try {
        await seedDatabase(firestore);
        toast({
            title: "Database Seeded!",
            description: "Sample users and posts have been added to Firestore.",
        });
    } catch (error: any) {
        console.error("Error seeding database:", error);
        toast({
            variant: "destructive",
            title: "Seeding Failed",
            description: error.message || "Could not seed the database.",
        });
    }
  }

  const UserMenu = () => {
    if (isUserLoading) {
      return null;
    }

    if (user) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL || ''} alt={user.displayName || user.email || 'User'} />
                <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
              </Avatar>
              <span className='hidden sm:inline'>Me</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                <span>Dashboard</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
             <DropdownMenuItem>
              <HelpCircle className="mr-2 h-4 w-4" />
              <span>Help</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {process.env.NODE_ENV === 'development' && (
                <DropdownMenuItem onClick={handleSeedDatabase}>
                    <Database className="mr-2 h-4 w-4" />
                    <span>Seed Database</span>
                </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
        <div className="flex items-center gap-2">
            <Button asChild size="sm">
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" /> Login
                </Link>
            </Button>
        </div>
    );
  };

  return (
    <header className="bg-card shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Rocket className="h-7 w-7" />
          <span className="hidden sm:inline">Ecosystem Connect</span>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-sm lg:max-w-md mx-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-10 h-9"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-1 items-center">
          {navLinks.map((link) => (
            <Button key={link.href} variant={pathname === link.href ? 'default' : 'ghost'} asChild size="sm">
              <Link href={link.href}>
                <link.icon className="mr-2 h-4 w-4" />
                {link.label}
              </Link>
            </Button>
          ))}
          <UserMenu />
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2">
            <UserMenu />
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
                 <div className="border-t pt-4 mt-4">
                  {!isUserLoading &&
                    (user ? (
                      <Button variant="outline" onClick={handleSignOut} className="w-full justify-start">
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                      </Button>
                    ) : (
                      <>
                        <Button asChild className="w-full justify-start mb-2">
                          <Link href="/login">
                            <LogIn className="mr-2 h-4 w-4" /> Login
                          </Link>
                        </Button>
                      </>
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
