import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function CategoryDetail() {
  const route = useRoute();
  const navigation = useNavigation();

  const { name, products } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{name}</Text>

      <View style={styles.productWrapper}>
        {products.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            onPress={() =>
              navigation.navigate("ProdukDetail", {
                name: item.name,
                price: item.price,
                image: item.image,
                desc: item.desc || "",
                type: item.type, // ← PENTING! WAJIB ADA!
              })
            }
          >
            <Image source={{ uri: item.image }} style={styles.img} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ height: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 25,
    marginLeft: 20,
    marginBottom: 20,
  },

  productWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 3,
    marginBottom: 15,
    paddingBottom: 10,
  },

  img: {
    width: "100%",
    height: 130,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    marginLeft: 10,
  },

  price: {
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 10,
    marginTop: 3,
  },
});
