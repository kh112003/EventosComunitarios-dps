import { NavigationContainer } from "@react-navigation/native";
import React, { useEffect } from "react";
import { LogBox, Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import "./src/services/firebase";

LogBox.ignoreLogs(["Setting a timer"]);

export default function App() {
  useEffect(() => {
  }, []);

  const Root: any = Platform.OS === "android" ? GestureHandlerRootView : React.Fragment;

  return (
    <SafeAreaProvider>
      <Root style={{ flex: 1 }}>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </Root>
    </SafeAreaProvider>
  );
}