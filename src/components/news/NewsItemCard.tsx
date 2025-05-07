import type { NewsArticle } from '@/services/yourstory';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Newspaper, CalendarDays, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';

interface NewsItemCardProps {
  article: NewsArticle;
}

export default function NewsItemCard({ article }: NewsItemCardProps) {
  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center gap-2 text-primary mb-2">
          <Newspaper className="h-5 w-5" />
          <CardTitle className="text-lg leading-tight">{article.title}</CardTitle>
        </div>
        <CardDescription className="flex items-center gap-1 text-xs text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {/* Could add a short snippet/description if available */}
        <p className="text-sm text-muted-foreground line-clamp-3">
          Read the full article for more details on this update.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" asChild className="w-full">
          <Link href={article.url} target="_blank" rel="noopener noreferrer">
            Read Article <LinkIcon className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
