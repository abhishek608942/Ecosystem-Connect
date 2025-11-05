import type { Profile } from '@/data/profiles';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Briefcase, Mail, Target, Layers, ThumbsUp, User as UserIcon } from 'lucide-react';
import Link from 'next/link';

interface ProfileCardProps {
  profile: Profile;
}

const roleIcons: Record<string, React.ElementType> = {
  VC: Briefcase,
  Startup: Target,
  Mentor: UserIcon,
  'Legal Expert': Briefcase,
  Academician: Layers,
};

export default function ProfileCard({ profile }: ProfileCardProps) {
  const RoleIcon = roleIcons[profile.role] || Briefcase;
  const profileLink = profile.id ? `/profile/${profile.id}` : '#';

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out transform hover:-translate-y-1 w-full max-w-xs mx-auto border-t-4 border-primary rounded-b-lg rounded-t-xl">
      <CardHeader className="p-4">
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16 border-2 border-background shadow-md">
            <AvatarImage src={profile.imageUrl} alt={profile.name} data-ai-hint="profile picture" />
            <AvatarFallback>{profile.name.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <CardTitle className="text-lg font-bold">{profile.name}</CardTitle>
            <p className="text-sm text-primary font-medium">{profile.role}</p>
            <p className="flex items-center text-sm text-muted-foreground">
                <ThumbsUp className="h-4 w-4 mr-2" />
                {profile.company || "Community Member"}
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow px-4 pb-4 space-y-4 text-sm">
        <p className="text-muted-foreground line-clamp-2 h-10">{profile.description}</p>
        
        <div className="space-y-2">
          <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">Domains:</h4>
          <div className="flex flex-wrap gap-2">
            {profile.domain.map((d) => (
              <Badge key={d} variant="secondary">{d}</Badge>
            ))}
          </div>
        </div>
        
        <div className="space-y-2">
          <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">Expertise:</h4>
          <div className="flex flex-wrap gap-2">
            {profile.expertiseTags.map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-2 gap-2 p-2 bg-muted/30">
        <Button size="sm" asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
          <Link href={profileLink}>View Profile</Link>
        </Button>
        {profile.contact && (
          <Button variant="secondary" size="sm" asChild className="w-full">
            <a href={`mailto:${profile.contact}`}>
              Contact
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
