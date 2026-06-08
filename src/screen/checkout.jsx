import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Checkout() {
  const nav = useNavigation();
  const route = useRoute();

  const [items, setItems] = useState([]);
  const [receiver, setReceiver] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const [payMethod, setPayMethod] = useState("COD");
  const [ewallet, setEwallet] = useState(null);

  useEffect(() => {
    if (route.params?.fromBuyNow) {
      const item = route.params?.buyItem;

      setItems([
        {
          name: item.name,
          priceNumber: item.priceNumber,
          price: item.price,
          qty: item.qty,
          image: item.image,
          size: item.size || null,
        },
      ]);
    } else {
      if (!global.cart) global.cart = [];

      const safeCart = global.cart.map((item) => ({
        name: item.name,
        priceNumber: item.priceNumber,
        price: item.price,
        qty: item.qty,
        image: item.image,
        size: item.size || null,
      }));

      setItems(safeCart);
    }
  }, []);

  // TOTAL AMAN
  const finalTotal = items.reduce((sum, item) => {
    const p = Number(item.priceNumber) || 0;
    const q = Number(item.qty) || 1;
    return sum + p * q;
  }, 0);

  const submitOrder = () => {
    if (!receiver.name || !receiver.phone || !receiver.address) {
      alert("Lengkapi data penerima!");
      return;
    }

    let finalMethod = payMethod;
    if (payMethod === "E-Wallet") finalMethod = ewallet || "E-Wallet";

    // NOTIFICATION
    global.notifications.push({
      title:
        finalMethod === "COD"
          ? "Pesanan berhasil dibuat"
          : "Menunggu pembayaran",
      subtitle:
        finalMethod === "COD"
          ? `Pesanan atas nama ${receiver.name} telah dibuat.`
          : `Selesaikan pembayaran melalui ${finalMethod}.`,
      method: finalMethod,
      time: new Date().toLocaleString(),
      total: finalTotal,
      items,
    });

    // ORDERS
    global.orders.push({
      receiver,
      items,
      total: finalTotal,
      method: finalMethod,
      date: new Date(),
    });

    nav.replace("Success", {
      method: finalMethod,
      total: finalTotal,
      receiver,
      name: receiver.name,
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView style={styles.container}>
        <Text style={styles.sectionTitle}>Data Penerima</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nama</Text>
          <TextInput
            style={styles.input}
            placeholder="Nama penerima"
            value={receiver.name}
            onChangeText={(t) => setReceiver({ ...receiver, name: t })}
          />

          <Text style={styles.label}>Telepon</Text>
          <TextInput
            style={styles.input}
            keyboardType="number-pad"
            placeholder="08xxxxxxxx"
            value={receiver.phone}
            onChangeText={(t) => setReceiver({ ...receiver, phone: t })}
          />

          <Text style={styles.label}>Alamat</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            multiline
            placeholder="Alamat lengkap"
            value={receiver.address}
            onChangeText={(t) => setReceiver({ ...receiver, address: t })}
          />
        </View>

        <Text style={styles.sectionTitle}>Metode Pembayaran</Text>

        <View style={styles.payGrid}>
          {["COD", "Transfer Bank", "QRIS", "E-Wallet"].map((m) => (
            <TouchableOpacity
              key={m}
              style={[styles.payBtn, payMethod === m && styles.payBtnActive]}
              onPress={() => setPayMethod(m)}
            >
              <Text
                style={[
                  styles.payBtnText,
                  payMethod === m && styles.payBtnTextActive,
                ]}
              >
                {m}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {payMethod === "E-Wallet" && (
          <>
            <Text style={styles.sectionTitle}>Pilih E-Wallet</Text>

            <View style={styles.ewalletRow}>
              {[
                {
                  name: "Dana",
                  icon: "https://clipground.com/images/dana-logo-3.png",
                },
                {
                  name: "Gopay",
                  icon: "https://downloadr2.apkmirror.com/wp-content/uploads/2024/10/50/670c8db32acb9_com.gojek.gopay-384x384.png",
                },
                {
                  name: "OVO",
                  icon: "https://1.bp.blogspot.com/-YZb4sqBo4wM/XqcBd4qYwVI/AAAAAAAAAQg/8F60s1NOLJcNGFGRryqYQw_wvxg6d6VtQCLcBGAsYHQ/s1600/OVO%2B%255Bwww.blogovector.com%255D.png",
                },
              ].map((w) => (
                <TouchableOpacity
                  key={w.name}
                  style={[
                    styles.walletBtn,
                    ewallet === w.name && styles.walletBtnActive,
                  ]}
                  onPress={() => setEwallet(w.name)}
                >
                  <Image source={{ uri: w.icon }} style={styles.walletIcon} />
                  <Text
                    style={[
                      styles.walletText,
                      ewallet === w.name && { color: "#fff" },
                    ]}
                  >
                    {w.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>Ringkasan Pesanan</Text>

        <View style={styles.summaryCard}>
          {items.map((item, i) => (
            <View key={i} style={styles.summaryRow}>
              <View>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemSub}>x{item.qty}</Text>
                {item.size && (
                  <Text style={styles.itemSub}>Ukuran: {item.size}</Text>
                )}
              </View>

              <Text style={styles.itemPrice}>
                Rp {item.priceNumber.toLocaleString()}
              </Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalPrice}>
              Rp {finalTotal.toLocaleString()}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.orderBtn} onPress={submitOrder}>
          <Text style={styles.orderText}>Buat Pesanan</Text>
        </TouchableOpacity>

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

  container: { backgroundColor: "#fff", padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginVertical: 10 },

  card: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  label: { fontWeight: "600" },
  input: {
    backgroundColor: "#f6f6f6",
    borderRadius: 10,
    padding: 12,
    marginTop: 5,
    marginBottom: 12,
  },

  payGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  payBtn: {
    width: "48%",
    backgroundColor: "#eee",
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  payBtnActive: { backgroundColor: "#000" },
  payBtnText: { fontSize: 15, fontWeight: "600" },
  payBtnTextActive: { color: "#fff" },

  ewalletRow: { flexDirection: "row", justifyContent: "space-between" },
  walletBtn: {
    width: "32%",
    paddingVertical: 15,
    borderRadius: 12,
    backgroundColor: "#f1f1f1",
    alignItems: "center",
  },
  walletBtnActive: { backgroundColor: "#000" },
  walletIcon: { width: 40, height: 40, marginBottom: 6 },
  walletText: { fontWeight: "700" },

  summaryCard: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  itemName: { fontWeight: "700" },
  itemSub: { color: "#777" },
  itemPrice: { fontWeight: "700" },

  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#eee",
    marginTop: 12,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalLabel: { fontSize: 16, fontWeight: "700" },
  totalPrice: { fontSize: 17, fontWeight: "700", color: "#c79a00" },

  orderBtn: {
    marginTop: 25,
    backgroundColor: "#d5b000",
    padding: 17,
    borderRadius: 30,
    alignItems: "center",
  },
  orderText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
