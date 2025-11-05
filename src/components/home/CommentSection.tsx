
'use client';

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Smile, Image as ImageIcon } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

interface Comment {
  id: number;
  author: string;
  authorTitle: string;
  avatarUrl: string;
  timestamp: string;
  text: string;
  likes: number;
}

interface CommentSectionProps {
  comments: Comment[];
}

export default function CommentSection({ comments }: CommentSectionProps) {
  return (
    <div className="w-full pt-4 space-y-6">
      {/* Add a comment input */}
      <div className="flex items-start space-x-3">
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/150?img=0" alt="Current User" />
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <div className="flex-1 relative">
            <Input placeholder="Add a comment..." className="pr-20 rounded-full" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Smile className="h-5 w-5 text-muted-foreground" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ImageIcon className="h-5 w-5 text-muted-foreground" />
                </Button>
            </div>
        </div>
      </div>
      
      {/* Sort order and existing comments */}
      {comments.length > 0 && (
        <div className='space-y-4'>
            <div className="flex justify-start">
                 <Select defaultValue="relevant">
                    <SelectTrigger className="w-auto border-none focus:ring-0 text-sm p-0 h-auto">
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent align="start">
                        <SelectItem value="relevant">Most relevant</SelectItem>
                        <SelectItem value="recent">Most recent</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-6">
                {comments.map(comment => (
                <div key={comment.id} className="flex items-start space-x-3">
                    <Avatar className="w-10 h-10">
                    <AvatarImage src={comment.avatarUrl} alt={comment.author} />
                    <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 bg-muted p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                            <div>
                                <p className="font-semibold text-sm">{comment.author}</p>
                                <p className="text-xs text-muted-foreground">{comment.authorTitle}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                        </div>
                        <p className="text-sm whitespace-pre-wrap">{comment.text}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs">
                            <Button variant="link" className="p-0 h-auto text-muted-foreground">Like</Button>
                            <span className="text-muted-foreground">{comment.likes}</span>
                            <Button variant="link" className="p-0 h-auto text-muted-foreground">Reply</Button>
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
