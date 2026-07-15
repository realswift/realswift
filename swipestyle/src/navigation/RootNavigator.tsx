import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { FiltersScreen } from "../screens/FiltersScreen";
import { PreferencesScreen } from "../screens/PreferencesScreen";
import { SwipeScreen } from "../screens/SwipeScreen";
import type { RootStackParamList } from "../types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Filters" component={FiltersScreen} />
        <Stack.Screen name="Swipe" component={SwipeScreen} />
        <Stack.Screen
          name="Preferences"
          component={PreferencesScreen}
          options={{ headerShown: true, title: "Voorkeuren" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
