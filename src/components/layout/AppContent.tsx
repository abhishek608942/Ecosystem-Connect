
'use client';

import { useChat } from '@/hooks/useChat';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';

export default function AppContent({ children }: { children: React.ReactNode }) {
  const { isChatOpen } = useChat();
  const isMobile = useIsMobile();
  
  if (isMobile && isChatOpen) {
    // On mobile, the chat takes over the screen, so we can hide the main content.
    // The chat component itself will handle being displayed.
    return null;
  }

  return (
    <main className="w-full px-4 py-8 flex flex-col flex-grow">
      {children}
    </main>
  );
}
