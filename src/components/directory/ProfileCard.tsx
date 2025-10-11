import type { Profile } from '@/data/profiles';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, Mail, Target, Layers } from 'lucide-react';
import Link from 'next/link';

interface ProfileCardProps {
  profile: Profile;
}

const roleIcons: Record<Profile['role'], React.ElementType> = {
  VC: Briefcase,
  Startup: Target,
  Mentor: UsersIcon, // Placeholder, use an actual icon from lucide-react
  'Legal Expert': Briefcase, // Or a more specific legal icon if available
  Academician: Layers, // Or a graduation cap icon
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


export default function ProfileCard({ profile }: ProfileCardProps) {
  const RoleIcon = roleIcons[profile.role] || Briefcase;

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-1">
      <CardHeader className="items-center text-center flex flex-col">
        <Avatar className="w-24 h-24 mb-3 border-2 border-primary shadow-md">
          <AvatarImage src={profile.imageUrl} alt={profile.name} data-ai-hint="profile picture" />
          <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>
        <CardTitle className="text-xl">{profile.name}</CardTitle>
        <CardDescription className="flex items-center justify-center gap-1 text-sm text-primary font-medium">
          <RoleIcon className="h-4 w-4" />
          {profile.role}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3 text-sm flex flex-col">
        <p className="text-muted-foreground line-clamp-3">{profile.description}</p>
        <div>
          <h4 className="font-semibold text-xs uppercase text-muted-foreground mb-1">Domains:</h4>
          <div className="flex flex-wrap gap-1">
            {profile.domain.map((d) => (
              <Badge key={d} variant="secondary">{d}</Badge>
            ))}
          </div>
        </div>
        <div className="flex-grow">
          <h4 className="font-semibold text-xs uppercase text-muted-foreground mb-1">Expertise:</h4>
          <div className="flex flex-wrap gap-1">
            {profile.expertiseTags.map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row gap-2 pt-4">
        <Button size="sm" asChild className="w-full sm:w-auto flex-1 bg-accent hover:bg-accent/90">
          {/* Link to profile page (to be created) */}
          <Link href={`/profile/${profile.id}`}>View Profile</Link>
        </Button>
        {profile.contact && (
          <Button variant="outline" size="sm" asChild className="w-full sm:w-auto flex-1">
            <a href={`mailto:${profile.contact}`} className="flex items-center justify-center">
              <Mail className="mr-2 h-4 w-4" /> Contact
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
