import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function SyaratKetentuan() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Syarat & Ketentuan</Text>

      <Text style={styles.text}>
        Dengan menggunakan aplikasi GAYAKU, Anda menyetujui syarat berikut:
      </Text>

      <Text style={styles.bullet}>• Tidak melakukan penyalahgunaan aplikasi.</Text>
      <Text style={styles.bullet}>• Seluruh data yang diisi harus benar.</Text>
      <Text style={styles.bullet}>• Pembelian yang sudah diproses tidak bisa dibatalkan.</Text>
      <Text style={styles.bullet}>• Harga dapat berubah sewaktu-waktu.</Text>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 10 },
  bullet: { fontSize: 15, marginTop: 10 },
  text: { fontSize: 15, lineHeight: 22 },
});
