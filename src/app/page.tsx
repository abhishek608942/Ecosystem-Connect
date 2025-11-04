
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Users, Newspaper, ArrowRight, Lightbulb, ThumbsUp, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import CategoryScroller from '@/components/home/CategoryScroller';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-8 bg-gradient-to-r from-blue-100 via-white to-purple-100 rounded-xl shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-primary">
            Welcome to Ecosystem Connect
          </h1>
          <p className="text-md md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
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
      <section className="container mx-auto px-4 space-y-8">
        {/* Create Post Area */}
        <div className="flex flex-col w-full items-center">
          {/* Create Post Card */}
          <Card className="w-full max-w-2xl shadow-lg mb-4">
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
                  <AvatarFallback>User</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Textarea placeholder="Start a post..." className="resize-none" />
                  {/* Add buttons for image/video/etc. here later */}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Category Scroller */}
          <div className="w-full max-w-2xl mb-8">
             <CategoryScroller />
          </div>


          {/* Placeholder Feed Posts (Replace with actual feed data) */}
          {[1, 2, 3].map((item) => (
             <Card key={item} className="w-full max-w-2xl shadow-lg mb-4 overflow-hidden">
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
               <p className="mb-4 text-gray-800">
                 This list contains 4658 Laptops With Best Specs...
               </p>
                <Image
                  src={`https://picsum.photos/seed/feed${item}/800/500`}
                  alt={`Feed Image ${item}`}
                  width={800}
                  height={500}
                  className="rounded-md object-cover w-full"
                  data-ai-hint="people working"
                />
             </CardContent>
             <CardFooter className="flex flex-col items-start p-4 gap-3">
                <div className="flex justify-between w-full text-sm text-muted-foreground">
                    <span>246 Likes</span>
                    <span>64 Comments</span>
                </div>
                <Separator />
                <div className="flex justify-around w-full">
                   <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary">
                       <ThumbsUp className="mr-2 h-5 w-5"/> Like
                   </Button>
                    <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary">
                       <MessageCircle className="mr-2 h-5 w-5"/> Comment
                   </Button>
                   <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary">
                       <Share2 className="mr-2 h-5 w-5"/> Share
                   </Button>
                   <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary">
                       <Bookmark className="mr-2 h-5 w-5"/> Save
                   </Button>
                </div>
                <Separator />
                <div className="w-full text-sm">
                    <p className="font-semibold">Explore our library of free Instagram posts templates...</p>
                    <p className="text-primary cursor-pointer">#hskk #fhjjjs</p>
                </div>
             </CardFooter>
           </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
