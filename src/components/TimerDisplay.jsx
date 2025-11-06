import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles/styles";

export default function TimerDisplay({ tempo, alerta }) {
  return (
    <View style={[styles.timerContainer, alerta && styles.alerta]}>
      <Text style={styles.timerTexto}>{tempo}</Text>
    </View>
  );
}
