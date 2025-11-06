import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b14",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    alignItems: "center",
  },
  input: {
    borderColor: "#6a5acd",
    borderWidth: 1,
    borderRadius: 10,
    color: "#fff",
    width: "60%",
    textAlign: "center",
    fontSize: 20,
    marginBottom: 20,
    padding: 8,
  },
  timerContainer: {
    backgroundColor: "#1e1e2f",
    padding: 40,
    borderRadius: 20,
    marginBottom: 30,
  },
  timerTexto: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "bold",
  },
  alerta: {
    backgroundColor: "#b22222",
  },
  botoes: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 30,
  },
  botao: {
    backgroundColor: "#6a5acd",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  estatisticas: {
    alignItems: "center",
  },
  textoEstatistica: {
    color: "#aaa",
    fontSize: 16,
    marginTop: 5,
  },
 mensagemFinal: {
  fontSize: 22,
  fontWeight: "bold",
  color: "#34af49ff",
  textAlign: "center", 
  alignSelf: "center", 
  marginTop: 20,
},
  
});
