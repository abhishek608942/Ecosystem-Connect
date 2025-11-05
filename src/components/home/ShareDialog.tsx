
'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Link as LinkIcon, Copy } from 'lucide-react';

const connections = [
    { name: 'Alice Ventura', title: 'VC at Future Ventures', avatarUrl: 'https://picsum.photos/seed/alice/300/300' },
    { name: 'Bob Mentorini', title: 'Lead Engineer at Innovatech', avatarUrl: 'https://picsum.photos/seed/bob/300/300' },
    { name: 'Dr. Eva Scholar', title: 'AI Researcher at Tech University', avatarUrl: 'https://picsum.photos/seed/eva/300/300' },
];

const otherApps = [
    { name: 'Copy Link', icon: Copy },
    { name: 'WhatsApp', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M12.04 18.35c-2.43 0-4.4-1.97-4.4-4.4s1.97-4.4 4.4-4.4 4.4 1.97 4.4 4.4-1.97 4.4-4.4 4.4zM21.2 8.44l-2.07-3.58a2.5 2.5 0 0 0-4.33-1.05L12.5 6.5h-1L9.2 3.81a2.5 2.5 0 0 0-4.33 1.05L2.8 8.44a2.5 2.5 0 0 0 0 2.5l2.07 3.58c1.2 2.07 3.93 2.76 5.99 1.56l2.3-1.33 2.3 1.33c2.07 1.2 4.8.5 5.99-1.56l2.07-3.58a2.5 2.5 0 0 0 0-2.5z"></path></svg> },
    { name: 'LinkedIn', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg> },
    { name: 'Gmail', icon: () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> },
];

export default function ShareDialog({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = React.useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Share Post</DialogTitle>
                    <DialogDescription>
                        Share this post with your connections or on other apps.
                    </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                    {/* Share with... */}
                    <div>
                        <h3 className="text-sm font-medium mb-2">Share with...</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search connections..." className="pl-9" />
                        </div>
                        <div className="mt-2 space-y-2 max-h-32 overflow-y-auto">
                            {connections.map((conn) => (
                                <div key={conn.name} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={conn.avatarUrl} />
                                            <AvatarFallback>{conn.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="text-sm font-semibold">{conn.name}</p>
                                            <p className="text-xs text-muted-foreground">{conn.title}</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">Share</Button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Other Apps */}
                    <div>
                        <h3 className="text-sm font-medium mb-2">Other Apps</h3>
                        <div className="grid grid-cols-4 gap-2 text-center">
                            {otherApps.map((app) => (
                                <button key={app.name} className="flex flex-col items-center p-2 rounded-md hover:bg-muted/50">
                                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-1">
                                        <app.icon />
                                    </div>
                                    <span className="text-xs text-muted-foreground">{app.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
