import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

const API_URL = "http://localhost:8001/login";

// GoogleSignin.configure({
//   iosClientId:
//     "544777953239-3j817hg27ifuvdgdcb96e2imjd7er0ro.apps.googleusercontent.com",
// });

export default function HomeScreen() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [auth, setAuth] = useState(null);
  const [userInfo, setUserInfo] = useState(null);

  // const [estadoAtual, setEstadoAtual] = useState(new ModuloDashboard());
  // const [selectedModuleId, setSelectedModuleId] = useState("dashboard");

  // useEffect(() => {
  //   if (auth) {
  //     estadoAtual.carregarDados();
  //   }
  // }, [auth, estadoAtual]);

  useEffect(() => {
    const fetchUser = async () => {
      if (auth?.access_token) {
        const response = await fetch(`${API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${auth.access_token}` },
        });
        const userData = await response.json();
        setUserInfo(userData);
      }
    };
    fetchUser();
  }, [auth]);

  // async function handleGoogleSignIn() {
  //   try {
  //     await GoogleSignin.hasPlayServices();
  //     const response = await GoogleSignin.signIn();

  //     if (isSuccessResponse(response)) {
  //       setAuth(response.data);
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  // function handleSelectModule(option) {
  //   setEstadoAtual(option.state);
  //   setSelectedModuleId(option.id);
  // }

  async function handleLogin() {
    try {
      const response = await fetch(`${API_URL}/token`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `username=${encodeURIComponent(usuario)}&password=${encodeURIComponent(senha)}`,
      });

      if (!response.ok) {
        throw new Error("Credenciais inválidas");
      }

      const data = await response.json();
      setAuth(data); // guarda o token JWT
    } catch (error) {
      console.error(error);
    }
  }
  async function handleRegister() {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: usuario, password: senha }),
    });
    const data = await response.json();
    console.log("Usuário registrado:", data);
  }

  return (
    <ScrollView contentContainerStyle={styles.backgroundColor}>
      {userInfo ? (
        <Text style={styles.success}>Bem-vindo, {userInfo.username}!</Text>
      ) : (
        <>
          <Text style={styles.title}>Entrar ao Modulargement</Text>
          <Text style={styles.subtitle}>
            Organize estudos, tarefas e receba dicas da IA
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Usuário"
            value={usuario}
            onChangeText={setUsuario}
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Criar conta</Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  backgroundColor: {
    flexGrow: 1,
    backgroundColor: "#fff",
    padding: 24,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#008080",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    width: "100%",
  },
  link: {
    color: "#008080",
    fontSize: 14,
    margin: 10,
  },
  button: {
    width: "100%",
    backgroundColor: "#008080",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  or: {
    textAlign: "center",
    marginVertical: 8,
    color: "#555",
  },
  moduleContainer: {
    width: "100%",
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
    color: "#004d66",
  },
  sectionSubtitle: {
    marginBottom: 12,
    color: "#555",
  },
  screenWrapper: {
    marginTop: 16,
  },
  success: {
    color: "green",
    fontSize: 16,
    marginTop: 12,
    fontWeight: "bold",
  },
  error: {
    color: "red",
    fontSize: 14,
    marginTop: 8,
  },
});
