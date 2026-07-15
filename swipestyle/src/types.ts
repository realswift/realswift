export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  currency: string;
  imageUrl: string;
  retailerUrl?: string;
  size?: string;
  description?: string;
};

export type Filters = {
  categories: string[];
  maxPrice: number;
};

export type SwipeDirection = "like" | "dislike";

export type CategoryStat = {
  category: string;
  likeCount: number;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
};

export type RootStackParamList = {
  Filters: undefined;
  Swipe: { filters: Filters };
  Preferences: undefined;
};
