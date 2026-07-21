import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View } from "react-native";

import { FloatingAssistantButton } from "@/components/FloatingAssistantButton";
import { useAuth } from "@/hooks/useAuth";
import { AuthNavigator } from "@/navigation/AuthNavigator";
import { navigationRef } from "@/navigation/navigationRef";
import { TabNavigator } from "@/navigation/TabNavigator";
import { AssistantScreen } from "@/screens/assistant/AssistantScreen";
import type { RootStackParamList } from "@/navigation/types";

const RootStack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isAuthenticated } = useAuth();

  return (
    <NavigationContainer ref={navigationRef}>
      <View style={{ flex: 1 }}>
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          {isAuthenticated ? (
            <>
              <RootStack.Screen name="Main" component={TabNavigator} />
              <RootStack.Screen
                name="Assistant"
                component={AssistantScreen}
                options={{ presentation: "modal", headerShown: true, title: "Assistant" }}
              />
            </>
          ) : (
            <RootStack.Screen name="Auth" component={AuthNavigator} />
          )}
        </RootStack.Navigator>
        {/* Hidden on auth screens; the assistant reads logged-in user data. */}
        {isAuthenticated && <FloatingAssistantButton />}
      </View>
    </NavigationContainer>
  );
}
