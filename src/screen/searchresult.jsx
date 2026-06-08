import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import categories from "../data/categories";

export default function SearchResult() {
  const nav = useNavigation();
  const route = useRoute();

  const [query, setQuery] = useState(route.params?.query || "");
  const [history, setHistory] = useState([]);
  const [result, setResult] = useState([]);

  const allProducts = categories.flatMap((cat) =>
    cat.products.map((p) => ({
      ...p,
      category: cat.name,
    }))
  );

  useEffect(() => {
    const saved = global.searchHistory || [];
    setHistory(saved);
  }, []);

  useEffect(() => {
    if (query) handleSearch(query);
  }, []);

  const handleSearch = (text) => {
    setQuery(text);

    const filtered = allProducts.filter((item) =>
      item.name.toLowerCase().includes(text.toLowerCase())
    );
    setResult(filtered);

    if (text.trim() === "") return;

    global.searchHistory = [
      text,
      ...history.filter((x) => x !== text),
    ].slice(0, 10);

    setHistory(global.searchHistory);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>

        <TextInput
          value={query}
          onChangeText={handleSearch}
          placeholder="Cari produk..."
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>

      <ScrollView style={{ paddingHorizontal: 20 }}>
        {history.length > 0 && (
          <View>
            <Text style={styles.subTitle}>Riwayat Pencarian</Text>

            {history.map((item, i) => (
              <TouchableOpacity key={i} onPress={() => handleSearch(item)}>
                <Text style={styles.historyItem}>⟳ {item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.subTitle}>Hasil Pencarian</Text>

        {result.length === 0 ? (
          <Text style={{ color: "#777", marginTop: 10 }}>
            Tidak ada hasil...
          </Text>
        ) : (
          result.map((item, i) => (
            <View key={i} style={styles.productRow}>
              <Image source={{ uri: item.image }} style={styles.img} />

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </View>
          ))
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  searchRow: {
    flexDirection: "row",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    alignItems: "center",
    backgroundColor: "#fff",
    elevation: 5,
  },

  backBtn: {
    fontSize: 26,
    marginRight: 15,
  },

  input: {
    flex: 1,
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    fontSize: 15,
  },

  subTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
  },

  historyItem: {
    fontSize: 15,
    color: "#444",
    paddingVertical: 6,
  },

  productRow: {
    flexDirection: "row",
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 2,
    padding: 10,
  },

  img: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  price: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 3,
  },
});
