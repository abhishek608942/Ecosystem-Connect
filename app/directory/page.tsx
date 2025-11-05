
'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Search, Filter, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, or, and } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import LeftSidebar from '@/components/layout/LeftSidebar';
import ProfileDetailModal from '@/components/directory/ProfileDetailModal';

const roles = [
  'All Roles',
  'VC',
  'Startup',
  'Mentor',
  'Legal Expert',
  'Academician',
  'Investor',
  'Researcher',
  'Policy Maker',
  'Corporate Leader',
  'Industry Expert',
  'Technologist',
  'Entrepreneur',
  'Innovation Manager',
  'Consultant',
  'Sustainability Expert',
  'Financial Advisor',
  'Regulator',
  'Business Analyst',
  'Venture Partner',
  'NGO Representative',
  'Government Official',
  'Student Innovator',
  'Think Tank Researcher',
  'Policy Analyst',
  'Program Associate / Manager',
  'Research Fellow',
  'Knowledge Partner',
  'Strategic Advisor',
  'Policy Consultant',
  'Advocacy Specialist',
  'Communication & Outreach Lead',
  'Data & Insights Analyst',
  'Impact Evaluation Expert',
  'Project Coordinator',
  'Research Intern / Assistant'
];
const domains = ['All Domains', 'Fintech', 'SaaS', 'AI', 'Healthcare', 'Product Management', 'Marketing', 'Corporate Law', 'IP Law', 'Computer Science', 'Ethics in AI', 'Sustainability', 'CleanTech', 'Developer Tools', 'DevOps', 'Business Development', 'Sales', 'Consultant'];


const UserProfileCard = ({ profile, onCardClick }: { profile: any; onCardClick: (userId: string) => void; }) => {
  const profileName = `${profile.firstName} ${profile.lastName}`;
  const fallback = (profile.firstName?.[0] ?? '') + (profile.lastName?.[0] ?? '');
  
  return (
    <div onClick={() => onCardClick(profile.id)} className="block h-full cursor-pointer">
        <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader>
            <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16 border-2 border-primary">
                <AvatarImage src={profile.imageUrl} alt={profileName} data-ai-hint="profile picture" />
                <AvatarFallback>{fallback.toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="text-lg">{profileName}</CardTitle>
                <p className="text-sm text-primary font-medium">{profile.role}</p>
            </div>
            </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-3 text-sm">
            <p className="text-muted-foreground line-clamp-2 h-10">{profile.bio}</p>
            
            {profile.expertiseTags && profile.expertiseTags.length > 0 && (
            <div className="space-y-1">
                <h4 className="font-semibold text-xs uppercase text-muted-foreground">Expertise:</h4>
                <div className="flex flex-wrap gap-1">
                {profile.expertiseTags.slice(0, 3).map((tag: string) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
                </div>
            </div>
            )}
        </CardContent>
        </Card>
    </div>
  )
}


export default function DirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [selectedDomain, setSelectedDomain] = useState('All Domains'); // This state is kept for UI, but filtering logic will be based on expertiseTags for now.
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const firestore = useFirestore();

  const usersRef = useMemoFirebase(() => {
    if (!firestore) return null;
    
    const filters = [];
    if (selectedRole !== 'All Roles') {
      filters.push(where('role', '==', selectedRole));
    }
    if (searchTerm) {
        // Simple search for now, can be expanded. Firestore doesn't support full text search natively.
        // This searches for an exact match on a tag. A more advanced search may need a 3rd party service like Algolia.
        filters.push(
            or(
                where('expertiseTags', 'array-contains', searchTerm),
                // Note: Firestore doesn't support case-insensitive search or partial string matches on fields in queries like this.
                // A more robust search would require a different data structure or a dedicated search service.
            )
        );
    }
    
    if (filters.length > 0) {
        return query(collection(firestore, 'users'), and(...filters));
    }

    // By default, fetch all users if no filters are applied
    return collection(firestore, 'users');

  }, [firestore, searchTerm, selectedRole]);

  const { data: profiles, isLoading } = useCollection(usersRef);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRole('All Roles');
    setSelectedDomain('All Domains');
  };

  const handleCardClick = (userId: string) => {
    setSelectedUserId(userId);
  };

  const handleModalClose = () => {
    setSelectedUserId(null);
  };

  const activeFiltersCount = [
    searchTerm !== '',
    selectedRole !== 'All Roles',
    selectedDomain !== 'All Domains',
  ].filter(Boolean).length;
  
  const showResults = searchTerm !== '' || selectedRole !== 'All Roles' || selectedDomain !== 'All Domains';

  return (
    <>
      <div className="flex w-full gap-8">
        <LeftSidebar />
        <div className="flex flex-col space-y-8 flex-grow">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">Ecosystem Directory</h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Find and connect with key players in the startup ecosystem.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-6 w-6 text-primary" />
                Filter Directory
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-1">
                <label htmlFor="search" className="text-sm font-medium">Search by Tag</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id="search"
                    type="text"
                    placeholder="Search by expertise tag..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="role-select" className="text-sm font-medium">Role</label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger id="role-select">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <label htmlFor="domain-select" className="text-sm font-medium">Domain (Coming Soon)</label>
                  <Select value={selectedDomain} onValueChange={setSelectedDomain} disabled>
                    <SelectTrigger id="domain-select">
                      <SelectValue placeholder="Select domain" />
                    </SelectTrigger>
                    <SelectContent>
                      {domains.map((domain) => (
                        <SelectItem key={domain} value={domain}>{domain}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>
              {activeFiltersCount > 0 && (
                <Button variant="ghost" onClick={clearFilters} className="md:col-start-3 text-sm text-muted-foreground flex items-center justify-center md:justify-start">
                    <X className="mr-2 h-4 w-4" /> Clear Filters ({activeFiltersCount})
                </Button>
              )}
            </CardContent>
          </Card>
          
          {isLoading ? (
            <div className="text-center py-12">Loading...</div>
          ) : showResults ? (
              profiles && profiles.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {profiles.map((profile) => (
                    <UserProfileCard key={profile.id} profile={profile} onCardClick={handleCardClick} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Users className="mx-auto h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-2 text-xl font-semibold">No Profiles Found</h3>
                  <p className="mt-1 text-muted-foreground">Try adjusting your search or filters.</p>
                </div>
              )
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold">Start your search</h3>
              <p className="mt-1 text-muted-foreground">Use the filters above to find people in the ecosystem.</p>
            </div>
          )}
        </div>
      </div>
      {selectedUserId && (
        <ProfileDetailModal userId={selectedUserId} isOpen={!!selectedUserId} onClose={handleModalClose} />
      )}
    </>
  );
}
