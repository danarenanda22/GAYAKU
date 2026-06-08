import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Notif() {
  const nav = useNavigation();
  const [list, setList] = useState([]);

  useEffect(() => {
    if (!global.notifications) global.notifications = [];
    setList([...global.notifications]);
  }, []);

  const icons = {
    "E-Wallet": "https://w7.pngwing.com/pngs/223/716/png-transparent-digital-wallet-computer-icons-coin-purse-loyalty-program-wallet-text-rectangle-logo.png",
    "Transfer Bank": "https://w7.pngwing.com/pngs/223/716/png-transparent-digital-wallet-computer-icons-coin-purse-loyalty-program-wallet-text-rectangle-logo.png",
    QRIS: "https://w7.pngwing.com/pngs/223/716/png-transparent-digital-wallet-computer-icons-coin-purse-loyalty-program-wallet-text-rectangle-logo.png",
    COD: "https://icon-icons.com/icons2/1558/PNG/512/353403-cart_107514.png",
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>
      <Text style={styles.title}>Notifikasi</Text>

      {list.map((n, i) => (
        <TouchableOpacity
          key={i}
          style={styles.card}
          onPress={() => nav.navigate("NotifDetail", { data: n })}
        >
          <Image
            source={{ uri: icons[n.method] }}
            style={styles.icon}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{n.title}</Text>
            <Text style={styles.cardSub}>{n.subtitle}</Text>
            <Text style={styles.time}>{n.time}</Text>
          </View>

          <View style={styles.dot} />
        </TouchableOpacity>
      ))}

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  card: {
    flexDirection: "row",
    padding: 15,
    borderRadius: 15,
    backgroundColor: "#fff7dd",
    borderWidth: 1,
    borderColor: "#f0e3b0",
    marginBottom: 15,
    elevation: 3,
  },
  icon: { width: 40, height: 40, marginRight: 12 },
  cardTitle: { fontSize: 16, fontWeight: "700" },
  cardSub: { color: "#444", marginTop: 3 },
  time: { marginTop: 5, fontSize: 12, color: "#777" },
  dot: {
    width: 10,
    height: 10,
    backgroundColor: "#d4a600",
    borderRadius: 20,
    marginLeft: 10,
    marginTop: 5,
  },
});
