import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  titulo: string;
};

export default function Separador({ titulo }: Props) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.texto}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignSelf: 'center',
    backgroundColor: 'rgba(68, 68, 68, 1)',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 76,
    marginVertical: 16,
  },
  texto: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'center',
  },
});
