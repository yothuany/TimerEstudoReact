import React, { useState, useEffect, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, Vibration } from "react-native";
import TimerDisplay from "../components/TimerDisplay";
import { styles } from "../styles/styles";
import { Audio } from "expo-av";


export default function HomeScreen() {
  const [tempoInicial, setTempoInicial] = useState(25);
  const [segundosRestantes, setSegundosRestantes] = useState(tempoInicial * 60);
  const [ativo, setAtivo] = useState(false);
  const [sessoesCompletas, setSessoesCompletas] = useState(0);
  const [tempoTotal, setTempoTotal] = useState(0);

  const ajustandoTempo = useRef(false);

  useEffect(() => {
  let intervalo = null;

  if (ativo && segundosRestantes > 0) {
    intervalo = setInterval(() => {
      setSegundosRestantes((prev) => prev - 1);
      setTempoTotal((prev) => prev + 1);
    }, 1000);
  }

  if (segundosRestantes === 0 && !ajustandoTempo.current) {
    setAtivo(false);
    setSessoesCompletas((prev) => prev + 1);
    Vibration.vibrate([500, 500, 500]);
    playSound(); 
  }

  return () => clearInterval(intervalo);
}, [ativo, segundosRestantes]);


  function formatarTempo(segundos) {
    const minutos = String(Math.floor(segundos / 60)).padStart(2, "0");
    const seg = String(segundos % 60).padStart(2, "0");
    return `${minutos}:${seg}`;
  }

  const iniciar = () => setAtivo(true);
  const pausar = () => setAtivo(false);
  const resetar = () => {
    setAtivo(false);
    setSegundosRestantes(tempoInicial * 60);
  };


const playSound = async () => {
  try {
    const { sound } = await Audio.Sound.createAsync(
      require("../sound/ding.mp3") 
    );

    let count = 1;
    await sound.playAsync();

    sound.setOnPlaybackStatusUpdate(async (status) => {
      if (status.didJustFinish && count < 2) { 
        count++;
        await sound.replayAsync();
      } else if (status.didJustFinish) {
        await sound.unloadAsync();
      }
    });
  } catch (error) {
    console.log("Erro ao tocar som:", error);
  }
};


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🎯Temporizador de Estudo</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(tempoInicial)}
        onFocus={() => (ajustandoTempo.current = true)} 
        onBlur={() => (ajustandoTempo.current = false)} 
        onChangeText={(t) => {
          const valor = Number(t) || 0;
          setTempoInicial(valor);
          setSegundosRestantes(valor * 60);
        }}
        placeholder="Minutos"
        placeholderTextColor="#999"
      />

      <TimerDisplay
        tempo={formatarTempo(segundosRestantes)}
        alerta={segundosRestantes <= 60}
      />

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botao} onPress={iniciar}>
          <Text style={styles.textoBotao}>Iniciar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botao} onPress={pausar}>
          <Text style={styles.textoBotao}>Pausar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botao} onPress={resetar}>
          <Text style={styles.textoBotao}>Resetar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.estatisticas}>
        <Text style={styles.textoEstatistica}>✅ Sessões completas: {sessoesCompletas}</Text>
        <Text style={styles.textoEstatistica}>
          ⏰ Tempo total estudado: {(tempoTotal / 60).toFixed(1)} min
        </Text>
      </View>

      {segundosRestantes === 0 && !ajustandoTempo.current && (
        <Text style={styles.mensagemFinal}>🎉 Tempo encerrado! Bom trabalho!</Text>
      )}
    </View>
  );
}
