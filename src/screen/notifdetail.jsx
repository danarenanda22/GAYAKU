import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function NotifDetail() {
  const route = useRoute();
  const nav = useNavigation();

  const data = route.params?.data || {};
  const {
    title,
    subtitle,
    method,
    name,
    items = [],
    total = 0,
    time,
  } = data;

  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    setOrderId(`LXV-${rand}`);
  }, []);

  const status =
    method === "COD" ? "Pesanan Berhasil Dibuat" : "Menunggu Pembayaran";

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />

      {/* HEADER MODEL CHECKOUT */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detail Notifikasi</Text>

        <View style={{ width: 30 }} />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* ICON & STATUS */}
        <View style={styles.centerBox}>
          <Image
            source={{
              uri:
                method === "COD"
                  ? "https://i.ibb.co/SQcG0g0/cart.png"
                  : "https://i.ibb.co/4VYfN8k/wallet.png",
            }}
            style={styles.bigIcon}
          />

          <Text style={styles.mainTitle}>{title}</Text>
          <Text style={styles.time}>{time}</Text>
        </View>

        {/* BOX PESAN */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Pesan</Text>
          <Text style={styles.message}>{subtitle}</Text>
        </View>

        {/* DETAIL PESANAN */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Detail Pesanan</Text>

          <View style={styles.row}>
            <Text style={styles.key}>ID Pesanan</Text>
            <Text style={styles.value}>{orderId}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>Nama Pemesan</Text>
            <Text style={styles.value}>{name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>Metode Pembayaran</Text>
            <Text style={styles.value}>{method}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>Tanggal Checkout</Text>
            <Text style={styles.value}>{time}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>Status</Text>
            <Text style={[styles.value, { fontWeight: "700" }]}>{status}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.key}>Total Harga</Text>
            <Text style={[styles.value, { color: "#c89f00", fontWeight: "700" }]}>
              Rp {Number(total).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* PRODUK */}
        <View style={styles.box}>
          <Text style={styles.boxTitle}>Produk yang dipesan</Text>

          {items.map((item, i) => {
            const p =
              Number(item.priceNumber) ||
              Number(String(item.price).replace(/\D/g, "")) ||
              0;

            return (
              <View key={i} style={styles.itemRow}>
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productPrice}>
                  x{item.qty} — Rp {p.toLocaleString()}
                </Text>
              </View>
            );
          })}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  /* HEADER MIRIP CHECKOUT */
  header: {
    height: 70, // tidak terlalu tinggi, tidak terlalu pendek
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
    marginBottom: 10,
  },

  back: {
    fontSize: 26,
    width: 30,
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },

  centerBox: {
    alignItems: "center",
    marginBottom: 20,
  },

  bigIcon: {
    width: 70,
    height: 70,
    tintColor: "#d2a000",
    marginBottom: 10,
  },

  mainTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  time: {
    color: "#777",
    marginTop: 5,
  },

  box: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    marginBottom: 20,
  },

  boxTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 12,
  },

  message: {
    fontSize: 15,
    color: "#444",
    lineHeight: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  key: {
    fontSize: 15,
    color: "#444",
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
  },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  productName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },

  productPrice: {
    fontSize: 15,
    fontWeight: "600",
    color: "#444",
  },
});
