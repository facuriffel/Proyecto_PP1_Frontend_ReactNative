
import React, { useState } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  onPress: () => void;
  titulo?: string;
};

export default function BotonIngresar({ onPress, titulo }: Props) {
  const [presionado, setPresionado] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.boton, presionado && styles.botonPresionado]}
      onPress={onPress}
      activeOpacity={1}
      onPressIn={() => setPresionado(true)}
      onPressOut={() => setPresionado(false)}
    >
      <Text style={styles.texto}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: 'rgba(68, 68, 68, 1)', 
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  botonPresionado: {
    backgroundColor: 'rgba(34, 34, 34, 1)', 
  },
  texto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
