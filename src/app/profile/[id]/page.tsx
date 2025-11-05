
'use client'; 

import { useParams } from 'next/navigation';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, Mail, Target, Layers, ArrowLeft, MessageSquare, Info, User as UserIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import LeftSidebar from '@/components/layout/LeftSidebar';
import React, { useRef, useEffect, useState } from 'react';

const roleIcons: Record<string, React.ElementType> = {
  VC: Briefcase,
  Startup: Target,
  Mentor: UserIcon,
  'Legal Expert': Briefcase,
  Academician: Layers,
};

export default function ProfilePage() {
  const params = useParams();
  const profileId = params.id as string;
  const firestore = useFirestore();

  const bioRef = useRef<HTMLParagraphElement>(null);
  const [isBioScrolled, setIsBioScrolled] = useState(false);

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !profileId) return null;
    return doc(firestore, `users/${profileId}`);
  }, [firestore, profileId]);

  const { data: userProfile, isLoading, error } = useDoc(userDocRef);

  useEffect(() => {
    const handleScroll = () => {
      if (bioRef.current) {
        const { top } = bioRef.current.getBoundingClientRect();
        const isInView = top >= 0 && top <= window.innerHeight;
        setIsBioScrolled(isInView);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [userProfile]);

  if (isLoading) {
    return <div className="text-center py-12">Loading profile...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12 text-destructive">
        <Info className="mx-auto h-12 w-12" />
        <h1 className="mt-4 text-2xl font-bold">Error loading profile</h1>
        <p className="mt-2 text-muted-foreground">{error.message}</p>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="text-center py-12">
        <Info className="mx-auto h-12 w-12 text-destructive" />
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Profile Not Found</h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">Sorry, we couldn’t find the profile you’re looking for.</p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild>
            <Link href="/directory">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go back to Directory
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  const RoleIcon = roleIcons[userProfile.role] || Briefcase;
  const profileName = `${userProfile.firstName} ${userProfile.lastName}`;
  const fallback = (userProfile.firstName?.[0] ?? '') + (userProfile.lastName?.[0] ?? '');


  return (
    <div className="flex w-full gap-8">
      <LeftSidebar />
      <div className="flex flex-col space-y-8 flex-grow">
        <div className="flex justify-start">
          <Button variant="outline" size="sm" asChild>
              <Link href="/directory">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Directory
              </Link>
          </Button>
        </div>


        <Card className="overflow-hidden shadow-xl w-full">
          <div className="relative h-48 md:h-64 bg-gradient-to-r from-primary/20 to-accent/20">
            <Image
              src={userProfile.imageUrl || `https://picsum.photos/seed/${userProfile.id}/1200/400`}
              alt={`${profileName} banner`}
              fill
              className="object-cover opacity-80"
              data-ai-hint="abstract background"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
          <CardHeader className="relative -mt-16 sm:-mt-20 md:-mt-24 px-6 pb-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Avatar className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 border-4 border-background bg-background shadow-xl">
                <AvatarImage src={userProfile.imageUrl} alt={profileName} data-ai-hint="profile avatar" />
                <AvatarFallback className="text-4xl">{fallback.toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="mt-4 sm:mt-16">
                <CardTitle className="text-3xl md:text-4xl font-bold">{profileName}</CardTitle>
                <CardDescription className="text-lg text-primary font-semibold flex items-center justify-center sm:justify-start gap-2 mt-1">
                  <RoleIcon className="h-5 w-5" />
                  {userProfile.role}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-6 space-y-6">
            <div className="flex flex-col">
              <h3 className="text-xl font-semibold mb-2 text-primary flex items-center gap-2">
                <Info className="h-5 w-5" /> About
              </h3>
              <p ref={bioRef} className={`text-muted-foreground leading-relaxed transition-colors duration-300 ${isBioScrolled ? 'text-blue-600' : ''}`}>{userProfile.bio || "No biography provided."}</p>
            </div>

            <div className="flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-primary flex items-center gap-2">
                    <Mail className="h-5 w-5" /> Email
                </h3>
                <p className="text-muted-foreground">{userProfile.email}</p>
            </div>
            
            {userProfile.expertiseTags && userProfile.expertiseTags.length > 0 && (
                <div className="flex flex-col">
                    <h3 className="text-xl font-semibold mb-2 text-primary">Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                        {userProfile.expertiseTags.map((tag: string) => (
                            <Badge key={tag} variant="secondary">{tag}</Badge>
                        ))}
                    </div>
                </div>
            )}
          </CardContent>
          <CardFooter className="px-6 py-6 bg-muted/50 flex flex-col sm:flex-row gap-3 justify-start">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <a href={`mailto:${userProfile.email}`}>
                  <Mail className="mr-2 h-5 w-5" /> Contact {userProfile.firstName}
                </a>
              </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              <MessageSquare className="mr-2 h-5 w-5" /> Send Message
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
