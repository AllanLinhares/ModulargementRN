import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const API_URL = "http://localhost:8000"; // se estiver no emulador Android; em dispositivo físico use o IP da máquina

export default function LlmScreen() {
  const [pergunta, setPergunta] = useState("");
  const [resposta, setResposta] = useState("");

  async function handlePerguntar() {
    try {
      const response = await fetch(`${API_URL}/pergunta`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: pergunta }),
      });

      if (!response.ok) {
        throw new Error("Erro ao consultar a API");
      }

      const data = await response.json();
      setResposta(data.answer); // supondo que o backend retorne { "answer": "..." }
    } catch (error) {
      console.error(error);
      setResposta("Erro ao obter resposta");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pergunte ao LLM</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua pergunta"
        value={pergunta}
        onChangeText={setPergunta}
      />

      <TouchableOpacity style={styles.button} onPress={handlePerguntar}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>

      <Text style={styles.resposta}>{resposta}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
    color: "#008080",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#008080",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  resposta: {
    fontSize: 16,
    color: "#333",
    marginTop: 12,
    textAlign: "center",
  },
});
