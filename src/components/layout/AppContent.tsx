
'use client';

import { useChat } from '@/hooks/useChat';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

export default function AppContent({ children }: { children: React.ReactNode }) {
  const { isChatOpen } = useChat();
  const isMobile = useIsMobile();
  
  if (isMobile && isChatOpen) {
    return null; // Hide main content on mobile when chat is open
  }

  return (
    <main className="w-full px-4 py-8 flex flex-col">
      {children}
    </main>
  );
}
