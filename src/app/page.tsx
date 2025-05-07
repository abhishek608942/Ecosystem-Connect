import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Newspaper, Users, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-12 bg-gradient-to-br from-primary/10 via-background to-accent/10 rounded-xl shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Welcome to Ecosystem Connect
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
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

      <section className="grid md:grid-cols-3 gap-6">
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary/10 rounded-full">
                <Newspaper className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Latest News & Insights</CardTitle>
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

        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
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
          <CardContent>
             <Image 
              src="https://picsum.photos/seed/connections/600/400" 
              alt="Connections illustration" 
              width={600} 
              height={400} 
              className="rounded-md object-cover aspect-video"
              data-ai-hint="network people"
            />
            <Button variant="link" asChild className="mt-4 px-0 text-accent">
              <Link href="/directory">
                Browse Directory <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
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
          <CardContent>
            <Image 
              src="https://picsum.photos/seed/innovation/600/400" 
              alt="Innovation illustration" 
              width={600} 
              height={400} 
              className="rounded-md object-cover aspect-video"
              data-ai-hint="innovation growth"
            />
            <Button variant="link" asChild className="mt-4 px-0 text-secondary-foreground">
              <Link href="/dashboard">
                Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
