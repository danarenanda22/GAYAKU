import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import categories from "../data/categories";

const { width } = Dimensions.get("window");

const sliderData = [
  {
    title: "Sepatu Premium",
    subtitle: "Tren 2025",
    image: "https://www.merkis.com.bd/wp-content/uploads/2023/10/1523-01.jpg",
  },
  {
    title: "Fashion Oversize",
    subtitle: "Style Anak Muda",
    image: "https://i0.wp.com/blog.atome.id/wp-content/uploads/2022/04/6.-Jaket-Bomber.jpg",
  },
  {
    title: "Celana Jeans",
    subtitle: "Best Seller Minggu Ini",
    image: "https://3.bp.blogspot.com/-q0TlQRyYdIw/WEYZ4DF397I/AAAAAAAAPAg/nMtoVGeCq4QtBnz709H7sonwjW_yE5-bgCLcB/s1600/Celana2BJeans.jpg",
  },
];

export default function Home() {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const nav = useNavigation();

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % sliderData.length;
      setCurrentIndex(nextIndex);

      sliderRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    }, 7000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const allProducts = categories.flatMap((item) => item.products);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      
      {/* ============================ */}
      {/* BAGIAN ATAS — TETAP DI ATAS */}
      {/* ============================ */}
      <View style={styles.fixedTop}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>GAYAKU</Text>
        </View>

        <View style={styles.searchBar}>
          <TextInput
            placeholder="Cari fashion, sepatu, aksesoris..."
            placeholderTextColor="#999"
            style={styles.searchInput}
            onSubmitEditing={(e) =>
              nav.navigate("Search", { query: e.nativeEvent.text })
            }
          />
        </View>

        {/* SLIDER */}
        <ScrollView
          ref={sliderRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.bannerWrapper}
        >
          {sliderData.map((slide, index) => (
            <View key={index} style={styles.banner}>
              <Image source={{ uri: slide.image }} style={styles.bannerImg} />
              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>{slide.title}</Text>
                <Text style={styles.bannerSubtitle}>{slide.subtitle}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Kategori</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 20, paddingRight: 10 }}
        >
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={index}
              style={styles.catItem}
              onPress={() =>
                nav.navigate("CategoryDetail", {
                  name: cat.name,
                  products: cat.products,
                })
              }
            >
              <Image source={{ uri: cat.image }} style={styles.catImg} />
              <Text style={styles.catName}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ============================ */}
      {/* PRODUK — BISA DI SCROLL      */}
      {/* ============================ */}
      <ScrollView style={styles.productScroll}>
        <Text style={styles.sectionTitle2}>Produk</Text>

        <View style={styles.productWrapper}>
          {allProducts.map((product, index) => (
            <TouchableOpacity
              key={index}
              style={styles.productCard}
              onPress={() =>
                nav.navigate("ProdukDetail", {
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  desc: product.desc || "",
                  type: product.type, // ★ PENTING: kirim type!
                })
              }
            >
              <Image source={{ uri: product.image }} style={styles.productImg} />
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>{product.price}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  fixedTop: {
    backgroundColor: "#fff",
    paddingBottom: 10,
  },

  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#000",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "700",
  },

  searchBar: {
    marginTop: 12,
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  searchInput: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    fontSize: 15,
    color: "#000",
  },

  bannerWrapper: { marginBottom: 10 },
  banner: { width, height: 260, position: "relative" },
  bannerImg: { width: "100%", height: "100%", resizeMode: "cover" },
  bannerText: { position: "absolute", bottom: 20, left: 20 },
  bannerTitle: { fontSize: 22, fontWeight: "700", color: "#fff" },
  bannerSubtitle: { fontSize: 15, marginTop: 2, color: "#eee" },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 20,
    marginTop: 15,
    marginBottom: 8,
  },

  catItem: { alignItems: "center", marginRight: 15 },
  catImg: { width: 110, height: 80, borderRadius: 10 },
  catName: { fontSize: 14, fontWeight: "500", marginTop: 5 },

  productScroll: { flex: 1, backgroundColor: "#fff" },

  sectionTitle2: {
    fontSize: 20,
    fontWeight: "700",
    marginLeft: 20,
    marginTop: 20,
    marginBottom: 10,
  },

  productWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  productCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 3,
    marginBottom: 15,
    paddingBottom: 10,
  },
  productImg: {
    width: "100%",
    height: 125,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
    marginLeft: 10,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 10,
    marginTop: 3,
  },
});
