import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { SwipeCard } from "../components/SwipeCard";
import { usePreferences } from "../context/PreferencesContext";
import { getProducts } from "../data/loadProducts";
import type { Product, RootStackParamList, SwipeDirection } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Swipe">;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function SwipeScreen({ route, navigation }: Props) {
  const { filters } = route.params;
  const { addLike, addDislike } = usePreferences();
  const [deck, setDeck] = useState<Product[] | null>(null);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    getProducts().then((all) => {
      const filtered = all.filter(
        (p) => filters.categories.includes(p.category) && p.price <= filters.maxPrice
      );
      setDeck(shuffle(filtered));
      setCursor(0);
    });
  }, [filters]);

  const remaining = useMemo(() => deck?.slice(cursor) ?? [], [deck, cursor]);
  const visibleCards = remaining.slice(0, 3);

  const handleSwiped = (product: Product, direction: SwipeDirection) => {
    if (direction === "like") {
      addLike(product);
    } else {
      addDislike(product.id);
    }
    setCursor((c) => c + 1);
  };

  if (!deck) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#e0245e" />
      </SafeAreaView>
    );
  }

  if (deck.length === 0) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.emptyTitle}>Geen producten gevonden</Text>
        <Text style={styles.emptyText}>
          Pas je filters aan om meer producten te zien.
        </Text>
        <Pressable style={styles.primaryButton} onPress={() => navigation.goBack()}>
          <Text style={styles.primaryButtonText}>Filters aanpassen</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  if (cursor >= deck.length) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.emptyTitle}>Klaar!</Text>
        <Text style={styles.emptyText}>Je hebt alle producten bekeken.</Text>
        <Pressable
          style={styles.primaryButton}
          onPress={() => navigation.navigate("Preferences")}
        >
          <Text style={styles.primaryButtonText}>Bekijk mijn voorkeuren</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={() => navigation.goBack()}>
          <Text style={styles.secondaryButtonText}>Nieuwe filters kiezen</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.counter}>
        {cursor + 1} / {deck.length}
      </Text>
      <View style={styles.deck}>
        {visibleCards
          .map((product, index) => (
            <SwipeCard
              key={product.id}
              product={product}
              isTopCard={index === 0}
              onSwiped={(direction) => handleSwiped(product, direction)}
            />
          ))
          .reverse()}
      </View>
      <View style={styles.actionRow}>
        <Pressable
          style={[styles.actionButton, styles.dislikeButton]}
          onPress={() => handleSwiped(remaining[0], "dislike")}
        >
          <Text style={styles.actionButtonText}>✕</Text>
        </Pressable>
        <Pressable
          style={[styles.actionButton, styles.likeButton]}
          onPress={() => handleSwiped(remaining[0], "like")}
        >
          <Text style={styles.actionButtonText}>♥</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 32,
  },
  counter: {
    textAlign: "center",
    marginTop: 8,
    color: "#999",
    fontWeight: "600",
  },
  deck: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 28,
    paddingBottom: 24,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  dislikeButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#e74c3c",
  },
  likeButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#2ecc71",
  },
  actionButtonText: {
    fontSize: 28,
    color: "#1a1a1a",
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  emptyText: {
    fontSize: 14,
    color: "#6b6b6b",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: "#e0245e",
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 14,
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: "#6b6b6b",
    fontWeight: "600",
  },
});
