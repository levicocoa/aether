const RESPONSES: Record<string, string[]> = {
  greeting: [
    "Hello. I'm Aether — how can I help you today?",
    "Hi there. What would you like to explore?",
    "Good to see you. What's on your mind?",
  ],
  default: [
    "That's a thoughtful question. Let me think about it.\n\nThere are several angles worth considering here. The first is the practical one — what's the immediate need? The second is the broader context — how does this fit into what you're trying to accomplish overall?\n\nWould you like me to go deeper on any particular aspect?",
    "I appreciate the question. Here's what I can offer:\n\nFrom what I understand, this touches on a few key areas. Let me break it down:\n\n1. **The fundamentals** — the core principles at play\n2. **The practical application** — how this works in practice\n3. **The broader picture** — where this fits in the larger context\n\nWhich area would you like to explore first?",
    "Interesting. Let me share my perspective.\n\nThere's a lot to unpack here, but I'll start with the essentials. The key insight is that this isn't as simple as it might seem — there are layers to consider.\n\nWhat aspect would be most helpful to dig into?",
  ],
  code: [
    "Here's how I'd approach this:\n\n```typescript\nfunction solve(problem: Problem): Solution {\n  const context = analyze(problem);\n  const strategy = selectStrategy(context);\n  return execute(strategy, context);\n}\n```\n\nThe key is to keep the solution modular and readable. Want me to elaborate on any part?",
    "Let me break this down:\n\n1. First, we need to understand the problem structure\n2. Then we design the data flow\n3. Finally, we implement the logic\n\nHere's a starting point:\n\n```typescript\nconst result = await processInput(input);\n```\n\nDoes this approach work for your use case?",
  ],
  writing: [
    "Here's a draft:\n\n> The quiet hours before dawn hold a particular kind of magic. The world is suspended between sleep and waking, and in that liminal space, thoughts arrive unbidden and untethered.\n\nWould you like me to adjust the tone — more formal, more playful, more poetic?",
    "Here's what I came up with:\n\n---\n\n*In the hush between day and night,*\n*A single thought takes flight.*\n*The page awaits, blank and white,*\n*Waiting for words to write.*\n\n---\n\nFeel free to request changes to the style or structure.",
  ],
};

const CODE_KEYWORDS = ['code', 'function', 'bug', 'error', 'typescript', 'javascript', 'react', 'python', 'api', 'component', 'hook', 'css', 'html'];
const WRITING_KEYWORDS = ['write', 'story', 'poem', 'email', 'essay', 'article', 'content', 'draft', 'compose'];
const GREETING_KEYWORDS = ['hello', 'hi', 'hey', 'good morning', 'good evening', 'greetings'];

function detectCategory(input: string): keyof typeof RESPONSES {
  const lower = input.toLowerCase();
  if (GREETING_KEYWORDS.some(k => lower.includes(k))) return 'greeting';
  if (CODE_KEYWORDS.some(k => lower.includes(k))) return 'code';
  if (WRITING_KEYWORDS.some(k => lower.includes(k))) return 'writing';
  return 'default';
}

export function generateMockResponse(input: string): string {
  const category = detectCategory(input);
  const options = RESPONSES[category];
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

export function generateMockTitle(input: string): string {
  const words = input.trim().split(/\s+/).slice(0, 6).join(' ');
  return words.length > 40 ? words.slice(0, 40) + '…' : words;
}
