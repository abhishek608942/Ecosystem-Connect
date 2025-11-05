
'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Newspaper } from 'lucide-react';
import Link from 'next/link';
import CategoryScroller from '@/components/home/CategoryScroller';
import CreatePostDialog from '@/components/home/CreatePostDialog';
import LeftSidebar from '@/components/layout/LeftSidebar';
import PostCard from '@/components/home/PostCard';
import ProfileDetailModal from '@/components/directory/ProfileDetailModal';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';


export default function Home() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const firestore = useFirestore();

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'posts'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: posts, isLoading } = useCollection(postsQuery);

  const handleProfileClick = (userId: string) => {
    setSelectedUserId(userId);
  };

  const handleModalClose = () => {
    setSelectedUserId(null);
  };
  
  return (
    <>
      <div className="flex w-full justify-center gap-8">
        <LeftSidebar />
        <div className="w-full max-w-[580px] space-y-12">
          <section className="text-center py-4 pb-2.5 bg-gradient-to-r from-blue-100 via-white to-purple-100 rounded-xl shadow-lg">
            <div className="container mx-auto px-4">
              <h1 className="text-xl md:text-2xl font-bold mb-4 text-primary">
                Welcome to Ecosystem Connect
              </h1>
              <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
                The central hub for innovators, investors, and experts. Discover opportunities, get insights, and build meaningful connections.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="shadow-md transition-transform hover:scale-105">
                  <Link href="/directory">
                    Explore Directory <Users className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="shadow-md transition-transform hover:scale-105">
                  <Link href="/newsfeed">
                    View Newsfeed <Newspaper className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex flex-col w-full items-center">
              
              <CreatePostDialog />

              <div className="w-full mb-8">
                <CategoryScroller />
              </div>

              {isLoading && <p>Loading posts...</p>}

              {posts && posts.map((post) => (
                <PostCard key={post.id} post={post} onProfileClick={handleProfileClick} />
              ))}
            </div>
          </section>
        </div>
      </div>
      {selectedUserId && (
        <ProfileDetailModal userId={selectedUserId} isOpen={!!selectedUserId} onClose={handleModalClose} />
      )}
    </>
  );
}
