import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function EditAkun() {
  const nav = useNavigation();

  const [name, setName] = useState("Nama Pengguna");
  const [email, setEmail] = useState("email@gmail.com");
  const [phone, setPhone] = useState("08xxxxxxxxxx");

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Edit Profil</Text>

        <View style={{ width: 30 }} />
      </View>

      {/* FOTO */}
      <View style={styles.center}>
        <Image
          source={{
            uri: "https://tse3.mm.bing.net/th/id/OIP.rg85NFsS0GvKK7yzni23wAHaNL",
          }}
          style={styles.avatar}
        />

        <TouchableOpacity style={styles.changePhoto}>
          <Text style={styles.changePhotoText}>Ganti Foto</Text>
        </TouchableOpacity>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        <Text style={styles.label}>Nama</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Nama lengkap"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Alamat email"
        />

        <Text style={styles.label}>No. Telepon</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="Nomor telepon"
          keyboardType="phone-pad"
        />
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={() => nav.goBack()}>
        <Text style={styles.saveText}>Simpan Perubahan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  backArrow: { fontSize: 28, width: 30 },
  title: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "700" },

  center: { alignItems: "center", marginTop: 20 },
  avatar: { width: 90, height: 90, borderRadius: 60 },
  changePhoto: { marginTop: 8 },
  changePhotoText: { color: "#007AFF", fontWeight: "600" },

  form: { padding: 20 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 5 },
  input: {
    backgroundColor: "#f1f1f1",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },

  saveBtn: {
    backgroundColor: "#000",
    paddingVertical: 15,
    borderRadius: 10,
    marginHorizontal: 20,
    marginTop: 10,
  },

  saveText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
