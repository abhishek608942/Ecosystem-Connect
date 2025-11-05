
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { MessageCircle, ThumbsUp, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import ExpandableText from './ExpandableText';
import CommentSection from './CommentSection';
import { cn } from '@/lib/utils';

interface Comment {
  id: number;
  author: string;
  authorTitle: string;
  avatarUrl: string;
  timestamp: string;
  text: string;
  likes: number;
}

interface Post {
  id: number;
  author: string;
  authorTitle: string;
  avatarUrl: string;
  timestamp: string;
  description: string;
  imageUrl?: string;
  imageHint?: string;
  likes: number;
  commentCount: number;
  comments: Comment[];
  tags?: string[];
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [isCommentSectionOpen, setIsCommentSectionOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(false);

  const toggleCommentSection = () => {
    setIsCommentSectionOpen(prev => !prev);
  };
  
  const handleLike = () => {
    setIsLiked(prev => {
        const newLikedState = !prev;
        setLikeCount(currentCount => newLikedState ? currentCount + 1 : currentCount - 1);
        return newLikedState;
    });
  };

  const handleShare = () => {
    // Placeholder for share functionality
    console.log("Share button clicked for post:", post.id);
    // In a real app, this would open a share modal/dialog
  };

  const handleSave = () => {
    setIsSaved(prev => !prev);
  };

  return (
    <Card className="w-full shadow-lg mb-4 overflow-hidden max-w-xl mx-auto">
      <CardHeader className="p-4">
        <div className="flex items-center space-x-3">
          <Avatar className="w-12 h-12">
            <AvatarImage src={post.avatarUrl} alt={post.author} />
            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-base">{post.author}</h3>
              <Button variant="outline" size="sm" className="h-7">Follow +</Button>
            </div>
            <p className="text-xs text-muted-foreground">{post.authorTitle}</p>
            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-2">
        <ExpandableText text={post.description} />
        
        {post.imageUrl && (
          <div className="mt-2 -mx-4">
            <Image
              src={post.imageUrl}
              alt={`Feed Image for post ${post.id}`}
              width={800}
              height={500}
              className="object-cover w-full"
              data-ai-hint={post.imageHint}
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-start px-4 pt-2 pb-4">
        {/* Likes and Comments Count */}
        <div className="flex justify-between w-full text-xs text-muted-foreground py-2">
          <span>{likeCount > 0 && `${likeCount} Likes`}</span>
          <span onClick={toggleCommentSection} className="cursor-pointer hover:underline">{post.commentCount > 0 && `${post.commentCount} Comments`}</span>
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-around w-full border-y py-1">
          <Button 
            variant="ghost" 
            className={cn("flex-1 text-muted-foreground hover:text-primary text-sm", { "text-primary": isLiked })}
            onClick={handleLike}
          >
            <ThumbsUp className={cn("mr-2 h-4 w-4", { "fill-primary": isLiked })} /> Like
          </Button>
          <Button variant="ghost" className="flex-1 text-muted-foreground hover:text-primary text-sm" onClick={toggleCommentSection}>
            <MessageCircle className="mr-2 h-4 w-4" /> Comment
          </Button>
          <Button 
            variant="ghost" 
            className="flex-1 text-muted-foreground hover:text-primary text-sm"
            onClick={handleShare}
          >
            <Share2 className="mr-2 h-4 w-4" /> Share
          </Button>
          <Button 
            variant="ghost" 
            className={cn("flex-1 text-muted-foreground hover:text-primary text-sm", { "text-primary": isSaved })}
            onClick={handleSave}
          >
            <Bookmark className={cn("mr-2 h-4 w-4", { "fill-primary": isSaved })} /> Save
          </Button>
        </div>
        
        {post.tags && post.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2 w-full">
            {post.tags.map(tag => (
              <span key={tag} className="text-sm text-primary hover:underline cursor-pointer">#{tag}</span>
            ))}
          </div>
        )}


        {/* Comment Section */}
        {isCommentSectionOpen && (
          <CommentSection comments={post.comments} />
        )}
      </CardFooter>
    </Card>
  );
}
