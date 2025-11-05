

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


const posts = [
  {
    id: 1,
    author: 'John Doe',
    authorId: 'johndoe', // Added for modal functionality
    authorTitle: 'Developer at Microsoft',
    avatarUrl: 'https://i.pravatar.cc/150?img=11',
    timestamp: 'Just now',
    description: "Lenovo ThinkPad X9 Aura 14 Laptop (Intel Core Ultra 7 268V/ 32GB/ 2TB SSD/ Win11) expected price in India starts from ₹1,99,999. Take a look at Lenovo ThinkPad X9 Aura 14 Laptop (Intel Core Ultra 7 268V/ 32GB/ 2TB SSD/ Win11) detailed specifications and features.",
    imageUrl: 'https://picsum.photos/seed/feed1/800/500',
    imageHint: 'people working',
    likes: 246,
    commentCount: 64,
    tags: ['lenovo', 'laptop', 'tech'],
    comments: [
        {
            id: 1,
            author: 'Deep Dogra',
            authorTitle: 'HR professionals //IT Recruiter // Non IT Recruiter',
            avatarUrl: 'https://i.pravatar.cc/150?img=30',
            timestamp: '8mo',
            text: 'Urgent requirement\nfreshers opportunity\nTelephonic interviews going on\nDay shift available ( 10 am to 7pm ) and night shifts also',
            likes: 2,
        },
        {
            id: 2,
            author: 'Madhurima Banerjee',
            authorTitle: 'HR Manager',
            avatarUrl: 'https://i.pravatar.cc/150?img=31',
            timestamp: '1y',
            text: 'Better........we don\'t want Laila and Majnu.......its office, not a park.',
            likes: 7,
        }
    ]
  },
    {
    id: 2,
    author: 'Jane Smith',
    authorId: 'janesmith', // Added for modal functionality
    authorTitle: 'Product Manager at Google',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    timestamp: '2h ago',
    description: "Just released a new feature for Google Maps! Now you can save your favorite parking spots. This has been a huge team effort, and I'm so proud of what we've accomplished. Check it out and let me know what you think!",
    imageUrl: 'https://picsum.photos/seed/feed2/800/500',
    imageHint: 'city map',
    likes: 1024,
    commentCount: 128,
    tags: ['googlemaps', 'productmanagement', 'newfeature'],
    comments: []
  },
    {
    id: 3,
    author: 'Samuel Lee',
    authorId: 'samuellee', // Added for modal functionality
    authorTitle: 'VC at Future Ventures',
    avatarUrl: 'https://i.pravatar.cc/150?img=13',
    timestamp: '1d ago',
    description: "Excited to announce our latest investment in a revolutionary new AI startup that's changing the game in healthcare. Their technology will help doctors diagnose diseases earlier and more accurately. The future is bright!",
    imageUrl: 'https://picsum.photos/seed/feed3/800/500',
    imageHint: 'futuristic technology',
    likes: 512,
    commentCount: 32,
    tags: ['ai', 'healthcare', 'vc'],
    comments: []
  }
];


export default function Home() {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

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

          {/* LinkedIn-like Feed Section */}
          <section className="space-y-8">
            {/* Create Post Area */}
            <div className="flex flex-col w-full items-center">
              
              {/* Create Post Trigger */}
              <CreatePostDialog />

              {/* Category Scroller */}
              <div className="w-full mb-8">
                <CategoryScroller />
              </div>

              {/* Feed Posts */}
              {posts.map((post) => (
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
