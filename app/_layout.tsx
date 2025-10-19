import InitialLayout from '@/components/InitialLayout';
import ClerkAndConvexProvider from '@/providers/ClerkAndConvexProvider';
import { useFonts } from "expo-font";
import * as NavigationBar from "expo-navigation-bar";
import { SplashScreen } from 'expo-router';
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

/*const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if(!publishableKey){
  throw new Error(
    "Missing Publishable key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY om your .env"
  );
}*/

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [fontsLoaded] = useFonts({
    //MonaspaceRadon: require("../assets/fonts/Monaspace-Radon-Var.ttf"),
    //Fascinate: require("../assets/fonts/Fascinate-Regular.ttf"),
    //Limelight: require("../assets/fonts/Limelight-Regular.ttf"),
    //Festive: require("../assets/fonts/Festive-Regular.ttf"),
    BBHSansBartle: require("../assets/fonts/BBHSansBartle-Regular.ttf"),
    //Delius: require("../assets/fonts/Delius-Regular.ttf"),
    Fredoka: require("../assets/fonts/Fredoka-Regular.ttf"),
    
  });

  /*if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }*/

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) await SplashScreen.hideAsync();
  }, [fontsLoaded]);

  useEffect(() => {
    if(Platform.OS === "android") {
      NavigationBar.setBackgroundColorAsync("#000000");
      NavigationBar.setButtonStyleAsync("light");
    }
  }, [])

  return (
    <ClerkAndConvexProvider>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: "#000" }} onLayout={onLayoutRootView}>
          <InitialLayout />
        </SafeAreaView>
      </SafeAreaProvider>
      <StatusBar style="light" />
    </ClerkAndConvexProvider>
    
    
  );
}
