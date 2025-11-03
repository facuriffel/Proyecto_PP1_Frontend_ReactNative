import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
  titulo?: string;
  onPress: () => void;
};

export default function BotonCerrarSesion({ titulo = "Cerrar sesión", onPress }: Props) {
  return (
    <TouchableOpacity 
      style={styles.boton} 
      onPress={onPress} // llama la función que recibe desde ConfiguracionScreen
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
  texto: {
    color: '#444',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
