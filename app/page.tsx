

'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Users, Newspaper, ArrowRight, ThumbsUp, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import CategoryScroller from '@/components/home/CategoryScroller';
import CreatePostDialog from '@/components/home/CreatePostDialog';
import LeftSidebar from '@/components/layout/LeftSidebar';
import ExpandableText from '@/components/home/ExpandableText';
import { useChat } from '@/hooks/useChat';

export default function Home() {
  const { openChat } = useChat();
  const postDescription = "Lenovo ThinkPad X9 Aura 14 Laptop (Intel Core Ultra 7 268V/ 32GB/ 2TB SSD/ Win11) expected price in India starts from ₹1,99,999. Take a look at Lenovo ThinkPad X9 Aura 14 Laptop (Intel Core Ultra 7 268V/ 32GB/ 2TB SSD/ Win11) detailed specifications and features.";

  return (
    <div className="flex w-full justify-center gap-8">
      <LeftSidebar />
      <div className="w-full max-w-[580px] space-y-12">
        <section className="text-center py-4 pb-2.5 bg-gradient-to-r from-blue-100 via-white to-purple-100 rounded-xl shadow-lg">
          <div className="container mx-auto px-4">
            <h1 className="text-xl md:text-2xl font-bold mb-4 text-primary">
              Welcome to Ecosystem Connect
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
              The central hub for innovators, investors, and experts. Discover opportunities, get insights, and build meaningful connections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="shadow-md transition-transform hover:scale-105">
                <Link href="/directory">
                  Explore Directory <Users className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="shadow-md transition-transform hover:scale-105">
                <Link href="/newsfeed">
                  View Newsfeed <Newspaper className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* LinkedIn-like Feed Section */}
        <section className="space-y-8">
          {/* Create Post Area */}
          <div className="flex flex-col w-full items-center">
            
            {/* Create Post Trigger */}
            <CreatePostDialog />

            {/* Category Scroller */}
            <div className="w-full mb-8">
               <CategoryScroller />
            </div>


            {/* Placeholder Feed Posts (Replace with actual feed data) */}
            {[1, 2, 3].map((item) => (
               <Card key={item} className="w-full shadow-lg mb-4 overflow-hidden max-w-xl mx-auto">
               <CardHeader className="p-4">
                 <div className="flex items-center space-x-3">
                   <Avatar className="w-12 h-12">
                     <AvatarImage src={`https://i.pravatar.cc/150?img=${item + 10}`} alt="User Avatar" />
                     <AvatarFallback>JD</AvatarFallback>
                   </Avatar>
                   <div className="flex-1">
                     <div className="flex items-center gap-2">
                       <h3 className="font-semibold text-base">John Doe</h3>
                       <Button variant="outline" size="sm" className="h-7">Follow +</Button>
                     </div>
                     <p className="text-xs text-muted-foreground">Developer at Microsoft</p>
                     <p className="text-xs text-muted-foreground">Just now</p>
                   </div>
                   <Button variant="ghost" size="icon" className="h-8 w-8">
                     <MoreHorizontal className="h-5 w-5" />
                   </Button>
                 </div>
               </CardHeader>
               <CardContent className="px-4 pb-2">
                  <ExpandableText text={postDescription} />
                  <Image
                    src={`https://picsum.photos/seed/feed${item}/800/500`}
                    alt={`Feed Image ${item}`}
                    width={800}
                    height={500}
                    className="rounded-md object-cover w-full mt-2"
                    data-ai-hint="people working"
                  />
               </CardContent>
                <CardFooter className="flex flex-col items-start px-4 pt-0 pb-4">
                  <div className="flex justify-around w-full border-y py-1">
                     <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary text-sm">
                         <ThumbsUp className="mr-2 h-4 w-4"/> Like
                     </Button>
                      <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary text-sm" onClick={openChat}>
                         <MessageCircle className="mr-2 h-4 w-4"/> Comment
                     </Button>
                     <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary text-sm">
                         <Share2 className="mr-2 h-4 w-4"/> Share
                     </Button>
                     <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary text-sm">
                         <Bookmark className="mr-2 h-4 w-4"/> Save
                     </Button>
                  </div>
                  <div className="w-full pt-2 space-y-2">
                    <div className="flex justify-between w-full text-xs text-muted-foreground">
                        <span>246 Likes</span>
                        <span>64 Comments</span>
                    </div>
                    <div className="w-full text-sm">
                        <p><span className="font-semibold">Explore</span> our library of free Instagram posts templates...</p>
                        <p className="text-primary">#sample #tags</p>
                    </div>
                  </div>
               </CardFooter>
             </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
