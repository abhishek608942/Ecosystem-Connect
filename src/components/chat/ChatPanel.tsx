
'use client';

import React from 'react';
import { useChat } from '@/hooks/useChat';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Search, X, Send, MessageSquare, ChevronUp, ChevronDown, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

const conversations = [
    { id: 1, name: 'Alice Ventura', lastMessage: 'Sounds good, let\'s connect next week.', avatarUrl: 'https://picsum.photos/seed/alice/300/300', online: true },
    { id: 2, name: 'Bob Mentorini', lastMessage: 'Can you review my pitch deck?', avatarUrl: 'https://picsum.photos/seed/bob/300/300', online: false },
    { id: 3, name: 'Innovatech Solutions', lastMessage: 'We\'ve updated our roadmap.', avatarUrl: 'https://picsum.photos/seed/innovatech/300/300', online: true },
    { id: 4, name: 'Dr. Eva Scholar', lastMessage: 'The research paper is almost ready.', avatarUrl: 'https://picsum.photos/seed/eva/300/300', online: false },
];

const messages = [
    { id: 1, sender: 'Alice Ventura', text: 'Hey there! Loved your post on AI ethics.', time: '10:30 AM', sent: false },
    { id: 2, sender: 'You', text: 'Thanks, Alice! Glad you found it insightful.', time: '10:31 AM', sent: true },
    { id: 3, sender: 'Alice Ventura', text: 'We should definitely discuss a potential collaboration. Are you free for a call next week?', time: '10:32 AM', sent: false },
];


export default function ChatPanel() {
  const { isChatOpen, toggleChat } = useChat();
  const isMobile = useIsMobile();
  const [selectedConversation, setSelectedConversation] = React.useState<(typeof conversations)[0] | null>(conversations[0]);

  const ConversationList = () => (
     <div className="flex flex-col h-full">
        <CardHeader className="p-4 border-b">
          <CardTitle className="flex justify-between items-center text-xl">
            Messages
            <Button variant="ghost" size="icon" onClick={toggleChat}>
                {isChatOpen ? (isMobile ? <X className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />) : <ChevronUp className="h-5 w-5" />}
            </Button>
          </CardTitle>
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search messages..." className="pl-8" />
          </div>
        </CardHeader>
        <CardContent className="p-0 flex-grow overflow-y-auto">
          <div className="flex flex-col">
            {conversations.map(conv => (
              <button key={conv.id} onClick={() => setSelectedConversation(conv)} className={cn("flex items-center gap-3 p-3 text-left hover:bg-muted/50", selectedConversation?.id === conv.id && "bg-muted")}>
                <Avatar className="w-12 h-12 relative">
                  <AvatarImage src={conv.avatarUrl} alt={conv.name} />
                  <AvatarFallback>{conv.name.substring(0,2)}</AvatarFallback>
                  {conv.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />}
                </Avatar>
                <div className="flex-grow overflow-hidden">
                  <p className="font-semibold truncate">{conv.name}</p>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </div>
  );

  const MessageView = () => {
      if (!selectedConversation) return null;
      
      return (
        <div className="flex flex-col h-full bg-card">
          <CardHeader className="p-4 border-b flex-row items-center gap-3 space-y-0">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSelectedConversation(null)}>
                <ChevronLeft className="h-5 w-5" />
            </Button>
            <Avatar className="w-10 h-10">
                <AvatarImage src={selectedConversation.avatarUrl} alt={selectedConversation.name} />
                <AvatarFallback>{selectedConversation.name.substring(0,2)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{selectedConversation.name}</p>
                <p className="text-xs text-muted-foreground">Online</p>
            </div>
          </CardHeader>
          <CardContent className="flex-grow p-4 overflow-y-auto space-y-4">
            {messages.map(msg => (
                <div key={msg.id} className={cn("flex items-end gap-2", msg.sent ? 'justify-end' : 'justify-start')}>
                    {!msg.sent && <Avatar className="w-8 h-8"><AvatarImage src={selectedConversation.avatarUrl} /></Avatar>}
                    <div className={cn("max-w-xs md:max-w-md rounded-lg px-4 py-2", msg.sent ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                        <p className="text-sm">{msg.text}</p>
                        <p className={cn("text-xs mt-1", msg.sent ? 'text-primary-foreground/70' : 'text-muted-foreground/70')}>{msg.time}</p>
                    </div>
                </div>
            ))}
          </CardContent>
          <CardFooter className="p-4 border-t">
            <div className="relative w-full">
                <Input placeholder="Type a message..." className="pr-12" />
                <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                    <Send className="h-4 w-4"/>
                </Button>
            </div>
          </CardFooter>
        </div>
      );
  }

  if (isMobile) {
    return (
      <>
        {!isChatOpen && (
          <Button
            className="fixed bottom-4 right-4 rounded-full w-16 h-16 shadow-lg z-50"
            size="icon"
            onClick={toggleChat}
          >
            <MessageSquare className="h-8 w-8" />
          </Button>
        )}
        {isChatOpen && (
           <div className="fixed inset-0 bg-background z-50 h-full w-full">
             {selectedConversation ? <MessageView /> : <ConversationList />}
           </div>
        )}
      </>
    );
  }
  
  return (
    <div className="fixed bottom-0 right-4 z-50">
        {isChatOpen ? (
             <Card className="w-[70vw] max-w-[700px] h-[500px] shadow-2xl flex">
                <div className="w-[280px] border-r">
                    <ConversationList />
                </div>
                <div className="flex-1">
                    <MessageView />
                </div>
             </Card>
        ) : (
             <Button 
                className="w-16 h-16 rounded-full shadow-lg"
                size="icon" 
                onClick={toggleChat}
            >
                <MessageSquare className="h-8 w-8" />
            </Button>
        )}
    </div>
  );
}
