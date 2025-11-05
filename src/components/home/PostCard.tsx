
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { MessageCircle, ThumbsUp, Share2, Bookmark, MoreHorizontal } from 'lucide-react';
import ExpandableText from './ExpandableText';
import CommentSection from './CommentSection';
import { cn } from '@/lib/utils';
import ShareDialog from './ShareDialog';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, serverTimestamp, Timestamp } from 'firebase/firestore';

interface PostData {
  id: string;
  authorId: string;
  description: string;
  imageUrl?: string;
  imageHint?: string;
  likes: number;
  commentCount: number;
  tags?: string[];
  createdAt: Timestamp; 
}

interface PostProps {
  post: PostData;
  onProfileClick: (userId: string) => void;
}

export default function PostCard({ post, onProfileClick }: PostProps) {
  const [isCommentSectionOpen, setIsCommentSectionOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(false);

  const firestore = useFirestore();

  const authorDocRef = useMemoFirebase(() => {
    if (!firestore || !post.authorId) return null;
    return doc(firestore, 'users', post.authorId);
  }, [firestore, post.authorId]);

  const { data: author } = useDoc(authorDocRef);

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

  const handleSave = () => {
    setIsSaved(prev => !prev);
  };
  
  const formatTimestamp = (timestamp: Timestamp | null) => {
    if (!timestamp) return 'Just now';
    const date = timestamp.toDate();
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const diffSeconds = Math.floor(diff / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    if (diffMinutes > 0) return `${diffMinutes}m ago`;
    return 'Just now';
  };

  return (
    <Card className="w-full shadow-lg mb-4 overflow-hidden max-w-xl mx-auto">
      <CardHeader className="p-4">
        {author ? (
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12 cursor-pointer" onClick={() => onProfileClick(post.authorId)}>
              <AvatarImage src={author.imageUrl} alt={author.firstName} />
              <AvatarFallback>{author.firstName?.charAt(0)}{author.lastName?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-base cursor-pointer hover:underline" onClick={() => onProfileClick(post.authorId)}>
                  {author.firstName} {author.lastName}
                </h3>
                <Button variant="outline" size="sm" className="h-7">Follow +</Button>
              </div>
              <p className="text-xs text-muted-foreground">{author.authorTitle}</p>
              <p className="text-xs text-muted-foreground">{formatTimestamp(post.createdAt)}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center space-x-3 animate-pulse">
            <div className="w-12 h-12 bg-muted rounded-full"></div>
            <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
                <div className="h-3 bg-muted rounded w-1/4"></div>
            </div>
          </div>
        )}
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
        <div className="flex justify-between w-full text-xs text-muted-foreground py-2 px-2">
            <span>{likeCount > 0 && `${likeCount} Likes`}</span>
            <span onClick={toggleCommentSection} className="cursor-pointer hover:underline">{post.commentCount > 0 && `${post.commentCount} Comments`}</span>
        </div>
        
        <div className="flex justify-around w-full border-t border-b py-1">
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
          
          <ShareDialog>
            <Button 
              variant="ghost" 
              className="flex-1 text-muted-foreground hover:text-primary text-sm"
            >
              <Share2 className="mr-2 h-4 w-4" /> Share
            </Button>
          </ShareDialog>

          <Button 
            variant="ghost" 
            className={cn("flex-1 text-muted-foreground hover:text-primary text-sm", { "text-primary": isSaved })}
            onClick={handleSave}
          >
            <Bookmark className={cn("mr-2 h-4 w-4", { "fill-primary": isSaved })} /> Save
          </Button>
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="px-2 pt-2 pb-2 flex flex-wrap gap-2 w-full">
            {post.tags.map(tag => (
              <span key={tag} className="text-sm text-primary hover:underline cursor-pointer">#{tag}</span>
            ))}
          </div>
        )}

        {isCommentSectionOpen && (
          // @ts-ignore
          <CommentSection comments={[]} />
        )}
      </CardFooter>
    </Card>
  );
}
