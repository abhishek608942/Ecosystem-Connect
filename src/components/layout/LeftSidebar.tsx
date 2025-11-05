
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { User, AtSign, Briefcase, Tag, Flame, Rss, ArrowDownUp, MessageSquare, X, Send, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useChat } from '@/hooks/useChat';
import { Input } from '../ui/input';
import { cn } from '@/lib/utils';
import React from 'react';

const conversations = [
    { id: 1, name: 'Alice Ventura', lastMessage: 'Sounds good, let\'s connect next week.', avatarUrl: 'https://picsum.photos/seed/alice/300/300', online: true },
    { id: 2, name: 'Bob Mentorini', lastMessage: 'Can you review my pitch deck?', avatarUrl: 'https://picsum.photos/seed/bob/300/300', online: false },
    { id: 3, name: 'Innovatech Solutions', lastMessage: 'We\'ve updated our roadmap.', avatarUrl: 'https://picsum.photos/seed/innovatech/300/300', online: true },
];

const messages = [
    { id: 1, sender: 'Alice Ventura', text: 'Hey there! Loved your post on AI ethics.', time: '10:30 AM', sent: false },
    { id: 2, sender: 'You', text: 'Thanks, Alice! Glad you found it insightful.', time: '10:31 AM', sent: true },
    { id: 3, sender: 'Alice Ventura', text: 'We should definitely discuss a potential collaboration. Are you free for a call next week?', time: '10:32 AM', sent: false },
];


const ChatInSidebar = () => {
    const { closeChat } = useChat();
    const [selectedConversation, setSelectedConversation] = React.useState(conversations[0]);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="flex items-center gap-2 text-lg">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    Chat
                </CardTitle>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={closeChat}>
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col h-[400px] border rounded-lg">
                    <div className="p-2 border-b">
                         <p className="font-semibold text-sm">{selectedConversation.name}</p>
                    </div>
                    <div className="flex-grow p-2 overflow-y-auto space-y-3 text-sm">
                         {messages.map(msg => (
                            <div key={msg.id} className={cn("flex items-end gap-2", msg.sent ? 'justify-end' : 'justify-start')}>
                                <div className={cn("max-w-xs rounded-lg px-3 py-2", msg.sent ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-2 border-t">
                        <div className="relative">
                            <Input placeholder="Type a message..." className="pr-10 h-9" />
                            <Button size="icon" variant="ghost" className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-8">
                                <Send className="h-4 w-4"/>
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};


export default function LeftSidebar() {
  const { isChatOpen } = useChat();

  return (
    <aside className={cn(
        "sticky top-[69px] h-[calc(100vh-69px)] flex-shrink-0 hidden md:block p-4 space-y-6 overflow-y-auto border-r transition-all duration-300",
        isChatOpen ? "w-0 md:w-[320px] xl:w-[360px]" : "w-0 md:w-[280px] xl:w-[320px]"
    )}>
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

      {isChatOpen && <ChatInSidebar />}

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
