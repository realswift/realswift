import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import React from "react";
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { usePreferences } from "../context/PreferencesContext";
import type { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Preferences">;

export function PreferencesScreen({ navigation }: Props) {
  const { likedProducts, dislikedIds, categoryStats, overallPriceRange, resetPreferences } =
    usePreferences();

  const handleReset = () => {
    Alert.alert(
      "Voorkeuren resetten",
      "Weet je zeker dat je al je likes en dislikes wil wissen?",
      [
        { text: "Annuleren", style: "cancel" },
        { text: "Resetten", style: "destructive", onPress: resetPreferences },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={likedProducts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Mijn voorkeuren</Text>
            <View style={styles.summaryRow}>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{likedProducts.length}</Text>
                <Text style={styles.summaryLabel}>Leuk gevonden</Text>
              </View>
              <View style={styles.summaryCard}>
                <Text style={styles.summaryValue}>{dislikedIds.length}</Text>
                <Text style={styles.summaryLabel}>Niet leuk</Text>
              </View>
            </View>

            {overallPriceRange && (
              <Text style={styles.priceRangeText}>
                Voorkeurs-prijsrange: {overallPriceRange.min.toFixed(2)} –{" "}
                {overallPriceRange.max.toFixed(2)} EUR
              </Text>
            )}

            {categoryStats.length > 0 && (
              <>
                <Text style={styles.sectionLabel}>Per categorie</Text>
                {categoryStats.map((stat) => (
                  <View key={stat.category} style={styles.statRow}>
                    <Text style={styles.statCategory}>{stat.category}</Text>
                    <Text style={styles.statDetail}>
                      {stat.likeCount}x · gem. {stat.avgPrice.toFixed(2)} EUR ({stat.minPrice.toFixed(2)}–
                      {stat.maxPrice.toFixed(2)})
                    </Text>
                  </View>
                ))}
              </>
            )}

            {likedProducts.length > 0 && (
              <Text style={styles.sectionLabel}>Geliked</Text>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.productRow}>
            <Image source={{ uri: item.imageUrl }} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.productMeta}>
                {item.category} · {item.price.toFixed(2)} {item.currency}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Je hebt nog niets geliked. Ga swipen om je voorkeuren op te bouwen.
          </Text>
        }
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.footer}>
        <Pressable style={styles.primaryButton} onPress={() => navigation.navigate("Filters")}>
          <Text style={styles.primaryButtonText}>Verder swipen</Text>
        </Pressable>
        <Pressable style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>Reset voorkeuren</Text>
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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  header: {
    paddingTop: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#fafafa",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1a1a1a",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#6b6b6b",
    marginTop: 2,
  },
  priceRangeText: {
    fontSize: 13,
    color: "#6b6b6b",
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 12,
    marginBottom: 8,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  statCategory: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  statDetail: {
    fontSize: 12,
    color: "#6b6b6b",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  productImage: {
    width: 52,
    height: 52,
    borderRadius: 10,
    backgroundColor: "#eee",
  },
  productInfo: {
    marginLeft: 12,
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  productMeta: {
    fontSize: 12,
    color: "#6b6b6b",
    marginTop: 2,
  },
  emptyText: {
    fontSize: 13,
    color: "#999",
    marginTop: 20,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#eee",
  },
  primaryButton: {
    backgroundColor: "#e0245e",
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  resetButton: {
    marginTop: 10,
    alignItems: "center",
    paddingVertical: 8,
  },
  resetButtonText: {
    color: "#e74c3c",
    fontWeight: "600",
    fontSize: 13,
  },
});
