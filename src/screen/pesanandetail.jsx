import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function PesananDetail() {
  const route = useRoute();
  const nav = useNavigation();

  const { order } = route.params;

  const receiver = order.receiver || {};
  const items = order.items || [];
  const method = order.method || "-";
  const total = Number(order.total) || 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* ===== HEADER SAMA PERSIS DENGAN PRODUKDETAIL ===== */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detail Pesanan</Text>

        <View style={{ width: 20 }} />
      </View>

      <ScrollView style={styles.container}>
        {/* DATA PENERIMA */}
        <Text style={styles.sectionTitle}>Data Penerima</Text>
        <View style={styles.box}>
          <Text style={styles.row}>Nama: {receiver.name}</Text>
          <Text style={styles.row}>Telepon: {receiver.phone}</Text>
          <Text style={styles.row}>Alamat: {receiver.address}</Text>
        </View>

        {/* PRODUK */}
        <Text style={styles.sectionTitle}>Daftar Produk</Text>
        <View style={styles.box}>
          {items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <Image source={{ uri: item.image }} style={styles.thumb} />

              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQty}>x{item.qty}</Text>
              </View>

              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>
          ))}
        </View>

        {/* PEMBAYARAN */}
        <Text style={styles.sectionTitle}>Pembayaran</Text>
        <View style={styles.box}>
          <Text style={styles.row}>Metode: {method}</Text>
          <Text style={styles.row}>
            Total Pembayaran: Rp {total.toLocaleString()}
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  /* === HEADER mirip ProdukDetail === */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    height: 60,
  },

  backArrow: {
    fontSize: 30,
    width: 30,
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },

  container: { backgroundColor: "#fff" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 20,
  },

  box: {
    backgroundColor: "#fff",
    padding: 15,
    marginHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 15,
  },

  row: {
    fontSize: 15,
    marginBottom: 6,
  },

  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  thumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 15,
  },

  itemName: {
    fontWeight: "700",
    fontSize: 15,
  },

  itemQty: {
    color: "#777",
    marginTop: 2,
  },

  itemPrice: {
    fontWeight: "700",
  },
});
