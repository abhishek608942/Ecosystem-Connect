
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, AtSign, Briefcase, Tag, Flame, Rss, ArrowDownUp, Pencil } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function LeftSidebar() {
  return (
    <aside className="sticky top-[69px] h-[calc(100vh-69px)] w-0 md:w-[300px] xl:w-[340px] flex-shrink-0 hidden md:block p-4 space-y-6 overflow-y-auto border-r">
      <Card>
        <CardHeader className="text-center">
          <Avatar className="w-24 h-24 mx-auto mb-2 border-4 border-primary">
            <AvatarImage src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <CardTitle>Jane Doe</CardTitle>
          <p className="text-sm text-muted-foreground">@janedoe</p>
        </CardHeader>
        <CardContent className="space-y-3">
            <div className="flex items-center text-sm text-muted-foreground">
                <User className="h-4 w-4 mr-2" />
                <p>VC at Venture Co.</p>
            </div>
             <div className="flex items-center text-sm text-muted-foreground">
                <AtSign className="h-4 w-4 mr-2" />
                <p>jane.doe@email.com</p>
            </div>
             <div className="flex items-center text-sm text-muted-foreground">
                <Briefcase className="h-4 w-4 mr-2" />
                <p>15 Investments</p>
            </div>
            <Button className='w-full' asChild>
              <Link href="/profile/janedoe">View Profile</Link>
            </Button>
        </CardContent>
      </Card>
      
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
            <Pencil className="h-5 w-5 text-primary" />
            Post
          </CardTitle>
        </CardHeader>
        <CardContent>
            <Button className="w-full">Create a new Post</Button>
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
