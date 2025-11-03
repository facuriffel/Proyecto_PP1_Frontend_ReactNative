// components/CardPlatos.tsx
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";

export interface Plato {
  titulo: string;
  descripcion: string;
  calorias: number;
  imagenSource: string;
  id: number;
  stockDisponible?: number;
}

interface CardPlatosProps {
  plato: Plato;
  onAgregarPress?: (plato: Plato) => void;
}

export const CardPlatos: React.FC<CardPlatosProps> = ({ plato, onAgregarPress }) => {
  return (
    <View style={styles.cardContainer}>
      <Image source={{ uri: plato.imagenSource }} style={styles.platoImage} resizeMode="cover" />
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{plato.titulo}</Text>
        <Text style={styles.descripcion}>{plato.descripcion}</Text>
        {plato.stockDisponible !== undefined && (
          <Text style={{ fontWeight: "bold", marginBottom: 5 }}>Stock: {plato.stockDisponible}</Text>
        )}
        <View style={styles.footer}>
          <Text style={styles.caloriasText}>{plato.calorias} kcal 🔥</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => onAgregarPress?.(plato)}
          >
            <Feather name="plus" size={30} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "white",
    borderRadius: 15,
    overflow: "hidden",
    marginVertical: 10,
    marginHorizontal: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  platoImage: { width: "100%", height: 200 },
  infoContainer: { padding: 15 },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 5, color: "#333" },
  descripcion: { fontSize: 14, color: "#666", marginBottom: 15 },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  caloriasText: { fontSize: 16, fontWeight: "bold", color: "#E65100" },
  addButton: { backgroundColor: "#019a34", width: 40, height: 40, borderRadius: 20, justifyContent: "center", alignItems: "center" },
});
