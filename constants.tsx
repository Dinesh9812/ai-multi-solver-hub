
import React from 'react';
import { AITool } from './types';

export const AI_TOOLS: AITool[] = [
  { id: 'chatgpt', name: 'ChatGPT', description: 'Advanced conversational AI by OpenAI.', category: 'Text', pricing: 'Free / $20/mo', logo: 'https://picsum.photos/seed/chatgpt/100/100', link: 'https://chat.openai.com' },
  { id: 'copilot', name: 'Microsoft Copilot', description: 'Your AI companion for work and life.', category: 'Text', pricing: 'Free / $20/mo', logo: 'https://picsum.photos/seed/copilot/100/100', link: 'https://copilot.microsoft.com' },
  { id: 'perplexity', name: 'Perplexity AI', description: 'AI-powered search engine with citations.', category: 'Research', pricing: 'Free / $20/mo', logo: 'https://picsum.photos/seed/perplexity/100/100', link: 'https://perplexity.ai' },
  { id: 'jasper', name: 'Jasper', description: 'AI content platform for enterprise marketing.', category: 'Text', pricing: 'From $39/mo', logo: 'https://picsum.photos/seed/jasper/100/100', link: 'https://jasper.ai' },
  { id: 'midjourney', name: 'Midjourney', description: 'High-quality AI image generation.', category: 'Image', pricing: 'From $10/mo', logo: 'https://picsum.photos/seed/midjourney/100/100', link: 'https://midjourney.com' },
  { id: 'runway', name: 'Runway', description: 'Next-generation creative AI for video.', category: 'Video', pricing: 'Free / $12/mo', logo: 'https://picsum.photos/seed/runway/100/100', link: 'https://runwayml.com' },
  { id: 'grammarly', name: 'Grammarly', description: 'AI writing assistance and grammar check.', category: 'Text', pricing: 'Free / $12/mo', logo: 'https://picsum.photos/seed/grammarly/100/100', link: 'https://grammarly.com' },
  { id: 'stability', name: 'Stability AI', description: 'Open source generative AI models.', category: 'Image', pricing: 'Usage based', logo: 'https://picsum.photos/seed/stability/100/100', link: 'https://stability.ai' },
];

export const FEATURED_EXAMPLES = [
  "How to prepare for competitive exams efficiently?",
  "Write a Python script to scrape news headlines.",
  "Best AI tools for growing a small business in 2024?",
  "Explain quantum entanglement like I'm five.",
  "Create a 7-day keto meal plan."
];
