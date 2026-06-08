import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Tentang() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Tentang GAYAKU</Text>

      <Text style={styles.text}>
        GAYAKU adalah aplikasi e-commerce fashion modern yang menyediakan sepatu,
        pakaian, celana, tas, dan aksesoris dengan harga terbaik.{"\n"}
        {"\n"}
        Misi kami adalah memberikan pengalaman belanja cepat, mudah, dan nyaman
        untuk semua pengguna di Indonesia.
      </Text>

      <Text style={styles.subtitle}>Versi Aplikasi</Text>
      <Text style={styles.text}>v1.0.0</Text>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 10 },
  subtitle: { fontSize: 18, fontWeight: "700", marginTop: 20 },
  text: { fontSize: 15, lineHeight: 22, marginTop: 5 },
});
