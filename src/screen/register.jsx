import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Register({ navigation }) {
  const [username, setUsername] = useState("halodek@gmail.com");
  const [password, setPassword] = useState("12345678");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (username !== "halodek@gmail.com" || password !== "12345678") {
      setError("Username atau password salah!");
      return;
    }

    setError("");
    navigation.replace("Tab");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buat Akun</Text>
      <Text style={styles.subtitle}>Silakan daftar untuk melanjutkan</Text>

      {/* Username */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        placeholder="Masukkan email"
        placeholderTextColor="#aaa"
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.passWrapper}>
        <TextInput
          style={styles.inputPass}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPass}
          placeholder="Masukkan password"
          placeholderTextColor="#aaa"
        />
        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
          <Text style={{ fontSize: 18 }}>{showPass ? "🙈" : "👁️"}</Text>
        </TouchableOpacity>
      </View>

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity style={styles.btn} onPress={handleRegister}>
        <Text style={styles.btnText}>Daftar Sekarang</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.loginText}>Sudah punya akun? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 80,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
  },

  subtitle: {
    color: "#666",
    marginTop: 5,
    marginBottom: 30,
  },

  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
    marginLeft: 2,
  },

  input: {
    width: "100%",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    fontSize: 15,
  },

  passWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 15,
  },

  inputPass: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
  },

  error: {
    color: "red",
    marginBottom: 10,
  },

  btn: {
    backgroundColor: "#000",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  loginText: {
    marginTop: 20,
    textAlign: "center",
    color: "#1e90ff",
    fontWeight: "500",
  },
});
