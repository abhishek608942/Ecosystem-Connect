
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Users, Newspaper, ArrowRight, Lightbulb, ThumbsUp, Share2, Bookmark } from 'lucide-react';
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
            <Card key={item} className="w-full max-w-2xl shadow-lg mb-4">
              <CardHeader className="p-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={`https://i.pravatar.cc/150?img=${item + 10}`} alt="User Avatar" />
                    <AvatarFallback>User</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">Community Member {item}</h3>
                    <p className="text-sm text-muted-foreground">Posted 2 hours ago</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-2">
                <p className="mb-4 text-gray-700">
                  This is a sample post in the new feed. We can share updates, insights, and connect with the community right here! #community #innovation
                </p>
                {item === 1 && (
                  <Image
                    src="https://picsum.photos/seed/feed1/800/600"
                    alt="Feed Image 1"
                    width={800}
                    height={600}
                    className="rounded-md object-cover max-h-96 w-full"
                    data-ai-hint="abstract social"
                  />
                )}
                {item === 2 && (
                  <div className="relative w-full max-h-96 aspect-video rounded-md overflow-hidden">
                    <iframe
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="Sample Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute top-0 left-0 w-full h-full"
                    ></iframe>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex flex-col items-start p-2">
                 <Separator className="my-2" />
                 <div className="flex justify-around w-full px-4 py-1">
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
              </CardFooter>
            </Card>
          ))}
          {/* Latest News & Insights Card - Remains the same */}
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 mt-8 w-full max-w-2xl">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Newspaper className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Latest News & Insights</CardTitle>
              </div>
              <CardDescription>
                Stay updated with real-time funding alerts, policy changes, and startup trends.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Image
                src="https://picsum.photos/seed/news/600/400"
                alt="News illustration"
                width={600}
                height={400}
                className="rounded-md object-cover aspect-video"
                data-ai-hint="news articles"
              />
              <Button variant="link" asChild className="mt-4 px-0 text-primary">
                <Link href="/newsfeed">
                  Go to Newsfeed <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary/10 rounded-full">
                <Newspaper className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Latest News & Insights</CardTitle>
            </div>
            <CardDescription>
              Stay updated with real-time funding alerts, policy changes, and startup trends.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <Image 
              src="https://picsum.photos/seed/news/600/400" 
              alt="News illustration" 
              width={600} 
              height={400} 
              className="rounded-md object-cover aspect-video"
              data-ai-hint="news articles" 
            />
            <Button variant="link" asChild className="mt-4 px-0 text-primary self-start">
              <Link href="/newsfeed">
                Go to Newsfeed <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-accent/10 rounded-full">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-2xl">Ecosystem Directory</CardTitle>
            </div>
            <CardDescription>
              Connect with VCs, startups, mentors, and experts. Find your next partner or collaborator.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
             <Image 
              src="https://picsum.photos/seed/connections/600/400" 
              alt="Connections illustration" 
              width={600} 
              height={400} 
              className="rounded-md object-cover aspect-video"
              data-ai-hint="network people"
            />
            <Button variant="link" asChild className="mt-4 px-0 text-accent self-start">
              <Link href="/directory">
                Browse Directory <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-secondary-foreground/10 rounded-full">
                 <Lightbulb className="h-6 w-6 text-secondary-foreground" />
              </div>
              <CardTitle className="text-2xl">Grow & Innovate</CardTitle>
            </div>
            <CardDescription>
              Access resources, manage your profile, and engage with the community to foster growth.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow flex flex-col">
            <Image 
              src="https://picsum.photos/seed/innovation/600/400" 
              alt="Innovation illustration" 
              width={600} 
              height={400} 
              className="rounded-md object-cover aspect-video"
              data-ai-hint="innovation growth"
            />
            <Button variant="link" asChild className="mt-4 px-0 text-secondary-foreground self-start">
              <Link href="/dashboard">
                Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Chat Icon */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="icon"
          className="h-16 w-16 rounded-full shadow-lg transition-transform hover:scale-110 bg-gradient-to-r from-blue-500 to-purple-600 text-white"
          aria-label="Open Chat"
        >
          <MessageCircle className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
}
