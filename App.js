import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import StackRouter from "./src/router/stack";


// GLOBAL VARIABLE
if (!global.cart) global.cart = [];
if (!global.notifications) global.notifications = [];
if (!global.orders) global.orders = [];


export default function App() {
return (
<NavigationContainer>
<StackRouter />
</NavigationContainer>
);
}