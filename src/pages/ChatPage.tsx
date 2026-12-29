import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ChatInterface } from '../components/chat/ChatInterface';
import type { Conversation } from '../types';

interface ChatPageProps {
  conversation: Conversation | null;
  isLoading: boolean;
  onSend: (content: string) => void;
  onNewChat: () => void;
}

export function ChatPage({ conversation, isLoading, onSend, onNewChat }: ChatPageProps) {
  const { id } = useParams();

  useEffect(() => {
    if (!conversation && id) {
      // Conversation not found, go to fresh chat
      onNewChat();
    }
  }, [conversation, id, onNewChat]);

  const handleStarterPrompt = (prompt: string) => {
    onSend(prompt);
  };

  return (
    <ChatInterface
      messages={conversation?.messages || []}
      isLoading={isLoading}
      onSend={onSend}
      onStarterPrompt={handleStarterPrompt}
      hasConversation={!!conversation}
    />
  );
}
