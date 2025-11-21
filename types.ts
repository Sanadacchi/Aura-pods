export enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  timestamp: Date;
}

export interface ProductFeature {
  title: string;
  description: string;
  iconName: string; 
}

export interface ProductVariant {
  id: string;
  name: string;
  colorCode: string;
  image: string;
}