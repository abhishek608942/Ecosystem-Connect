
'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ExpandableTextProps {
  text: string;
  truncateAt?: number;
}

export default function ExpandableText({ text, truncateAt = 2 }: ExpandableTextProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExpandable, setIsExpandable] = useState(false);
  const contentRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // This effect runs only on the client, after the component has mounted.
    // This is where we check if the text actually needs to be truncated.
    if (contentRef.current) {
        // Check if the content is overflowing its container
        if (contentRef.current.scrollHeight > contentRef.current.clientHeight) {
            setIsExpandable(true);
        }
    }
  }, [text]);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <p 
        ref={contentRef}
        className={cn(
            'text-sm text-foreground leading-normal', 
            !isExpanded && `line-clamp-${truncateAt}`
        )}
      >
        {text}
      </p>
      {isExpandable && (
        <Button
          variant="link"
          className="p-0 h-auto text-primary text-sm"
          onClick={toggleExpanded}
        >
          {isExpanded ? '...Show Less' : 'Show More...'}
        </Button>
      )}
    </div>
  );
}
