import React, { useState } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  onPress: () => void;
  titulo?: string;
};

export default function BotonInfo({ onPress, titulo }: Props) {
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
    backgroundColor: '#00AC063B', 
    paddingVertical: 12,
    paddingHorizontal: 100,
    borderRadius: 100,
    alignItems: 'center',
    marginTop: 50,
  },
  botonPresionado: {
    backgroundColor: '#83D788', 
  },
  texto: {
    color: '#444',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
