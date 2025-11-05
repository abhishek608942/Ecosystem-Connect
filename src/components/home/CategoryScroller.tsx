

'use client';

import React, { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  'All',
  'Technology',
  'Startups',
  'Funding',
  'AI/ML',
  'Fintech',
  'Healthcare',
  'SaaS',
  'E-commerce',
  'Marketing',
  'Venture Capital',
];

export default function CategoryScroller() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = React.useState('All');
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full">
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background h-8 w-8 rounded-full"
        onClick={() => scroll('left')}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <div 
        ref={scrollContainerRef}
        className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide px-10"
      >
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'outline'}
            className={cn(
                "rounded-full whitespace-nowrap shadow-sm",
                 activeCategory === category ? "text-primary-foreground" : "text-foreground"
            )}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background h-8 w-8 rounded-full"
        onClick={() => scroll('right')}
      >
        <ChevronRight className="h-5 w-5" />
      </Button>
    </div>
  );
}

