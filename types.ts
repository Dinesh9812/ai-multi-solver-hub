
export interface AIResult {
  toolName: string;
  answer: string;
  rating: number;
  isBest: boolean;
  link: string;
  imageUrl: string;
}

export interface SearchResponse {
  results: AIResult[];
  bestAnswerIndex: number;
  summary: string;
}

export interface AITool {
  id: string;
  name: string;
  description: string;
  category: 'Text' | 'Image' | 'Video' | 'Code' | 'Research';
  pricing: string;
  logo: string;
  link: string;
}

export interface UserSubscription {
  plan: 'Free' | 'Premium';
  status: 'Active' | 'Inactive';
  expiryDate?: string;
}
