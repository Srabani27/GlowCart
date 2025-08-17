import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{product.name}</Text>
      <Text>{product.price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: "#ccc", padding: 10, margin: 10, borderRadius: 8 },
  title: { fontSize: 18, fontWeight: "bold" },
});
