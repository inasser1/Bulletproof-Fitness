import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AccountScreen } from "@/screens/account/AccountScreen";
import { AddFoodScreen } from "@/screens/food/AddFoodScreen";
import { FoodScreen } from "@/screens/food/FoodScreen";
import { AddWorkoutScreen } from "@/screens/fitness/AddWorkoutScreen";
import { FitnessScreen } from "@/screens/fitness/FitnessScreen";
import { OverviewScreen } from "@/screens/overview/OverviewScreen";
import type { FitnessStackParamList, FoodStackParamList, TabParamList } from "@/navigation/types";

const Tab = createBottomTabNavigator<TabParamList>();
const FitnessStack = createNativeStackNavigator<FitnessStackParamList>();
const FoodStack = createNativeStackNavigator<FoodStackParamList>();

// Fitness and Food each need a drill-in screen (Add Workout / Add Food), so
// they get their own stack. Overview and Account have no drill-ins yet, so
// they're registered directly on the tab navigator.
function FitnessStackNavigator() {
  return (
    <FitnessStack.Navigator>
      <FitnessStack.Screen name="Fitness" component={FitnessScreen} options={{ title: "Fitness" }} />
      <FitnessStack.Screen name="AddWorkout" component={AddWorkoutScreen} options={{ title: "Add Workout" }} />
    </FitnessStack.Navigator>
  );
}

function FoodStackNavigator() {
  return (
    <FoodStack.Navigator>
      <FoodStack.Screen name="Food" component={FoodScreen} options={{ title: "Food" }} />
      <FoodStack.Screen name="AddFood" component={AddFoodScreen} options={{ title: "Add Food" }} />
    </FoodStack.Navigator>
  );
}

export function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Overview" component={OverviewScreen} options={{ title: "Home" }} />
      <Tab.Screen name="FitnessTab" component={FitnessStackNavigator} options={{ title: "Fitness" }} />
      <Tab.Screen name="FoodTab" component={FoodStackNavigator} options={{ title: "Food" }} />
      <Tab.Screen name="Account" component={AccountScreen} options={{ title: "Account" }} />
    </Tab.Navigator>
  );
}
