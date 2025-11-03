// src/screens/InfoPersonalScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator, TextInput, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// Importar las nuevas funciones de API
import { obtenerPerfil, actualizarPerfil } from '../api_service/usuario.api';
// 🚨 Importar el tipo de datos
import { UsuarioPerfilDTO } from '../types/api_types';

// Asumimos que tienes estos componentes
import Header from '../components/Header';
import Separador from '../components/Separador';

export const InfoPersonalScreen: React.FC = () => {
    const navigation = useNavigation();

    // Estado para los datos del formulario
    const [perfil, setPerfil] = useState<UsuarioPerfilDTO>({
        nombre: '',
        apellido: '',
        correo: '',
        telefono: '',
        direccion: '' // Usamos 'direccion' como pidió
    });
    
    const [isLoading, setIsLoading] = useState(true);

    // --- 1. CARGA DE DATOS (GET) ---
    const cargarDatos = async () => {
        try {
            // Llama a la API (GET /api/perfil/me)
            const data = await obtenerPerfil();
            setPerfil(data);
        } catch (error: any) {
            Alert.alert("Error", "No se pudo cargar tu perfil. " + error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Carga los datos cuando la pantalla se monta
    useEffect(() => {
        cargarDatos();
    }, []);

    // --- 2. MANEJO DE CAMBIOS EN INPUTS ---
    // (Esta función actualiza el estado 'perfil' mientras escribes)
    const handleInputChange = (field: keyof UsuarioPerfilDTO, value: string) => {
        setPerfil(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // --- 3. GUARDAR CAMBIOS (PUT) ---
    const handleGuardarCambios = async () => {
        setIsLoading(true);
        try {
            // Llama a la API (PUT /api/perfil/me)
            await actualizarPerfil(perfil);
            Alert.alert("Éxito", "Perfil actualizado correctamente.");
        } catch (error: any) {
            Alert.alert("Error", "No se pudo guardar el perfil. " + error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // --- RENDERIZADO ---
    
    if (isLoading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <Header title="Aromas Light" />
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color="#388E3C" />
                    <Text>Cargando Perfil...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <Header title="Aromas Light" />
            <ScrollView style={styles.container}>
                <Separador titulo="Configuración" />

                <View style={styles.formContainer}>
                    
                    {/* 🚨 Usamos los estilos y estructura de tu HTML */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Nombre (s)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nombre"
                            value={perfil.nombre}
                            onChangeText={(val) => handleInputChange('nombre', val)}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Apellido (s)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Apellido"
                            value={perfil.apellido}
                            onChangeText={(val) => handleInputChange('apellido', val)}
                        />
                    </View>

                    {/* 🚨 CAMPO MODIFICADO a Dirección */}
                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Dirección</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Calle/Número/Ciudad"
                            value={perfil.direccion}
                            onChangeText={(val) => handleInputChange('direccion', val)}
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Text style={styles.label}>Número de teléfono</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="343 1234567"
                            value={perfil.telefono}
                            onChangeText={(val) => handleInputChange('telefono', val)}
                            keyboardType="phone-pad"
                        />
                    </View>

                    <View style={styles.formGroup}>
                        <Text style={styles.label}>E-mail</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="ejemplo@gmail.com"
                            value={perfil.correo}
                            onChangeText={(val) => handleInputChange('correo', val)}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <Button 
                        title="Guardar cambios" 
                        onPress={handleGuardarCambios} 
                        disabled={isLoading}
                        color="#388E3C"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

// ---------------------------------------------------------------------
// ESTILOS
// ---------------------------------------------------------------------

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: 'rgba(150, 200, 150, 0.1)' },
    container: { flex: 1, paddingHorizontal: 20 },
    loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    formContainer: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
    },
    formGroup: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    input: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ccc",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        fontSize: 16,
    },
});

export default InfoPersonalScreen;