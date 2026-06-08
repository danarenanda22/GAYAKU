import React, { useEffect, useState } from "react";
import { View, Text, Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "../screen/home";
import Cart from "../screen/cart";
import Notif from "../screen/notif";
import Akun from "../screen/akun";

const TabNav = createBottomTabNavigator();

export default function Tab() {
  const [cartCount, setCartCount] = useState(0);
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    // Inisialisasi global
    if (!global.cart) global.cart = [];
    if (!global.notifications) global.notifications = [];

    setCartCount(global.cart.length);
    setNotifCount(global.notifications.length);

    // Listener realtime (hack simple)
    const interval = setInterval(() => {
      setCartCount(global.cart.length);
      setNotifCount(global.notifications.length);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // =======================
  // Komponen Badge
  // =======================
  const Badge = ({ count }) => {
    if (count === 0) return null;
    return (
      <View
        style={{
          position: "absolute",
          right: -5,
          top: -4,
          backgroundColor: "red",
          paddingHorizontal: 6,
          paddingVertical: 2,
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "#fff", fontSize: 10, fontWeight: "700" }}>
          {count}
        </Text>
      </View>
    );
  };

  return (
    <TabNav.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          backgroundColor: "#fff",
        },
        tabBarLabelStyle: { fontSize: 12 },
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "#888",
      }}
    >
      {/* HOME */}
      <TabNav.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: "home",
          tabBarIcon: ({ color }) => (
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/128/25/25694.png",
              }}
              style={{ width: 26, height: 26, tintColor: color }}
            />
          ),
        }}
      />

      {/* CART */}
      <TabNav.Screen
        name="Cart"
        component={Cart}
        options={{
          tabBarLabel: "cart",
          tabBarIcon: ({ color }) => (
            <View>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/3144/3144456.png",
                }}
                style={{ width: 26, height: 26, tintColor: color }}
              />
              <Badge count={cartCount} />
            </View>
          ),
        }}
      />

      {/* NOTIF */}
      <TabNav.Screen
        name="Notif"
        component={Notif}
        options={{
          tabBarLabel: "notif",
          tabBarIcon: ({ color }) => (
            <View>
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/128/2645/2645897.png",
                }}
                style={{ width: 26, height: 26, tintColor: color }}
              />
              <Badge count={notifCount} />
            </View>
          ),
        }}
      />

      {/* AKUN */}
      <TabNav.Screen
        name="Akun"
        component={Akun}
        options={{
          tabBarLabel: "akun",
          tabBarIcon: ({ color }) => (
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/128/3033/3033143.png",
              }}
              style={{ width: 26, height: 26, tintColor: color }}
            />
          ),
        }}
      />
    </TabNav.Navigator>
  );
}
