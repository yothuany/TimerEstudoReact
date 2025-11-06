import React from "react";
import { SafeAreaView } from "react-native";
import HomeScreen from "./src/screens/HomeScreen";
import { Audio } from "expo-av";


export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0b0b14" }}>
      <HomeScreen />
    </SafeAreaView>
  );
}
