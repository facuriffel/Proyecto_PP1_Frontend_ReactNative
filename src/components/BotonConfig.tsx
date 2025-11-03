// components/BotonConfig.tsx (Renombrado para consistencia)
import React, { useState } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

// Tipado de las propiedades
type Props = {
  // La función de onPress es obligatoria ahora
  onPress: () => void; 
  titulo: string; // Hacemos el título obligatorio, ya que siempre lo usas
};

export default function BotonConfig({ onPress, titulo }: Props) {
  const [presionado, setPresionado] = useState(false);

  return (
    <TouchableOpacity
      // Usamos los estilos ajustados
      style={[styles.boton, presionado && styles.botonPresionado]}
      onPress={onPress}
      activeOpacity={1}
      onPressIn={() => setPresionado(true)}
      onPressOut={() => setPresionado(false)}
    >
      {/* El título se renderiza en el botón */}
      <Text style={[styles.texto, presionado && styles.textoPresionado]}>{titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    // Estilos para parecerse al botón "Informacion personal" de la imagen:
    backgroundColor: '#00AC063B', // Fondo blanco/claro
    paddingVertical: 15,
    marginHorizontal: 20, // Añadimos margen lateral
    marginVertical: 1, // Espacio entre botones
    // Borde verde claro o naranja para el resalte (he usado naranja como en tu diseño resaltado)
    borderBottomWidth: 1,
    borderTopWidth: 1, 
    borderColor: 'rgba(255, 165, 0, 0.7)', // Tono naranja suave
    
    // Esto asegura que el botón tome el ancho completo, quitando el 'alignItems: center'
    // si queremos el texto alineado a la izquierda (como en la imagen).
  },
  botonPresionado: {
    // Cuando está presionado, se parece al resaltado de la imagen (verde claro)
    backgroundColor: '#00AC063B', // Tono verde claro más intenso
    borderColor: 'orange', // Borde naranja completo
  },
  texto: {
    color: '#444', // Color de texto oscuro
    fontWeight: 'normal',
    fontSize: 16,
    textAlign: 'left', // Alineamos el texto a la izquierda
    paddingLeft: 10, // Un poco de padding a la izquierda
    width: '100%', // El texto ocupa todo el ancho
  },
  textoPresionado: {
    // Puedes cambiar el color del texto si lo deseas al presionar
    fontWeight: 'bold',
  }
});