
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User as UserIcon, AtSign, Briefcase, Tag, Flame, Rss, ArrowDownUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import React, { useEffect, useState } from 'react';
import { useUser } from '@/firebase';
import { useDoc, useMemoFirebase } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { seedDatabase } from '@/lib/seed';
import { useToast } from '@/hooks/use-toast';

// Use a flag in sessionStorage to ensure seeding only happens once per session.
const SEEDING_FLAG = 'database_seeded';

export default function LeftSidebar() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSeeding, setIsSeeding] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, `users/${user.uid}`);
  }, [firestore, user]);

  const { data: userProfile } = useDoc(userDocRef);

  // One-time check to see if we need to seed the database
  useEffect(() => {
    const checkAndSeed = async () => {
      // Check session storage flag first to prevent re-seeding in the same session.
      if (firestore && !isSeeding && !sessionStorage.getItem(SEEDING_FLAG)) {
        // To be absolutely sure, check if the first dummy user exists.
        // If not, we assume the database is empty or has been cleared.
        const firstUserRef = doc(firestore, 'users', 'UID001');
        const userSnapshot = await getDoc(firstUserRef);

        if (!userSnapshot.exists()) {
          setIsSeeding(true);
          try {
            await seedDatabase(firestore);
            sessionStorage.setItem(SEEDING_FLAG, 'true'); // Set the flag
            toast({
              title: "Welcome!",
              description: "We've added some sample data to get you started.",
            });
          } catch (error) {
            console.error("Error auto-seeding database:", error);
            toast({
              title: "Error",
              description: "Could not add sample data. See console for details.",
              variant: "destructive",
            });
          } finally {
            setIsSeeding(false);
          }
        } else {
            // If the user exists, we assume it's seeded. Set the flag.
            sessionStorage.setItem(SEEDING_FLAG, 'true');
        }
      }
    };
    checkAndSeed();
  }, [firestore, toast, isSeeding]);

  return (
    <aside className={cn(
        "sticky top-[69px] h-[calc(100vh-69px)] w-0 md:w-[280px] xl:w-[320px] flex-shrink-0 hidden md:block p-4 space-y-6 overflow-y-auto border-r transition-all duration-300"
    )}>
      {userProfile ? (
        <Card>
          <CardHeader className="text-center">
            <Avatar className="w-24 h-24 mx-auto mb-2 border-4 border-primary">
              <AvatarImage src={userProfile.imageUrl} alt={`${userProfile.firstName} ${userProfile.lastName}`} />
              <AvatarFallback>{(userProfile.firstName?.[0] ?? '') + (userProfile.lastName?.[0] ?? '')}</AvatarFallback>
            </Avatar>
            <CardTitle>{`${userProfile.firstName} ${userProfile.lastName}`}</CardTitle>
            <p className="text-sm text-muted-foreground">@{userProfile.firstName?.toLowerCase()}{userProfile.lastName?.toLowerCase()}</p>
          </CardHeader>
          <CardContent className="space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                  <UserIcon className="h-4 w-4 mr-2" />
                  <p>{userProfile.role}</p>
              </div>
               <div className="flex items-center text-sm text-muted-foreground">
                  <AtSign className="h-4 w-4 mr-2" />
                  <p>{userProfile.email}</p>
              </div>
              <Button className='w-full' asChild>
                <Link href={`/profile/${user.uid}`}>View Profile</Link>
              </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
            <CardHeader className="text-center">
                 <Avatar className="w-24 h-24 mx-auto mb-2 border-4 border-primary">
                    <AvatarFallback>??</AvatarFallback>
                </Avatar>
                <CardTitle>Welcome!</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-center text-muted-foreground mb-4">Log in to see your profile.</p>
                 <Button className='w-full' asChild>
                    <Link href="/login">Login</Link>
                </Button>
            </CardContent>
        </Card>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ArrowDownUp className="h-5 w-5 text-primary" />
            Sort By
          </CardTitle>
        </CardHeader>
        <CardContent>
           <Select defaultValue="latest">
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="latest">Latest Posts</SelectItem>
                    <SelectItem value="trending">Trending Posts</SelectItem>
                    <SelectItem value="popular">Popular Posts</SelectItem>
                </SelectContent>
            </Select>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Flame className="h-5 w-5 text-destructive" />
            Trending Topics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-muted-foreground">#Web3Integration</p>
          <p className="text-muted-foreground">#EcoFriendlyPackaging</p>
          <p className="text-muted-foreground">#SeriesBRush</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Tag className="h-5 w-5 text-primary" />
            Recent Tags
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {['Fintech', 'AI', 'SaaS', 'Healthcare'].map(tag => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Rss className="h-5 w-5 text-accent" />
            Subscribe
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">Get the latest updates from Ecosystem Connect.</p>
            <Button className="w-full">Subscribe Now</Button>
        </CardContent>
      </Card>
    </aside>
  );
}
