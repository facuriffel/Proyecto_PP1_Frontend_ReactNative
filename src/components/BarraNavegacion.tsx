// components/BarraNavegacion.tsx
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
// Usaremos iconos de 'shopping-cart', 'list', 'bell', 'settings'
import { Feather } from '@expo/vector-icons'; 

// Tipado para las props de navegación
interface BarraNavegacionProps {
  onNavigate: (route: string) => void;
}

export const BarraNavegacion: React.FC<BarraNavegacionProps> = ({ onNavigate }) => {
  const items = [
    { name: 'shopping-cart', route: 'Carrito' },
    { name: 'list', route: 'Pedidos' },
    { name: 'bell', route: 'Notificaciones' },
    { name: 'settings', route: 'Ajustes' },
  ] as const;

  return (
    <View style={styles.navBar}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.navButton, index === 0 && styles.firstButton]} // Estilo especial para el primer botón
          onPress={() => onNavigate(item.route)}
        >
          {/* El color de los iconos es oscuro en la imagen, similar al fondo de la barra, 
             pero el primer botón ('Carrito') tiene un color de fondo verde claro. */}
          <Feather name={item.name as any} size={26} color={index === 0 ? 'white' : '#333'} />
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.05)', // Fondo muy claro o casi transparente
    height: 70,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    position: 'absolute', // Fija la barra en la parte inferior
    bottom: 0,
    width: '100%',
    paddingHorizontal: 10,
  },
  navButton: {
    padding: 10,
    borderRadius: 30, // Redondear
  },
  firstButton: {
    backgroundColor: '#9CCC65', // Fondo verde claro para el botón 'Carrito'
    paddingHorizontal: 20, // Más ancho que los otros
    paddingVertical: 10,
  }
});