import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
// import { Picker } from '@react-native-picker/picker'; // <--- Eliminado para evitar error de módulo
import { SafeAreaView } from 'react-native-safe-area-context';

// Tipado de las props del modal
interface CatalogoPlatosModalProps {
  visible: boolean;
  onClose: () => void;
  // Podrías pasar funciones para guardar/publicar aquí
}

// Datos de ejemplo para la sección de Publicación de Oferta
const platosEjemplo = [
  { id: 1, nombre: 'Milanesa con puré (Principal)' },
  { id: 2, nombre: 'Tostada Francesa (Postre)' },
  { id: 3, nombre: 'Opción Vegana del Día' },
];

export const CatalogoPlatosModal: React.FC<CatalogoPlatosModalProps> = ({ visible, onClose }) => {
  // Estado para el formulario de Catálogo
  const [nombrePlato, setNombrePlato] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState(''); // Ahora se usa con TextInput
  const [urlImagen, setUrlImagen] = useState('https://midominio.com/img/plato.jpg');
  
  // Estado para la sección de Publicación
  const [fechaOferta, setFechaOferta] = useState('dd/mm/aaaa');
  // Estado para el stock de los platos
  const [stockPlatos, setStockPlatos] = useState(platosEjemplo.map(p => ({ ...p, stock: 0 })));

  const handleGuardarCatalogo = () => {
    // Lógica para guardar el nuevo plato en la base de datos (Catálogo)
    Alert.alert('Guardar Catálogo', `Plato ${nombrePlato} guardado.`);
    // onClose(); // Cerrar si la operación fue exitosa
  };

  const handlePublicarOferta = () => {
    // Lógica para tomar los platos seleccionados con su stock y publicar la oferta diaria
    Alert.alert('Oferta Publicada', `Oferta para el ${fechaOferta} publicada con éxito.`);
    // onClose(); // Cerrar si la operación fue exitosa
  };

  const handleStockChange = (id: number, newStock: string) => {
    const stockValue = parseInt(newStock) || 0;
    setStockPlatos(prevStock => 
      prevStock.map(p => 
        p.id === id ? { ...p, stock: stockValue } : p
      )
    );
  };

  return (
    <Modal
      animationType="slide"
      transparent={false}
      visible={visible}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          
          {/* Título y Cierre */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Catálogo y Ofertas Diarias</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>X</Text>
            </TouchableOpacity>
          </View>
          
          {/* SECCIÓN 1: Catálogo de Platos (Creación) */}
          <Text style={styles.sectionTitle}>Catálogo de Platos</Text>

          {/* Nombre del Plato */}
          <Text style={styles.label}>Nombre del Plato:</Text>
          <TextInput 
            style={styles.input} 
            value={nombrePlato} 
            onChangeText={setNombrePlato} 
          />

          {/* Descripción */}
          <Text style={styles.label}>Descripción:</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            value={descripcion} 
            onChangeText={setDescripcion} 
            multiline 
            numberOfLines={4}
          />

          {/* Categoría (AHORA ES UN TEXTINPUT SIMPLE) */}
          <Text style={styles.label}>Categoría:</Text>
          <TextInput 
            style={styles.input} 
            value={categoria} 
            onChangeText={setCategoria}
            placeholder="Ej: Principal, Postre, Bebida"
          />

          {/* URL de Imagen */}
          <Text style={styles.label}>URL de Imagen:</Text>
          <TextInput 
            style={styles.input} 
            value={urlImagen} 
            onChangeText={setUrlImagen} 
          />

          {/* Botón Guardar Catálogo */}
          <TouchableOpacity style={styles.saveButton} onPress={handleGuardarCatalogo}>
            <Text style={styles.saveButtonText}>Guardar Plato en Catálogo</Text>
          </TouchableOpacity>
          
          {/* Separador de Sección */}
          <View style={styles.separator} />

          {/* Catálogo Actual (Placeholder) */}
          <Text style={styles.sectionTitle}>Catálogo Actual</Text>
          <Text style={styles.loadingText}>Cargando listado para modificación...</Text>

          {/* Separador de Sección */}
          <View style={styles.separator} />
          
          {/* SECCIÓN 2: Publicar Oferta Diaria */}
          <Text style={styles.sectionTitle}>Publicar Oferta Diaria</Text>
          <Text style={styles.publishDescription}>
            Selecciona la fecha y el/los plato(s) para crear la oferta con stock
          </Text>

          {/* Fecha de la Oferta */}
          <Text style={styles.label}>Fecha de la Oferta:</Text>
          <TextInput 
            style={styles.input} 
            value={fechaOferta} 
            onChangeText={setFechaOferta}
            placeholder="dd/mm/aaaa"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Platos a Incluir (Asigna Stock y Publica):</Text>

          {/* Listado de Platos para Stock */}
          {stockPlatos.map(plato => (
            <View key={plato.id} style={styles.stockRow}>
              <Text style={styles.platoName}>{plato.nombre}</Text>
              <Text style={styles.labelStock}>Stock:</Text>
              <TextInput
                style={styles.stockInput}
                value={String(plato.stock)}
                onChangeText={(text) => handleStockChange(plato.id, text)}
                keyboardType="numeric"
              />
            </View>
          ))}

          {/* Botón Confirmar y Publicar */}
          <TouchableOpacity style={styles.publishButton} onPress={handlePublicarOferta}>
            <Text style={styles.publishButtonText}>Confirmar y Publicar Oferta</Text>
          </TouchableOpacity>
          
          <View style={{ height: 50 }} /> 
          
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  container: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 10,
  },
  closeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  // pickerContainer y picker eliminados
  saveButton: {
    backgroundColor: '#007BFF', // Azul
    borderRadius: 5,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 25,
  },
  loadingText: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
  },
  publishDescription: {
    fontSize: 14,
    color: '#555',
    marginBottom: 15,
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  platoName: {
    flex: 2,
    fontSize: 15,
    color: '#333',
  },
  labelStock: {
    fontSize: 14,
    color: '#555',
    marginLeft: 10,
  },
  stockInput: {
    flex: 0.5,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 5,
    marginLeft: 10,
    textAlign: 'center',
    fontSize: 15,
    height: 35,
  },
  publishButton: {
    backgroundColor: '#388E3C', // Verde
    borderRadius: 5,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  publishButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});