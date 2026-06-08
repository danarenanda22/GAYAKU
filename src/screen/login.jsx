import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Login() {
  const nav = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>GAYAKU</Text>

      <Text style={styles.subtitle}>Temukan style terbaikmu</Text>

      <View style={styles.btnGroup}>

        <TouchableOpacity
          style={styles.btnPrimary}
          onPress={() => nav.navigate("Register")}
        >
          <Text style={styles.btnPrimaryText}>Login dengan Email</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnSocial}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/300/300221.png" }}
            style={styles.icon}
          />
          <Text style={styles.btnSocialText}>Login dengan Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btnSocial, { backgroundColor: "#1877F2" }]}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/733/733547.png" }}
            style={styles.icon}
          />
          <Text style={[styles.btnSocialText, { color: "#fff" }]}>
            Login dengan Facebook
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  brand: {
    fontSize: 42,
    fontWeight: "800",
    color: "#000",
    letterSpacing: 1,
  },

  subtitle: {
    marginTop: 5,
    fontSize: 15,
    color: "#888",
    marginBottom: 50,
  },

  btnGroup: {
    width: "100%",
    gap: 15,
  },

  btnPrimary: {
    backgroundColor: "#000",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  btnPrimaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  btnSocial: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#f1f1f1",
    paddingVertical: 14,
    borderRadius: 14,
    justifyContent: "center",
  },
  btnSocialText: {
    fontSize: 15,
    color: "#000",
    fontWeight: "600",
  },

  icon: {
    width: 22,
    height: 22,
  },
});
