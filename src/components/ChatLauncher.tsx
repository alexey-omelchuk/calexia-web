'use client';

import { useState } from 'react';
import { Bot, BotMessageSquare, MessageSquareText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AIChat from './AIChat';

const ChatLauncher = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => setIsOpen((prev) => !prev);

  return (
    <>
      {!isOpen && (
        <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50">
          <Button
            onClick={toggleChat}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 hover:scale-110 transition-transform duration-300 text-white shadow-lg"
            style={{ boxShadow: '0 0 10px 1px rgba(56, 189, 248, 0.7)' }}
            aria-label="Abrir chat"
          >
            <MessageSquareText className="h-7 w-7" />
          </Button>
        </div>
      )}
      <AIChat isOpen={isOpen} onClose={toggleChat} />
    </>
  );
};

export default ChatLauncher;