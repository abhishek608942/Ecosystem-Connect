import { getLatestFundingRounds, type FundingRound } from '@/services/tracxn';
import { getLatestNewsArticles, type NewsArticle } from '@/services/yourstory';
import NewsItemCard from '@/components/news/NewsItemCard';
import FundingRoundCard from '@/components/news/FundingRoundCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import LeftSidebar from '@/components/layout/LeftSidebar';

export default async function NewsfeedPage() {
  const articles = await getLatestNewsArticles();
  const fundingRounds = await getLatestFundingRounds();

  // Combine and sort by date for a unified feed (optional, or keep separate)
  // For simplicity, we'll display them in separate sections or tabs
  // A more robust solution would involve parsing dates and sorting

  return (
    <div className="flex w-full gap-8">
      <LeftSidebar />
      <div className="space-y-8 flex-grow">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">News & Funding Updates</h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Stay informed with the latest happenings in the startup ecosystem.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:w-1/2 mx-auto">
            <TabsTrigger value="all">All Updates</TabsTrigger>
            <TabsTrigger value="news">News Articles</TabsTrigger>
            <TabsTrigger value="funding">Funding Rounds</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <NewsItemCard key={article.url} article={article} />
              ))}
              {fundingRounds.map((round) => (
                <FundingRoundCard key={`${round.companyName}-${round.fundingDate}`} round={round} />
              ))}
            </div>
            {(articles.length === 0 && fundingRounds.length === 0) && (
              <p className="text-center text-muted-foreground mt-8">No updates available at the moment.</p>
            )}
          </TabsContent>
          
          <TabsContent value="news" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <NewsItemCard key={article.url} article={article} />
              ))}
            </div>
            {articles.length === 0 && (
              <p className="text-center text-muted-foreground mt-8">No news articles available at the moment.</p>
            )}
          </TabsContent>
          
          <TabsContent value="funding" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {fundingRounds.map((round) => (
                <FundingRoundCard key={`${round.companyName}-${round.fundingDate}`} round={round} />
              ))}
            </div>
            {fundingRounds.length === 0 && (
              <p className="text-center text-muted-foreground mt-8">No funding rounds available at the moment.</p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
