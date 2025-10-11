'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Rss, Tag, Flame } from 'lucide-react';

const recentTags = ['Fintech', 'AI', 'SaaS', 'Healthcare', 'SeedFunding', 'Growth'];

export default function RightSidebar() {
  return (
    <aside className="sticky top-[69px] h-[calc(100vh-69px)] w-[25%] flex-shrink-0 hidden lg:block p-4 space-y-6 overflow-y-auto border-l">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Sort By</CardTitle>
        </CardHeader>
        <CardContent>
          <Select defaultValue="latest">
            <SelectTrigger>
              <SelectValue placeholder="Select order" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="latest">Latest Posts</SelectItem>
              <SelectItem value="popular">Popular Posts</SelectItem>
              <SelectItem value="trending">Trending</SelectItem>
            </SelectContent>
          </Select>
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
          {recentTags.map(tag => (
            <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-primary/20">{tag}</Badge>
          ))}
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
          <Button variant="link" className="p-0 h-auto w-full justify-start text-muted-foreground hover:text-primary">#Web3Integration</Button>
          <Button variant="link" className="p-0 h-auto w-full justify-start text-muted-foreground hover:text-primary">#EcoFriendlyPackaging</Button>
          <Button variant="link" className="p-0 h-auto w-full justify-start text-muted-foreground hover:text-primary">#SeriesBRush</Button>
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
            <p className="text-sm text-muted-foreground">Get the latest updates from Ecosystem Connect delivered to your inbox.</p>
            <Button className="w-full">Subscribe Now</Button>
        </CardContent>
      </Card>

    </aside>
  );
}
