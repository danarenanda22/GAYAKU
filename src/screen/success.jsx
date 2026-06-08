import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function Success() {
  const nav = useNavigation();
  const route = useRoute();

  const { method, total, name } = route.params;

  return (
    <ImageBackground
      source={{
        uri: "https://i.ibb.co/2gLh5MM/confetti-bg.png",
      }}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.container}>
        {/* ICON SUKSES */}
        <Image
          source={{ uri: "https://tse1.mm.bing.net/th/id/OIP.HU351TElUo4nk0OmS1HKXAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" }}
          style={styles.icon}
        />

        {/* JUDUL */}
        <Text style={styles.title}>Pesanan Berhasil!</Text>

        {/* SUBTITLE */}
        <Text style={styles.subtitle}>
          Terima kasih telah berbelanja. Pesananmu sedang kami proses.
        </Text>

        {/* BOX RINGKASAN */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Ringkasan Pesanan</Text>

          <Text style={styles.boxItem}>Nama: {name}</Text>
          <Text style={styles.boxItem}>Pembayaran: {method}</Text>
          <Text style={styles.boxItem}>
            Total: Rp {total.toLocaleString()}
          </Text>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.btn}
          onPress={() => nav.navigate("Tab")}
        >
          <Text style={styles.btnText}>Kembali ke Beranda</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "90%",
    alignItems: "center",
  },

  icon: {
    width: 100,
    height: 100,
    marginBottom: 15,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#000",
    marginTop: 10,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 15,
    color: "#444",
    marginTop: 8,
    marginBottom: 25,
    paddingHorizontal: 20,
  },

  box: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 30,
  },

  boxTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
  },

  boxItem: {
    fontSize: 15,
    color: "#333",
    marginTop: 4,
  },

  btn: {
    backgroundColor: "#000",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 50,
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
