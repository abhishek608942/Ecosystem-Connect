'use client';

import { useState, useMemo } from 'react';
import { mockProfiles, type Profile } from '@/data/profiles';
import ProfileCard from '@/components/directory/ProfileCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Filter, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LeftSidebar from '@/components/layout/LeftSidebar';

const roles = ['All Roles', 'VC', 'Startup', 'Mentor', 'Legal Expert', 'Academician'];
const domains = ['All Domains', 'Fintech', 'SaaS', 'AI', 'Healthcare', 'Product Management', 'Marketing', 'Corporate Law', 'IP Law', 'Computer Science', 'Ethics in AI', 'Sustainability', 'CleanTech', 'Developer Tools', 'DevOps', 'Business Development', 'Sales', 'Consultant'];


export default function DirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [selectedDomain, setSelectedDomain] = useState('All Domains');
  const [isFiltered, setIsFiltered] = useState(false);

  const filteredProfiles = useMemo(() => {
    const hasActiveFilters = searchTerm !== '' || selectedRole !== 'All Roles' || selectedDomain !== 'All Domains';
    setIsFiltered(hasActiveFilters);

    if (!hasActiveFilters) {
      return []; // Don't show any profiles by default if no filters are applied
    }

    return mockProfiles.filter((profile) => {
      const matchesSearchTerm =
        profile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profile.expertiseTags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesRole = selectedRole === 'All Roles' || profile.role === selectedRole;
      
      const matchesDomain = selectedDomain === 'All Domains' || profile.domain.includes(selectedDomain);

      return matchesSearchTerm && matchesRole && matchesDomain;
    });
  }, [searchTerm, selectedRole, selectedDomain]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedRole('All Roles');
    setSelectedDomain('All Domains');
  };

  const activeFiltersCount = [
    searchTerm !== '',
    selectedRole !== 'All Roles',
    selectedDomain !== 'All Domains',
  ].filter(Boolean).length;

  return (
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
              <label htmlFor="search" className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="search"
                  type="text"
                  placeholder="Search by name, expertise..."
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
              <label htmlFor="domain-select" className="text-sm font-medium">Domain</label>
              <Select value={selectedDomain} onValueChange={setSelectedDomain}>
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

        {isFiltered ? (
          filteredProfiles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProfiles.map((profile) => (
                <ProfileCard key={profile.id} profile={profile} />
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
          roles.slice(1).map((role) => (
            <div key={role} className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold tracking-tight">{role}s</h2>
                <Button variant="link" className="p-0" onClick={() => { setSelectedRole(role); setSearchTerm(''); setSelectedDomain('All Domains'); }}>
                  View All {role}s
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {mockProfiles.filter(p => p.role === role).slice(0, 4).map((profile) => (
                  <ProfileCard key={profile.id} profile={profile} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
 );
}