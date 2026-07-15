import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CategoryStat, Filters, Product } from "../types";

const STORAGE_KEY = "swipestyle.preferences.v1";

type StoredState = {
  likedProducts: Product[];
  dislikedIds: string[];
  lastFilters: Filters | null;
};

const EMPTY_STATE: StoredState = {
  likedProducts: [],
  dislikedIds: [],
  lastFilters: null,
};

type PreferencesContextValue = {
  isLoaded: boolean;
  likedProducts: Product[];
  dislikedIds: string[];
  lastFilters: Filters | null;
  addLike: (product: Product) => void;
  addDislike: (productId: string) => void;
  setLastFilters: (filters: Filters) => void;
  resetPreferences: () => void;
  categoryStats: CategoryStat[];
  overallPriceRange: { min: number; max: number } | null;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredState>(EMPTY_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setState(JSON.parse(raw) as StoredState);
      })
      .finally(() => setIsLoaded(true));
  }, []);

  const persist = useCallback((next: StoredState) => {
    setState(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
      // best-effort persistence; in-memory state is still updated above
    });
  }, []);

  const addLike = useCallback(
    (product: Product) => {
      setState((prev) => {
        const next: StoredState = {
          ...prev,
          likedProducts: prev.likedProducts.some((p) => p.id === product.id)
            ? prev.likedProducts
            : [...prev.likedProducts, product],
        };
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
        return next;
      });
    },
    []
  );

  const addDislike = useCallback((productId: string) => {
    setState((prev) => {
      const next: StoredState = {
        ...prev,
        dislikedIds: prev.dislikedIds.includes(productId)
          ? prev.dislikedIds
          : [...prev.dislikedIds, productId],
      };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const setLastFilters = useCallback(
    (filters: Filters) => {
      setState((prev) => {
        const next: StoredState = { ...prev, lastFilters: filters };
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
        return next;
      });
    },
    []
  );

  const resetPreferences = useCallback(() => {
    persist(EMPTY_STATE);
  }, [persist]);

  const categoryStats = useMemo<CategoryStat[]>(() => {
    const byCategory = new Map<string, Product[]>();
    for (const product of state.likedProducts) {
      const list = byCategory.get(product.category) ?? [];
      list.push(product);
      byCategory.set(product.category, list);
    }
    return Array.from(byCategory.entries())
      .map(([category, products]) => {
        const prices = products.map((p) => p.price);
        return {
          category,
          likeCount: products.length,
          avgPrice: prices.reduce((a, b) => a + b, 0) / prices.length,
          minPrice: Math.min(...prices),
          maxPrice: Math.max(...prices),
        };
      })
      .sort((a, b) => b.likeCount - a.likeCount);
  }, [state.likedProducts]);

  const overallPriceRange = useMemo(() => {
    if (state.likedProducts.length === 0) return null;
    const prices = state.likedProducts.map((p) => p.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [state.likedProducts]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      isLoaded,
      likedProducts: state.likedProducts,
      dislikedIds: state.dislikedIds,
      lastFilters: state.lastFilters,
      addLike,
      addDislike,
      setLastFilters,
      resetPreferences,
      categoryStats,
      overallPriceRange,
    }),
    [
      isLoaded,
      state,
      addLike,
      addDislike,
      setLastFilters,
      resetPreferences,
      categoryStats,
      overallPriceRange,
    ]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within a PreferencesProvider");
  }
  return ctx;
}
