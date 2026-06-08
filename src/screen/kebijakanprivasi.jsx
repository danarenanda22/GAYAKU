import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function KebijakanPrivasi() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Kebijakan Privasi</Text>

      <Text style={styles.text}>
        Kami menghargai privasi Anda. Data pengguna seperti nama, email, dan
        alamat disimpan dengan aman dan hanya digunakan untuk keperluan layanan aplikasi.
      </Text>

      <Text style={styles.subtitle}>Data Yang Kami Kumpulkan</Text>
      <Text style={styles.bullet}>• Informasi akun</Text>
      <Text style={styles.bullet}>• Alamat pengiriman</Text>
      <Text style={styles.bullet}>• Riwayat transaksi</Text>

      <Text style={styles.subtitle}>Keamanan</Text>
      <Text style={styles.text}>
        Kami menggunakan teknologi enkripsi dan penyimpanan aman untuk melindungi informasi Anda.
      </Text>

      <View style={{ height: 60 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 10 },
  subtitle: { fontSize: 18, fontWeight: "700", marginTop: 20 },
  bullet: { fontSize: 15, marginTop: 8 },
  text: { fontSize: 15, lineHeight: 22, marginTop: 5 },
});
