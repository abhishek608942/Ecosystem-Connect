
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

const contentTypes = ['Posts', 'Articles', 'Videos', 'Events'];

interface ContentFilterProps {
  selectedFilters: string[];
  onFilterChange: (filters: string[]) => void;
}

export default function ContentFilter({ selectedFilters, onFilterChange }: ContentFilterProps) {

  const handleToggle = (contentType: string) => {
    const newFilters = selectedFilters.includes(contentType)
      ? selectedFilters.filter(f => f !== contentType)
      : [...selectedFilters, contentType];
    onFilterChange(newFilters);
  };

  return (
    <div className="relative w-full max-w-xl">
       <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-2 py-2">
            {contentTypes.map((type) => (
            <Button
                key={type}
                variant={selectedFilters.includes(type) ? 'default' : 'outline'}
                className={cn(
                'rounded-full',
                selectedFilters.includes(type) ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground'
                )}
                onClick={() => handleToggle(type)}
            >
                {type}
            </Button>
            ))}
        </div>
        <ScrollBar orientation="horizontal" className="h-2" />
      </ScrollArea>
    </div>
  );
}
