// components/BarraDias.tsx - Versión Ajustable
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

// Definición de las props
interface BarraDiasProps {
  onDiaChange?: (dia: string) => void;
}

const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const windowWidth = Dimensions.get('window').width; 

export const BarraDias: React.FC<BarraDiasProps> = ({ onDiaChange }) => {
  const [diaSeleccionado, setDiaSeleccionado] = useState('Lunes');

  const handlePress = (dia: string) => {
    setDiaSeleccionado(dia);
    if (onDiaChange) {
      onDiaChange(dia);
    }
  };

  return (
    <View style={styles.container}>
      {dias.map((dia) => {
        const isSelected = dia === diaSeleccionado;
        return (
          <TouchableOpacity
            key={dia}
            style={[
              styles.diaButton,
              { flex: 1 }, 
              isSelected ? styles.diaButtonSeleccionado : styles.diaButtonNormal,
            ]}
            onPress={() => handlePress(dia)}
          >
            {/* !!! APLICACIÓN DE ESTILO CONDICIONAL AL TEXTO !!!
            Si está seleccionado, usa diaTextSeleccionado (gris).
            Si no lo está, usa diaTextNormal (blanco).
            */}
            <Text 
              style={[
                styles.diaTextBase, // Estilos base (fontWeight, fontSize, textAlign)
                isSelected ? styles.diaTextSeleccionado : styles.diaTextNormal,
              ]}
            >
              {dia}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 10,
    paddingHorizontal: 5,
    backgroundColor: "#DFF3E1",
  },
  diaButton: {
    paddingVertical: 8,
    borderRadius: 20, 
    marginHorizontal: 3, 
    alignItems: 'center', 
    justifyContent: 'center',
  },
  diaButtonNormal: {
    backgroundColor: '#444444',
  },
  diaButtonSeleccionado: {
    // Solo define el fondo y el borde. El color del texto se define abajo.
    backgroundColor: '#A1DFB7',
    borderColor: '#444444',
    borderWidth: 2,
  },
  
  // --- ESTILOS DEL TEXTO DIVIDIDOS ---
  diaTextBase: {
    fontWeight: 'bold',
    fontSize: 14, 
    textAlign: 'center',
  },
  diaTextNormal: {
    // Texto para botones NO seleccionados (Fondo #444444)
    color: 'white', 
  },
  diaTextSeleccionado: {
    // Texto para el botón SELECCIONADO (Fondo #A1DFB7)
    color: '#444444', // Color gris oscuro que necesitas
  },
});