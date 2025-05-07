'use client'; // Mark as client component as it uses hooks for params

import { useParams } from 'next/navigation';
import { mockProfiles, type Profile } from '@/data/profiles';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, Mail, Target, Layers, CalendarDays, Link as LinkIcon, MessageSquare, Info } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

// Re-define or import from ProfileCard if it's made common
const roleIcons: Record<Profile['role'], React.ElementType> = {
  VC: Briefcase,
  Startup: Target,
  Mentor: UsersIcon, // Placeholder, use an actual icon from lucide-react
  'Legal Expert': Briefcase,
  Academician: Layers,
};

function UsersIcon(props: React.SVGProps<SVGSVGElement>) { // Temporary fallback
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}


export default function ProfilePage() {
  const params = useParams();
  const profileId = params.id as string;
  
  // In a real app, you'd fetch this data from an API
  const profile = mockProfiles.find(p => p.id === profileId);

  if (!profile) {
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

  const RoleIcon = roleIcons[profile.role] || Briefcase;

  return (
    <div className="space-y-8">
      <Button variant="outline" size="sm" asChild className="mb-6">
        <Link href="/directory">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Directory
        </Link>
      </Button>

      <Card className="overflow-hidden shadow-xl">
        <div className="relative h-48 md:h-64 bg-gradient-to-r from-primary/20 to-accent/20">
          <Image
            src={`https://picsum.photos/seed/${profile.id}/1200/400`}
            alt={`${profile.name} banner`}
            layout="fill"
            objectFit="cover"
            className="opacity-80"
            data-ai-hint="abstract background"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <CardHeader className="relative -mt-16 sm:-mt-20 md:-mt-24 px-6 pb-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Avatar className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 border-4 border-background bg-background shadow-xl">
              <AvatarImage src={profile.imageUrl} alt={profile.name} data-ai-hint="profile avatar" />
              <AvatarFallback className="text-4xl">{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="mt-4 sm:mt-16">
              <CardTitle className="text-3xl md:text-4xl font-bold">{profile.name}</CardTitle>
              <CardDescription className="text-lg text-primary font-semibold flex items-center justify-center sm:justify-start gap-2 mt-1">
                <RoleIcon className="h-5 w-5" />
                {profile.role}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-6 space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-primary flex items-center gap-2">
              <Info className="h-5 w-5" /> About
            </h3>
            <p className="text-muted-foreground leading-relaxed">{profile.description}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2 text-primary flex items-center gap-2">
              <Layers className="h-5 w-5" /> Domains
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.domain.map((d) => (
                <Badge key={d} variant="secondary" className="text-sm px-3 py-1">{d}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2 text-primary flex items-center gap-2">
              <Target className="h-5 w-5" /> Expertise
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.expertiseTags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-sm px-3 py-1">{tag}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="px-6 py-6 bg-muted/50 flex flex-col sm:flex-row gap-3 justify-start">
          {profile.contact && (
            <Button size="lg" asChild className="w-full sm:w-auto">
              <a href={`mailto:${profile.contact}`}>
                <Mail className="mr-2 h-5 w-5" /> Contact {profile.role === 'Startup' ? 'Us' : profile.name.split(' ')[0]}
              </a>
            </Button>
          )}
          {/* Placeholder for other actions */}
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            <MessageSquare className="mr-2 h-5 w-5" /> Send Message
          </Button>
          {profile.role === 'Startup' && (
             <Button variant="outline" size="lg" className="w-full sm:w-auto border-accent text-accent hover:bg-accent/10 hover:text-accent">
                <LinkIcon className="mr-2 h-5 w-5" /> View Pitch Deck
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
