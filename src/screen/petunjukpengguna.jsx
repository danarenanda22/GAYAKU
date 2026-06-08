import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function PetunjukPengguna() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Petunjuk Pengguna</Text>

      <Text style={styles.subtitle}>1. Cara Membuat Akun</Text>
      <Text style={styles.text}>
        - Buka aplikasi dan masuk ke halaman Login.{"\n"}
        - Pilih Register untuk membuat akun baru.{"\n"}
        - Isi nama, email, dan kata sandi lalu klik daftar.
      </Text>

      <Text style={styles.subtitle}>2. Cara Melakukan Pemesanan</Text>
      <Text style={styles.text}>
        - Pilih produk dari halaman beranda atau kategori.{"\n"}
        - Masuk ke halaman detail produk.{"\n"}
        - Pilih ukuran (jika tersedia), lalu klik “+ Keranjang” atau “Beli Sekarang”.
      </Text>

      <Text style={styles.subtitle}>3. Cara Melihat Pesanan</Text>
      <Text style={styles.text}>
        - Masuk ke menu Profil / Akun.{"\n"}
        - Pilih menu “Riwayat Pesanan”.
      </Text>

      <Text style={styles.subtitle}>4. Pengaturan Akun</Text>
      <Text style={styles.text}>
        - Buka menu Profil.{"\n"}
        - Klik “Edit Akun” untuk mengganti informasi profil.
      </Text>

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },

  title: { fontSize: 24, fontWeight: "700", marginBottom: 15 },

  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 15,
    marginBottom: 5,
  },

  text: {
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
  },
});
