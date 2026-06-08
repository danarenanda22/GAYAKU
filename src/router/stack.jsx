import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Splash from "../screen/splash";
import Login from "../screen/login";
import Register from "../screen/register";
import Tab from "./tab";
import SearchResult from "../screen/searchresult";
import CategoryDetail from "../screen/categorydetail";
import ProdukDetail from "../screen/produkdetail";
import Checkout from "../screen/checkout";
import Success from "../screen/success";
import NotifDetail from "../screen/notifdetail";
import SemuaPesanan from "../screen/semuapesanan";
import PesananDetail from "../screen/pesanandetail";
import PetunjukPengguna from "../screen/petunjukpengguna";
import Bantuan from "../screen/bantuan";
import Tentang from "../screen/tentang";
import SyaratKetentuan from "../screen/syaratketentuan";
import KebijakanPrivasi from "../screen/kebijakanprivasi";
import EditAkun from "../screen/editakun";

const Stack = createNativeStackNavigator();

export default function StackRouter() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Splash" component={Splash} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Tab" component={Tab} />
      <Stack.Screen name="Search" component={SearchResult} />
      <Stack.Screen name="CategoryDetail" component={CategoryDetail} />
      <Stack.Screen name="ProdukDetail" component={ProdukDetail} />
      <Stack.Screen name="Checkout" component={Checkout} />
      <Stack.Screen name="Success" component={Success} />
      <Stack.Screen name="NotifDetail" component={NotifDetail} />
      <Stack.Screen name="SemuaPesanan" component={SemuaPesanan} />
      <Stack.Screen name="PesananDetail" component={PesananDetail} />
      <Stack.Screen name="PetunjukPengguna" component={PetunjukPengguna} />
      <Stack.Screen name="Bantuan" component={Bantuan} />
      <Stack.Screen name="Tentang" component={Tentang} />
      <Stack.Screen name="SyaratKetentuan" component={SyaratKetentuan} />
      <Stack.Screen name="KebijakanPrivasi" component={KebijakanPrivasi} />
      <Stack.Screen name="EditAkun" component={EditAkun} />
      
    </Stack.Navigator>
  );
}
