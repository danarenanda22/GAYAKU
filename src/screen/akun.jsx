import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Akun() {
  const nav = useNavigation();

  const logout = () => {
    Alert.alert(
      "Keluar Akun",
      "Apakah kamu yakin ingin keluar?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Keluar",
          style: "destructive",
          onPress: () => {
            // GANTI "Login" sesuai nama halaman login kamu
            nav.replace("Login");
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER USER */}
      <View style={styles.headerBox}>
        <View style={styles.row}>
          <Image
            source={{
              uri: "https://tse3.mm.bing.net/th/id/OIP.rg85NFsS0GvKK7yzni23wAHaNL?rs=1&pid=ImgDetMain&o=7&rm=3",
            }}
            style={styles.avatar}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Nama Pengguna</Text>
            <Text style={styles.email}>email@gmail.com</Text>
          </View>

          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => nav.navigate("EditAkun")}
          >
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* PESANAN SAYA */}
      <Text style={styles.sectionTitle}>Pesanan Saya</Text>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => nav.navigate("SemuaPesanan")}
      >
        <Text style={styles.menuText}>Riwayat Pesanan</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      {/* BANTUAN */}
      <Text style={styles.sectionTitle}>Bantuan & Informasi</Text>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => nav.navigate("PetunjukPengguna")}
      >
        <Text style={styles.menuText}>Petunjuk Pengguna</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => nav.navigate("Bantuan")}
      >
        <Text style={styles.menuText}>Bantuan</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      {/* TENTANG */}
      <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => nav.navigate("Tentang")}
      >
        <Text style={styles.menuText}>Tentang GAYAKU</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => nav.navigate("SyaratKetentuan")}
      >
        <Text style={styles.menuText}>Syarat & Ketentuan</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => nav.navigate("KebijakanPrivasi")}
      >
        <Text style={styles.menuText}>Kebijakan Privasi</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      {/* ======================= */}
      {/* TOMBOL KELUAR (LOGOUT) */}
      {/* ======================= */}
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Keluar</Text>
      </TouchableOpacity>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  headerBox: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },

  row: { flexDirection: "row", alignItems: "center" },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 50,
    marginRight: 15,
  },

  name: { fontSize: 18, fontWeight: "700" },

  email: { color: "#777", marginTop: 3 },

  editBtn: {
    backgroundColor: "#f7e9b0",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },

  editText: { color: "#b58a00", fontWeight: "700" },

  sectionTitle: {
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 20,
    fontSize: 16,
    fontWeight: "700",
  },

  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    backgroundColor: "#fff",
    justifyContent: "space-between",
  },

  menuText: { fontSize: 15 },

  arrow: { fontSize: 20, color: "#999", marginTop: -3 },

  logoutBtn: {
    marginTop: 30,
    marginHorizontal: 20,
    backgroundColor: "#ff3b30",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
