import { ChatInterface } from '../components/chat/ChatInterface';
import type { Conversation } from '../types';

interface ChatPageProps {
  conversation: Conversation | null;
  isLoading: boolean;
  onSend: (content: string) => void;
  onNewChat: () => void;
  onRegenerate: (messageId: string) => void;
}

export function ChatPage({ conversation, isLoading, onSend, onRegenerate }: ChatPageProps) {
  const handleStarterPrompt = (prompt: string) => {
    onSend(prompt);
  };

  return (
    <ChatInterface
      messages={conversation?.messages || []}
      isLoading={isLoading}
      onSend={onSend}
      onStarterPrompt={handleStarterPrompt}
      onRegenerate={onRegenerate}
      hasConversation={!!conversation}
    />
  );
}
