
'use client';

import * as React from 'react';
import { useRef, useState } from 'react';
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
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative w-full max-w-xl">
      <div
        ref={scrollRef}
        className="flex items-center space-x-2 overflow-x-auto scrollbar-hide py-2"
      >
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'outline'}
            className={cn(
              'rounded-full whitespace-nowrap',
              activeCategory === category ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground'
            )}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>
      <div className="absolute left-0 top-1/2 -translate-y-1/2 h-full items-center bg-gradient-to-r from-background to-transparent pr-4 hidden md:flex">
         <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full shadow-md"
            onClick={() => scroll('left')}
        >
            <ChevronLeft className="h-4 w-4" />
        </Button>
      </div>
       <div className="absolute right-0 top-1/2 -translate-y-1/2 h-full items-center bg-gradient-to-l from-background to-transparent pl-4 hidden md:flex">
         <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full shadow-md"
            onClick={() => scroll('right')}
        >
            <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
