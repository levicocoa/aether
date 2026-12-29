export interface StarterPrompt {
  category: string;
  prompts: string[];
}

export const STARTER_PROMPTS: StarterPrompt[] = [
  {
    category: 'Explore ideas',
    prompts: [
      'Help me brainstorm a name for my startup',
      'What are some interesting questions about consciousness?',
      'Suggest a weekly reflection practice',
    ],
  },
  {
    category: 'Write & create',
    prompts: [
      'Write a short story about a lighthouse keeper',
      'Help me draft an email to a client',
      'Create a poem about quiet mornings',
    ],
  },
  {
    category: 'Learn something',
    prompts: [
      'Explain how neural networks learn',
      'What causes economic inequality?',
      'Teach me the basics of music theory',
    ],
  },
  {
    category: 'Get things done',
    prompts: [
      'Help me plan a productive week',
      'Draft a project timeline for my app',
      'Summarize this article for me',
    ],
  },
];
