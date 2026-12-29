import { useState, useCallback, useEffect } from 'react';
import type { Conversation, Message, Settings } from '../types';
import { generateMockResponse, generateMockTitle } from '../utils/mockAI';
import { DEFAULT_MODEL } from '../data/models';

const STORAGE_KEY = 'aether_conversations';
const SETTINGS_KEY = 'aether_settings';

const DEFAULT_SETTINGS: Settings = {
  theme: 'dark',
  fontSize: 'medium',
  model: DEFAULT_MODEL.id,
  temperature: 0.7,
  streamResponses: true,
  saveHistory: true,
};

function loadConversations(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed.map((c: any) => ({
      ...c,
      createdAt: new Date(c.createdAt),
      updatedAt: new Date(c.updatedAt),
      messages: c.messages.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) })),
    }));
  } catch {
    return [];
  }
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(loadConversations);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  const createConversation = useCallback((model: string = DEFAULT_MODEL.id): Conversation => {
    const now = new Date();
    const conv: Conversation = {
      id: crypto.randomUUID(),
      title: 'New conversation',
      messages: [],
      createdAt: now,
      updatedAt: now,
      model,
    };
    setConversations(prev => [conv, ...prev]);
    setActiveId(conv.id);
    return conv;
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeId === id) setActiveId(null);
  }, [activeId]);

  const renameConversation = useCallback((id: string, title: string) => {
    setConversations(prev =>
      prev.map(c => (c.id === id ? { ...c, title, updatedAt: new Date() } : c))
    );
  }, []);

  const addMessage = useCallback((convId: string, message: Omit<Message, 'id' | 'timestamp'>) => {
    const msg: Message = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    setConversations(prev =>
      prev.map(c => {
        if (c.id !== convId) return c;
        const messages = [...c.messages, msg];
        const title = c.messages.length === 0 && message.role === 'user'
          ? generateMockTitle(message.content)
          : c.title;
        return { ...c, messages, title, updatedAt: new Date() };
      })
    );
    return msg;
  }, []);

  const sendMessage = useCallback(async (convId: string, content: string, model: string) => {
    setIsLoading(true);
    addMessage(convId, { role: 'user', content, model });
    
    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
    
    const response = generateMockResponse(content);
    addMessage(convId, { role: 'assistant', content: response, model });
    setIsLoading(false);
  }, [addMessage]);

  const activeConversation = conversations.find(c => c.id === activeId) || null;

  return {
    conversations,
    activeConversation,
    activeId,
    setActiveId,
    isLoading,
    createConversation,
    deleteConversation,
    renameConversation,
    sendMessage,
    addMessage,
  };
}

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(loadSettings);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return { settings, updateSettings, resetSettings };
}
