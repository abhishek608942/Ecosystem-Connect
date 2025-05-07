import type { FundingRound } from '@/services/tracxn';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, CalendarDays, Users } from 'lucide-react';

interface FundingRoundCardProps {
  round: FundingRound;
}

export default function FundingRoundCard({ round }: FundingRoundCardProps) {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(round.fundingAmount);

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center gap-2 text-accent mb-2">
          <DollarSign className="h-5 w-5" />
          <CardTitle className="text-lg leading-tight">{round.companyName}</CardTitle>
        </div>
        <CardDescription className="text-sm font-semibold text-accent">
          Raised {formattedAmount}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-2">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span>{new Date(round.fundingDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        {round.investors && round.investors.length > 0 && (
          <div>
            <h4 className="text-xs font-medium mb-1 flex items-center gap-1 text-muted-foreground">
              <Users className="h-4 w-4" /> Investors:
            </h4>
            <div className="flex flex-wrap gap-1">
              {round.investors.map((investor) => (
                <Badge key={investor} variant="secondary" className="text-xs">{investor}</Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
      {/* Optional Footer
      <CardFooter>
        <Button variant="link" size="sm" className="text-accent">View Details</Button>
      </CardFooter>
      */}
    </Card>
  );
}
