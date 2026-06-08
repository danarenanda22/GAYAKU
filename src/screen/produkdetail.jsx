import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProdukDetail() {
  const route = useRoute();
  const nav = useNavigation();

  // AMBIL TYPE!!
  const { name, price, image, desc, type } = route.params;

  const [selectedSize, setSelectedSize] = useState(null);

  // PRICE aman
  const numberPrice = parseInt(String(price).replace(/\D/g, "")) || 0;

  // ========================================================
  //        SISTEM UKURAN BERDASARKAN TYPE (FIX 100%)
  // ========================================================
  let autoSizes = [];

  if (type === "sepatu") {
    autoSizes = ["38", "39", "40", "41", "42", "43"];
  } else if (type === "kaos") {
    autoSizes = ["S", "M", "L", "XL", "XXL"];
  } else if (type === "celana") {
    autoSizes = ["27", "28", "29", "30", "31", "32", "33"];
  } else if (type === "sandal") {
    autoSizes = ["39", "40", "41", "42", "43", "44"];
  } else {
    autoSizes = []; // Tas & Aksesoris → tidak ada ukuran
  }

  const productObj = {
    name,
    price: `Rp ${numberPrice.toLocaleString()}`,
    priceNumber: numberPrice,
    image,
    desc,
    qty: 1,
    size: selectedSize,
    type,
  };

  if (!global.cart) global.cart = [];

  const addToCart = () => {
    if (autoSizes.length > 0 && !selectedSize) {
      alert("Pilih ukuran terlebih dahulu!");
      return;
    }

    const exist = global.cart.find(
      (p) => p.name === name && p.size === selectedSize
    );

    if (exist) exist.qty += 1;
    else global.cart.push(productObj);

    alert("Produk ditambahkan ke keranjang");
  };

  const buyNow = () => {
    if (autoSizes.length > 0 && !selectedSize) {
      alert("Pilih ukuran terlebih dahulu!");
      return;
    }

    nav.navigate("Checkout", {
      fromBuyNow: true,
      buyItem: productObj,
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Produk</Text>
        <View style={{ width: 20 }} />
      </View>

      <ScrollView style={styles.container}>
        <Image source={{ uri: image }} style={styles.bigImg} />

        <View style={styles.infoBox}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>Rp {numberPrice.toLocaleString()}</Text>

          {/* MUNCULKAN UKURAN HANYA JIKA PRODUKNYA PUNYA SIZE */}
          {autoSizes.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Pilih Ukuran</Text>

              <View style={styles.sizeRow}>
                {autoSizes.map((sz) => (
                  <TouchableOpacity
                    key={sz}
                    style={[
                      styles.sizeBtn,
                      selectedSize === sz && styles.sizeBtnActive,
                    ]}
                    onPress={() => setSelectedSize(sz)}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        selectedSize === sz && styles.sizeTextActive,
                      ]}
                    >
                      {sz}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <Text style={styles.desc}>{desc || "Tidak ada deskripsi"}</Text>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnCart} onPress={addToCart}>
            <Text style={styles.btnCartText}>+ Keranjang</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnBuy} onPress={buyNow}>
            <Text style={styles.btnBuyText}>Beli Sekarang</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    height: 60,
  },
  backArrow: { fontSize: 30, width: 30 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },

  container: { backgroundColor: "#fff" },
  bigImg: { width: "100%", height: 350 },
  infoBox: { padding: 20 },

  name: { fontSize: 22, fontWeight: "700" },
  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#ff3b30",
    marginBottom: 20,
  },

  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },

  sizeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
    gap: 10,
  },
  sizeBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  sizeBtnActive: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  sizeText: { fontSize: 16, fontWeight: "600" },
  sizeTextActive: { color: "#fff" },

  desc: { fontSize: 15, color: "#666", lineHeight: 22 },

  btnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  btnCart: {
    width: "48%",
    backgroundColor: "#eee",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  btnCartText: { fontSize: 16, fontWeight: "600" },

  btnBuy: {
    width: "48%",
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  btnBuyText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
