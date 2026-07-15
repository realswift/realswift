import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { getProducts } from "../data/loadProducts";
import { usePreferences } from "../context/PreferencesContext";
import type { Product, RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Filters">;

export function FiltersScreen({ navigation }: Props) {
  const { lastFilters, setLastFilters } = usePreferences();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    lastFilters?.categories ?? []
  );
  const [maxPriceInput, setMaxPriceInput] = useState<string>(
    lastFilters ? String(lastFilters.maxPrice) : ""
  );

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
      if (!lastFilters) {
        const highest = Math.max(...data.map((p) => p.price));
        setMaxPriceInput(String(Math.ceil(highest)));
      }
    });
  }, []);

  const categories = useMemo(() => {
    if (!products) return [];
    return Array.from(new Set(products.map((p) => p.category))).sort();
  }, [products]);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const parsedMaxPrice = Number.parseFloat(maxPriceInput.replace(",", "."));
  const isValidMaxPrice = Number.isFinite(parsedMaxPrice) && parsedMaxPrice > 0;

  const handleStart = () => {
    const filters = {
      categories: selectedCategories.length > 0 ? selectedCategories : categories,
      maxPrice: isValidMaxPrice ? parsedMaxPrice : Number.MAX_SAFE_INTEGER,
    };
    setLastFilters(filters);
    navigation.navigate("Swipe", { filters });
  };

  if (!products) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e0245e" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>SwipeStyle</Text>
      <Text style={styles.subtitle}>
        Kies wat je wil zien voordat je begint met swipen.
      </Text>

      <Text style={styles.sectionLabel}>Categorieën</Text>
      <View style={styles.chipRow}>
        {categories.map((category) => {
          const selected = selectedCategories.includes(category);
          return (
            <Pressable
              key={category}
              onPress={() => toggleCategory(category)}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {category}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.hint}>
        {selectedCategories.length === 0
          ? "Geen selectie = alle categorieën."
          : `${selectedCategories.length} categorie(ën) geselecteerd.`}
      </Text>

      <Text style={styles.sectionLabel}>Max. prijs (EUR)</Text>
      <TextInput
        value={maxPriceInput}
        onChangeText={setMaxPriceInput}
        keyboardType="decimal-pad"
        placeholder="bv. 100"
        style={styles.priceInput}
      />

      <Pressable
        style={[styles.startButton, !isValidMaxPrice && styles.startButtonDisabled]}
        disabled={!isValidMaxPrice}
        onPress={handleStart}
      >
        <Text style={styles.startButtonText}>Start swipen</Text>
      </Pressable>

      <Pressable
        style={styles.secondaryButton}
        onPress={() => navigation.navigate("Preferences")}
      >
        <Text style={styles.secondaryButtonText}>Bekijk mijn voorkeuren</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 14,
    color: "#6b6b6b",
    marginTop: 4,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 8,
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fafafa",
  },
  chipSelected: {
    backgroundColor: "#1a1a1a",
    borderColor: "#1a1a1a",
  },
  chipText: {
    fontSize: 13,
    color: "#1a1a1a",
    fontWeight: "600",
  },
  chipTextSelected: {
    color: "#fff",
  },
  hint: {
    fontSize: 12,
    color: "#999",
    marginTop: 8,
  },
  priceInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  startButton: {
    marginTop: 32,
    backgroundColor: "#e0245e",
    borderRadius: 30,
    paddingVertical: 16,
    alignItems: "center",
  },
  startButtonDisabled: {
    backgroundColor: "#f3a9c0",
  },
  startButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  secondaryButton: {
    marginTop: 14,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#6b6b6b",
    fontSize: 14,
    fontWeight: "600",
  },
});
