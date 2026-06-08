import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Bantuan() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Pusat Bantuan</Text>

      <Text style={styles.subtitle}>Pertanyaan Umum</Text>
      <Text style={styles.text}>
        ❓ Tidak bisa login {"\n"}
        ✔ Pastikan email & password benar.{"\n"}
        ✔ Gunakan fitur “Lupa Password” jika lupa.
      </Text>

      <Text style={styles.text}>
        ❓ Barang tidak muncul {"\n"}
        ✔ Cek koneksi internet Anda.{"\n"}
        ✔ Tutup aplikasi lalu buka kembali.
      </Text>

      <Text style={styles.subtitle}>Butuh Bantuan Langsung?</Text>
      <Text style={styles.text}>
        Email Support: support@gayaku.id {"\n"}
        WhatsApp: 0812-3456-7890
      </Text>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20 },
  subtitle: { fontSize: 18, fontWeight: "700", marginTop: 20 },
  text: { fontSize: 15, lineHeight: 22, marginTop: 5 },
});
