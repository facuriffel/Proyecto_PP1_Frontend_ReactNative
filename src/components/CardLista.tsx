import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons"; // Usaremos un icono de cruz/mas

// Tipado para los datos del plato
// Agregamos la propiedad 'stock' como opcional
interface Plato {
  titulo: string;
  descripcion: string;
  calorias: number;
  stock?: number; // <--- MODIFICADO: Contador de stock/pedidos
  imagenSource: any; // Usaremos 'any' para simplificar la importación de imágenes
}

interface CardPlatosProps {
  plato: Plato;
  onAgregarPress?: (plato: Plato) => void;
}

// NOTA: El objeto platoDePollo de ejemplo está fuera del componente y no es necesario aquí.

export const CardLista: React.FC<CardPlatosProps> = ({
  plato,
  onAgregarPress,
}) => {
  // Condición para mostrar el contador de stock o el botón de acción original
  const isStockView = plato.stock !== undefined;

  // Componente que renderiza el Badge de Stock
  const StockBadge = () => (
    <View style={styles.stockBadgeContainer}>
      <Text style={styles.stockBadgeText}>{plato.stock}</Text>
    </View>
  );

  // Componente que renderiza el botón de acción (el botón rojo con el menos)
  const ActionButton = () => (
    <TouchableOpacity
      style={styles.addButton}
      onPress={() => onAgregarPress?.(plato)}
    >
      {/* El icono de menos, como se ve en la imagen de referencia */}
      <Feather name="minus" size={30} color="white" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.cardContainer}>
      {/* Imagen del plato */}
      <Image
        source={plato.imagenSource}
        style={styles.platoImage}
        resizeMode="cover"
      />

      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{plato.titulo}</Text>
        <Text style={styles.descripcion}>{plato.descripcion}</Text>

        <View style={styles.footer}>
          {/* Texto de calorías con el emoji de fuego */}
          <Text style={styles.caloriasText}>{plato.calorias} kcal 🔥</Text>

          {/* Renderizado condicional: Stock Badge o Botón de Acción */}
          {isStockView ? <StockBadge /> : <ActionButton />}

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
    marginHorizontal: 15, // Ajustado a 15 para mejor integración con el ScrollView
    elevation: 5, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  platoImage: {
    width: "100%",
    height: 200, 
  },
  infoContainer: {
    padding: 15,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  descripcion: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  caloriasText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E65100", 
  },
  addButton: {
    // Estilos del botón rojo con el signo de menos (vista de cliente, por ejemplo)
    backgroundColor: "#D9534F", // Rojo más estándar
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  // --- NUEVOS ESTILOS PARA EL CONTADOR (VISTA COCINA/PEDIDOS) ---
  stockBadgeContainer: {
    backgroundColor: '#FF8A65', // Naranja suave del badge
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    minWidth: 35, // Asegura que se vea bien si el número es pequeño
    justifyContent: 'center',
    alignItems: 'center',
  },
  stockBadgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});