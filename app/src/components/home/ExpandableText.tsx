
'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ExpandableTextProps {
  text: string;
}

export default function ExpandableText({ text }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <p className={cn('text-gray-800', !isExpanded && 'line-clamp-2')}>
        {text}
      </p>
      <Button
        variant="link"
        className="p-0 h-auto text-primary"
        onClick={toggleExpanded}
      >
        {isExpanded ? 'Show Less' : 'Show More'}
      </Button>
    </div>
  );
}
