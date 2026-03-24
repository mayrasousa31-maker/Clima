import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

export default function App() {
  const [cidade, setCidade] = useState("");
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  const API_KEY = "798768efc2fde5812316d5a99ebf28c2";

  const buscarClima = async () => {
    if (!cidade.trim()) {
      setErro("Digite uma cidade!");
      return;
    }

    setLoading(true);
    setErro("");
    setDados(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${API_KEY}&units=metric&lang=pt_br`
      );

      if (!response.ok) {
        throw new Error("Cidade não encontrada");
      }

      const data = await response.json();
      setDados(data);
    } catch (err) {
      setErro(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌤️ Clima Agora</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a cidade..."
        value={cidade}
        onChangeText={setCidade}
      />

      <TouchableOpacity style={styles.button} onPress={buscarClima}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#fff" />}

      {erro ? <Text style={styles.error}>{erro}</Text> : null}

      {dados && (
        <View style={styles.card}>
          <Text style={styles.city}>{dados.name}</Text>
          <Text style={styles.temp}>{dados.main.temp}°C</Text>
          <Text style={styles.desc}>
            {dados.weather[0].description}
          </Text>

          <Text>🌡️ Sensação: {dados.main.feels_like}°C</Text>
          <Text>💧 Umidade: {dados.main.humidity}%</Text>
          <Text>🌬️ Vento: {dados.wind.speed} m/s</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e3c72",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#00c6ff",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    marginTop: 20,
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
  },
  temp: {
    fontSize: 40,
    fontWeight: "bold",
  },
  desc: {
    fontSize: 16,
    marginBottom: 10,
    textTransform: "capitalize",
  },
  error: {
    color: "#ff4d4d",
    textAlign: "center",
    marginTop: 10,
  },
});