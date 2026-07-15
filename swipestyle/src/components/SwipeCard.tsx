import React from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import type { Product, SwipeDirection } from "../types";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;

type Props = {
  product: Product;
  onSwiped: (direction: SwipeDirection) => void;
  isTopCard: boolean;
};

export function SwipeCard({ product, onSwiped, isTopCard }: Props) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const handleSwiped = (direction: SwipeDirection) => {
    onSwiped(direction);
  };

  const pan = Gesture.Pan()
    .enabled(isTopCard)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        const direction: SwipeDirection = event.translationX > 0 ? "like" : "dislike";
        translateX.value = withTiming(
          direction === "like" ? SCREEN_WIDTH * 1.5 : -SCREEN_WIDTH * 1.5,
          { duration: 250 },
          () => {
            runOnJS(handleSwiped)(direction);
          }
        );
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
      [-12, 0, 12]
    );
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const likeStampStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [10, SWIPE_THRESHOLD], [0, 1]),
  }));

  const nopeStampStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_THRESHOLD, -10], [1, 0]),
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.card, cardStyle]}>
        <Image source={{ uri: product.imageUrl }} style={styles.image} />
        <Animated.View style={[styles.stamp, styles.likeStamp, likeStampStyle]}>
          <Text style={[styles.stampText, styles.likeStampText]}>LEUK</Text>
        </Animated.View>
        <Animated.View style={[styles.stamp, styles.nopeStamp, nopeStampStyle]}>
          <Text style={[styles.stampText, styles.nopeStampText]}>NIET LEUK</Text>
        </Animated.View>
        <View style={styles.info}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.name} numberOfLines={2}>
            {product.name}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.category}>{product.category}</Text>
            <Text style={styles.price}>
              {product.price.toFixed(2)} {product.currency}
            </Text>
          </View>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

const CARD_WIDTH = SCREEN_WIDTH * 0.9;
const CARD_HEIGHT = CARD_WIDTH * 1.3;

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "78%",
    backgroundColor: "#eee",
  },
  info: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  brand: {
    fontSize: 12,
    fontWeight: "600",
    color: "#8a8a8a",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  category: {
    fontSize: 13,
    color: "#6b6b6b",
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#e0245e",
  },
  stamp: {
    position: "absolute",
    top: 40,
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  likeStamp: {
    left: 20,
    borderColor: "#2ecc71",
    transform: [{ rotate: "-18deg" }],
  },
  nopeStamp: {
    right: 20,
    borderColor: "#e74c3c",
    transform: [{ rotate: "18deg" }],
  },
  stampText: {
    fontSize: 22,
    fontWeight: "800",
  },
  likeStampText: {
    color: "#2ecc71",
  },
  nopeStampText: {
    color: "#e74c3c",
  },
});
