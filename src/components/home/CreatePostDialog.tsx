
'use client';

import React, { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ImagePlus, Video, Tag, X } from 'lucide-react';
import Image from 'next/image';

export default function CreatePostDialog() {
  const [open, setOpen] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [mediaPreviews, setMediaPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setMediaFiles(prev => [...prev, ...newFiles]);

      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setMediaPreviews(prev => [...prev, ...newPreviews]);
    }
  };
  
  const removeMedia = (index: number) => {
    setMediaFiles(prev => prev.filter((_, i) => i !== index));
    setMediaPreviews(prev => {
        const urlToRevoke = prev[index];
        URL.revokeObjectURL(urlToRevoke);
        return prev.filter((_, i) => i !== index);
    });
  };

  const handlePost = () => {
    // Logic to handle post submission
    console.log({
        content: postContent,
        tags: tags,
        media: mediaFiles,
    });
    // Reset state and close dialog
    setPostContent('');
    setTags([]);
    setTagInput('');
    setMediaFiles([]);
    setMediaPreviews([]);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Card className="w-full max-w-xl shadow-lg mb-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <CardContent className="px-4 py-2.5">
            <div className="flex items-start space-x-4">
              <Avatar className="w-10 h-10">
                <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
                <AvatarFallback>User</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="w-full text-left p-2.5 text-muted-foreground border border-transparent rounded-md">
                  Start a post...
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Create a Post</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
              <AvatarFallback>User</AvatarFallback>
            </Avatar>
            <div className="font-semibold">
                <p>User Name</p>
                <p className="text-xs text-muted-foreground">Post to Anyone</p>
            </div>
          </div>

          <Textarea
            placeholder="What do you want to talk about?"
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            className="min-h-[120px] resize-none"
          />

          {mediaPreviews.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
                {mediaPreviews.map((src, index) => (
                    <div key={index} className="relative group">
                        {mediaFiles[index].type.startsWith('image/') ? (
                             <Image src={src} alt={`preview ${index}`} width={150} height={150} className="rounded-md object-cover aspect-square" />
                        ) : (
                            <video src={src} className="rounded-md object-cover aspect-square" controls={false} />
                        )}
                        <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeMedia(index)}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>
          )}

          <div className="space-y-2">
            <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Add hashtags... (press Enter to add)"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    className="pl-9"
                />
            </div>
             <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  #{tag}
                  <button onClick={() => removeTag(tag)} className="rounded-full hover:bg-muted-foreground/20">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileChange}
            accept="image/*,video/*"
            multiple
          />

        </div>
        <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-between items-center">
            <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
                    <ImagePlus className="h-5 w-5"/>
                </Button>
                 <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
                    <Video className="h-5 w-5"/>
                </Button>
            </div>
            <Button onClick={handlePost} disabled={!postContent.trim() && mediaFiles.length === 0}>Post</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
