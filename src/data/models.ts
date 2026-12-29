import type { Model } from '../types';

export const MODELS: Model[] = [
  {
    id: 'aether-1',
    name: 'Aether 1',
    description: 'Our flagship model. Balanced speed, depth, and nuance for everyday reasoning.',
    tag: 'Default',
    contextWindow: '128K',
  },
  {
    id: 'aether-1-pro',
    name: 'Aether 1 Pro',
    description: 'Enhanced reasoning for complex tasks. Slower but more thorough.',
    contextWindow: '200K',
  },
  {
    id: 'aether-mini',
    name: 'Aether Mini',
    description: 'Fast and efficient. Great for quick answers and simple tasks.',
    tag: 'Fast',
    contextWindow: '64K',
  },
  {
    id: 'aether-codec',
    name: 'Aether Codec',
    description: 'Trained specifically for code. Understands multiple languages and frameworks.',
    tag: 'Coding',
    contextWindow: '128K',
  },
];

export const DEFAULT_MODEL = MODELS[0];
