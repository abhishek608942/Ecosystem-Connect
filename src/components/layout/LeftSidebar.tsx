'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageCircle, Send, User, AtSign, Briefcase } from 'lucide-react';

export default function LeftSidebar() {
  return (
    <aside className="sticky top-[69px] h-[calc(100vh-69px)] w-[25%] flex-shrink-0 hidden md:block p-4 space-y-6 overflow-y-auto border-r">
      <Card>
        <CardHeader className="text-center">
          <Avatar className="w-24 h-24 mx-auto mb-2 border-4 border-primary">
            <AvatarImage src="https://i.pravatar.cc/150?img=11" alt="Post Author" />
            <AvatarFallback>PA</AvatarFallback>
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

            <Button className='w-full'>View Profile</Button>
            
        </CardContent>
      </Card>

      <Card className="flex flex-col h-1/2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-6 w-6 text-primary" />
            Chat
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-grow overflow-y-auto space-y-4">
            {/* Chat messages */}
            <div className="flex items-end gap-2">
                <Avatar className="w-8 h-8">
                    <AvatarImage src="https://i.pravatar.cc/150?img=12" />
                    <AvatarFallback>U2</AvatarFallback>
                </Avatar>
                <div className="bg-muted p-3 rounded-lg max-w-xs">
                    <p className="text-sm">Hey, did you see the latest news?</p>
                </div>
            </div>
             <div className="flex items-end gap-2 justify-end">
                <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-xs">
                    <p className="text-sm">I did! Crazy funding round.</p>
                </div>
                 <Avatar className="w-8 h-8">
                    <AvatarImage src="https://i.pravatar.cc/150?img=11" />
                    <AvatarFallback>ME</AvatarFallback>
                </Avatar>
            </div>

        </CardContent>
         <div className="p-4 border-t">
            <div className="relative">
              <Input placeholder="Type a message..." className="pr-10" />
              <Button size="icon" variant="ghost" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
      </Card>

    </aside>
  );
}
