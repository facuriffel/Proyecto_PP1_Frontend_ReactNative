import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  titulo?: string;
  onPress: () => void;
};

export default function BotonCerrarSesion({ titulo = "Cerrar sesión", onPress }: Props) {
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
    backgroundColor: '#E57373',
    paddingVertical: 12,
    paddingHorizontal: 100,
    borderRadius: 100,
    alignItems: 'center',
    marginTop: 50,
  },
  botonPresionado: {
    backgroundColor: '#e75555ff', 
  },
  texto: {
    color: 'white',
    fontWeight: 'bold',
  },
});
