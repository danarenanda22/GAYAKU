import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Cart() {
  const nav = useNavigation();
  const [items, setItems] = useState([]);

  // LOAD CART
  useEffect(() => {
    if (!global.cart) global.cart = [];
    setItems([...global.cart]);

    // realtime listener FIX
    const interval = setInterval(() => {
      setItems([...global.cart]);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // UPDATE CART FIX
  const updateCart = (newCart) => {
    global.cart = [...newCart];
    setItems([...newCart]);
  };

  // MIN QTY
  const minusQty = (index) => {
    let newCart = [...global.cart];

    if (newCart[index].qty > 1) {
      newCart[index].qty -= 1;
    }

    updateCart(newCart);
  };

  // PLUS QTY
  const addQty = (index) => {
    let newCart = [...global.cart];
    newCart[index].qty += 1;
    updateCart(newCart);
  };

  // DELETE PRODUCT
  const removeItem = (index) => {
    let newCart = [...global.cart];
    newCart.splice(index, 1);
    updateCart(newCart);
  };

  // TOTAL
  const total = items.reduce((sum, item) => {
    const price = parseInt(item.price.replace(/\D/g, ""));
    return sum + price * item.qty;
  }, 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Text style={styles.title}>Keranjang</Text>

      <ScrollView style={{ paddingHorizontal: 15, marginTop: 10 }}>
        {items.map((item, index) => (
          <View key={index} style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.name}>{item.name}</Text>

              {item.category && <Text style={styles.sub}>{item.category}</Text>}

              {item.size && <Text style={styles.sub}>Size: {item.size}</Text>}

              <Text style={styles.price}>{item.price}</Text>

              {/* QTY */}
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => minusQty(index)}
                >
                  <Text style={styles.qtyText}>−</Text>
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>{item.qty}</Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => addQty(index)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* DELETE */}
            <TouchableOpacity onPress={() => removeItem(index)}>
              <Text style={styles.delete}>Hapus</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>Rp {total.toLocaleString()}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => nav.navigate("Checkout")}
        >
          <Text style={styles.checkoutText}>Lanjut ke Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 26,
    fontWeight: "700",
    margin: 15,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    elevation: 2,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 8,
  },
  name: { fontWeight: "700", fontSize: 15 },
  sub: { color: "#777", fontSize: 13 },
  price: {
    color: "#c8a000",
    fontWeight: "700",
    marginTop: 5,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#bbb",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: { fontSize: 18, fontWeight: "700" },
  qtyNumber: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: "700",
  },
  delete: {
    color: "red",
    fontWeight: "700",
    marginLeft: 10,
  },
  footer: {
    backgroundColor: "#fff",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 10,
  },
  totalLabel: { fontSize: 14, fontWeight: "600" },
  totalPrice: { fontSize: 18, fontWeight: "700", color: "#c8a000" },
  checkoutBtn: {
    backgroundColor: "#d5b000",
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
