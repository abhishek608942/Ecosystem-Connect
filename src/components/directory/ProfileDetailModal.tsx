
'use client';

import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, Mail, Target, Layers, Info, User as UserIcon, MessageSquare, Link as LinkIcon, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Skeleton } from '../ui/skeleton';

interface ProfileDetailModalProps {
  userId: string;
  isOpen: boolean;
  onClose: () => void;
}

const roleIcons: Record<string, React.ElementType> = {
  VC: Briefcase,
  Startup: Target,
  Mentor: UserIcon,
  'Legal Expert': Briefcase,
  Academician: Layers,
};

const ProfileLoadingSkeleton = () => (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4">
            <Skeleton className="w-32 h-32 sm:w-40 sm:h-40 rounded-full" />
            <div className="mt-4 sm:mt-16 space-y-2">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-6 w-32" />
            </div>
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />

        <div className="space-y-2">
            <Skeleton className="h-6 w-24" />
            <div className="flex flex-wrap gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-6 w-16" />
            </div>
        </div>
        <div className="flex gap-4 pt-4">
            <Skeleton className="h-12 w-40" />
            <Skeleton className="h-12 w-40" />
        </div>
    </div>
);


export default function ProfileDetailModal({ userId, isOpen, onClose }: ProfileDetailModalProps) {
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !userId) return null;
    return doc(firestore, `users/${userId}`);
  }, [firestore, userId]);

  const { data: userProfile, isLoading, error } = useDoc(userDocRef);
  
  const RoleIcon = userProfile ? roleIcons[userProfile.role] || Briefcase : Briefcase;
  const profileName = userProfile ? `${userProfile.firstName} ${userProfile.lastName}`: 'User';
  const fallback = userProfile ? (userProfile.firstName?.[0] ?? '') + (userProfile.lastName?.[0] ?? '') : 'U';


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl p-0">
          <Card className="overflow-hidden shadow-xl w-full border-0">
            <div className="relative h-40 md:h-48 bg-gradient-to-r from-primary/20 to-accent/20">
              <Image
                src={userProfile?.id ? `https://picsum.photos/seed/${userProfile.id}/1200/400` : 'https://picsum.photos/1200/400'}
                alt={`${profileName} banner`}
                fill
                className="object-cover opacity-80"
                data-ai-hint="abstract background"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <DialogHeader className="relative -mt-16 sm:-mt-20 px-6 pb-6 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Avatar className="w-32 h-32 sm:w-36 sm:h-36 border-4 border-background bg-background shadow-xl">
                  <AvatarImage src={userProfile?.imageUrl} alt={profileName} data-ai-hint="profile avatar" />
                  <AvatarFallback className="text-4xl">{fallback.toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="mt-4 sm:mt-16">
                  <DialogTitle className="text-3xl md:text-4xl font-bold">{profileName}</DialogTitle>
                  {userProfile && 
                    <DialogDescription className="text-lg text-primary font-semibold flex items-center justify-center sm:justify-start gap-2 mt-1">
                        <RoleIcon className="h-5 w-5" />
                        {userProfile.role}
                    </DialogDescription>
                  }
                </div>
              </div>
            </DialogHeader>
            <CardContent className="px-6 space-y-6">
                {isLoading && <ProfileLoadingSkeleton />}
                {error && <p className="text-destructive text-center">Error: {error.message}</p>}
                {!isLoading && !error && userProfile && (
                    <>
                        <div className="flex flex-col">
                            <h3 className="text-xl font-semibold mb-2 text-primary flex items-center gap-2">
                            <Info className="h-5 w-5" /> About
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">{userProfile.bio || "No biography provided."}</p>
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
                    </>
                )}
            </CardContent>
            <CardFooter className="px-6 py-6 bg-muted/50 flex flex-col sm:flex-row gap-3 justify-start items-center">
                {userProfile && (
                    <>
                         <Button size="lg" asChild className="w-full sm:w-auto">
                            <a href={`mailto:${userProfile.email}`}>
                                <Mail className="mr-2 h-5 w-5" /> Contact {userProfile.firstName}
                            </a>
                        </Button>
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            <MessageSquare className="mr-2 h-5 w-5" /> Send Message
                        </Button>
                         <Button variant="link" size="lg" asChild className="w-full sm:w-auto sm:ml-auto">
                            <Link href={`/profile/${userId}`}>
                                View Full Profile <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </>
                )}
            </CardFooter>
          </Card>
      </DialogContent>
    </Dialog>
  );
}
