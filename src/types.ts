export type FoodCategory =
  | 'Rau củ'
  | 'Trái cây'
  | 'Thịt cá'
  | 'Sữa & Chế phẩm'
  | 'Khác';

export type TabId = 'home' | 'inventory' | 'scan' | 'recipes' | 'reminders';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  quantity: number;
  unit: string;
  purchaseDate: string; // YYYY-MM-DD
  expiryDate: string; // YYYY-MM-DD (user-entered)
  priceVND?: number;
  imageUrl: string;
  isPrioritized?: boolean;
  reminderCompleted?: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  cookTimeMinutes: number;
  servings: number;
  imageUrl: string;
  ingredients: {
    name: string;
    amount: string;
    matchKeywords: string[];
  }[];
  steps: string[];
  tags: string[];
}

export interface ScanSample {
  id: string;
  label: string;
  detectedName: string;
  confidence: number;
  category: FoodCategory;
  quantity: number;
  unit: string;
  suggestedDays: number;
  priceVND: number;
  imageUrl: string;
}
