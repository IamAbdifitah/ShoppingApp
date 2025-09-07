import React, { useState } from "react";
import { View, Text, Button, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  const items = [
    { id: "1", name: "🍎 Apple", price: 1 },
    { id: "2", name: "🍌 Banana", price: 2 },
    { id: "3", name: "🍗 Paoultry Leg", price: 3 },
     { id: "4", name: "🥪 Sandwich", price: 1.5 },
      { id: "5", name: "🍉 Watermalon", price: 2.5 },
       { id: "6", name: "🥑 Avacado", price: 1.25 },
       { id: "7", name: "🥕 Carrot", price: 0.25 },
       { id: "8", name: "🍦 Soft ice Cream", price: 0.5 },
  ];

  const [cart, setCart] = useState([]);

  // Add item to cart (with qty)
  const addToCart = (item) => {
    const exist = cart.find((c) => c.id === item.id);
    if (exist) {
      setCart(
        cart.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  // Decrease quantity
  const decreaseQty = (item) => {
    const exist = cart.find((c) => c.id === item.id);
    if (exist.qty === 1) {
      setCart(cart.filter((c) => c.id !== item.id));
    } else {
      setCart(
        cart.map((c) =>
          c.id === item.id ? { ...c, qty: c.qty - 1 } : c
        )
      );
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  // Calculate total price
  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛍️ Shopping App</Text>

      {/* Product List */}
      <FlatList
        data={items}
        renderItem={({ item }) => (
          <View style={styles.itemBox}>
            <Text style={styles.itemText}>
              {item.name} - ${item.price}
            </Text>
            <Button title="Add to Cart" onPress={() => addToCart(item)} />
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      {/* Cart Section */}
      <Text style={styles.cartHeader}>🛒 Cart ({cart.length} items)</Text>
      {cart.map((c) => (
        <View key={c.id} style={styles.cartItem}>
          <Text style={{ fontSize: 18 }}>
            {c.name} - ${c.price} × {c.qty} = ${c.price * c.qty}
          </Text>
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => decreaseQty(c)} style={styles.btn}>
              <Text style={styles.btnText}>➖</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => addToCart(c)} style={styles.btn}>
              <Text style={styles.btnText}>➕</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeFromCart(c.id)} style={styles.deleteBtn}>
              <Text style={styles.deleteText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* Total */}
      <Text style={styles.total}>💰 Total: ${getTotal()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  itemBox: {
    marginVertical: 5,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemText: { fontSize: 18 },
  cartHeader: { fontSize: 22, fontWeight: "bold", marginTop: 20 },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    paddingVertical: 5,
  },
  actions: { flexDirection: "row" },
  btn: {
    backgroundColor: "#ddd",
    padding: 5,
    marginHorizontal: 3,
    borderRadius: 5,
  },
  btnText: { fontSize: 18 },
  deleteBtn: { marginLeft: 10 },
  deleteText: { fontSize: 20, color: "red" },
  total: { fontSize: 20, marginTop: 10, fontWeight: "bold" },
});
