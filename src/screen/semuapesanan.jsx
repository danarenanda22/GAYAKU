import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

export default function SemuaPesanan({ navigation }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!global.orders) global.orders = [];
    setOrders([...global.orders]);
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Semua Pesanan</Text>

      {orders.length === 0 && (
        <Text style={styles.empty}>Belum ada pesanan.</Text>
      )}

      {orders.map((order, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() =>
            navigation.navigate("PesananDetail", { order })
          }
        >
          <View style={styles.row}>
            {/* Thumbnail Item */}
            <Image
              source={{ uri: order.items[0]?.image }}
              style={styles.thumb}
            />

            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={styles.orderName}>
                {order.items[0]?.name}
              </Text>

              <Text style={styles.orderQty}>
                {order.items.length} produk
              </Text>

              <Text style={styles.orderMethod}>
                Metode: {order.method}
              </Text>
            </View>

            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.price}>
                Rp {order.total.toLocaleString()}
              </Text>
              <Text style={styles.seeDetail}>Lihat Detail ›</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", flex: 1, padding: 20 },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: 40,
    fontSize: 16,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  thumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 15,
  },

  orderName: {
    fontSize: 16,
    fontWeight: "700",
  },

  orderQty: {
    color: "#777",
    marginTop: 3,
  },

  orderMethod: {
    color: "#555",
    marginTop: 3,
  },

  price: {
    fontWeight: "700",
    marginBottom: 5,
  },

  seeDetail: {
    color: "#d19d00",
    fontWeight: "700",
  },
});
