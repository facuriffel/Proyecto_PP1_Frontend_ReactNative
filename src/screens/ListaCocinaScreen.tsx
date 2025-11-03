// src/screens/Admin/ListaCocinaScreen.tsx (O como se llame tu pantalla de Lista de Cocina)

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native'; // Para recargar al visitar
import { format, parseISO } from 'date-fns'; // Usamos parseISO para convertir la fecha string
import { es } from 'date-fns/locale'; 

//  API y Tipos
import { obtenerReporteSemanal } from '../api_service/admin.api'; // Asumiendo que esta función existe
import { ProduccionDiaDTO } from '../types/api_types'; // Asumiendo que este tipo existe
import Header from '../components/Header';
import Separador from '../components/Separador';

// --- Interfaz para el reporte agrupado ---
interface ReporteAgrupado {
    [fecha: string]: ProduccionDiaDTO[];
}

export const ListaCocinaScreen: React.FC = () => {
    
    const [reporte, setReporte] = useState<ReporteAgrupado>({});
    const [fechasOrdenadas, setFechasOrdenadas] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // --- UTILIDAD DE FECHAS ---
    const obtenerNombreDia = (fechaISO: string) => {
        const d = parseISO(fechaISO); // Convertir string YYYY-MM-DD a objeto Date
        const opciones = { locale: es };
        return format(d, 'EEEE', opciones).toUpperCase();
    };

    // --- LÓGICA DE CARGA ---
    const cargarReporte = async () => {
        setIsLoading(true);
        try {
            // Llama al endpoint de reporte semanal (ruta protegida)
            const data = await obtenerReporteSemanal(); // Espera ProduccionDiaDTO[]

            // 1. Agrupar los ítems por fecha (igual que en la web)
            const agrupado = data.reduce((acc, item) => {
                const fecha = item.fechaEntrega; 
                if (!acc[fecha]) {
                    acc[fecha] = [];
                }
                acc[fecha].push(item);
                return acc;
            }, {} as ReporteAgrupado);
            
            setReporte(agrupado);
            setFechasOrdenadas(Object.keys(agrupado).sort());

        } catch (error: any) {
            console.error("Error al obtener reporte semanal:", error);
            Alert.alert("Error", "No se pudo cargar el reporte. Verifique su sesión de Administrador.");
            setReporte({});
            setFechasOrdenadas([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Recargar cada vez que se enfoca la pantalla
    useFocusEffect(
        React.useCallback(() => {
            cargarReporte();
        }, [])
    );

    // --- RENDERIZADO ---
    return (
        <SafeAreaView style={styles.safeArea}>
            <Header title="Aromas Light" />
            <Separador titulo="Reporte de Producción Semanal" />

            {isLoading ? (
                <ActivityIndicator size="large" color="#388E3C" style={{ marginTop: 50 }} />
            ) : fechasOrdenadas.length === 0 ? (
                <Text style={styles.centerText}>No hay pedidos confirmados para la próxima semana.</Text>
            ) : (
                <ScrollView style={styles.scrollView}>
                    {/* 2. Mapeo final por Día y Renderizado de Tarjetas */}
                    {fechasOrdenadas.map(fecha => (
                        <View key={fecha}>
                            {/* Subtítulo del Día */}
                            <Text style={styles.diaSeparador}>
                                {obtenerNombreDia(fecha)} ({fecha})
                            </Text>
                            
                            {/* Tarjetas de Producción */}
                            {reporte[fecha].map(item => (
                                <View key={item.nombrePlato} style={styles.card}>
                                    <Image 
                                        source={{ uri: item.urlImagenPlato || 'URL_POR_DEFECTO_SI_ES_NULL' }} 
                                        style={styles.imagen} 
                                    />
                                    <View style={styles.cardContent}>
                                        <Text style={styles.titulo}>{item.nombrePlato}</Text>
                                        
                                        <View style={styles.info}>
                                            <Text style={styles.totalTexto}>Total a Preparar:</Text>
                                            <View style={styles.cantidadBadge}>
                                                <Text style={styles.cantidadTexto}>
                                                    {item.cantidadTotal} UNIDADES
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            ))}
                        </View>
                    ))}
                    <View style={{ height: 100 }} />
                </ScrollView>
            )}
        </SafeAreaView>
    );
};

// ---------------------------------------------------------------------
// ESTILOS
// ---------------------------------------------------------------------

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: 'rgba(150, 200, 150, 0.1)' },
    scrollView: { flex: 1, paddingHorizontal: 16 },
    centerText: { textAlign: 'center', marginTop: 30, fontSize: 16, color: '#666' },
    
    // Estilo del subtítulo del día (como en la web)
    diaSeparador: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 10,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    
    // Estilos de la Tarjeta (Card)
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        marginVertical: 8,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    imagen: {
        width: '100%',
        height: 150,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    cardContent: {
        padding: 12,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    categoria: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
    },
    info: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
    },
    totalTexto: {
        fontSize: 14,
        fontWeight: '500',
    },
    cantidadBadge: {
        backgroundColor: '#388E3C', // Verde
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
    },
    cantidadTexto: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
});

export default ListaCocinaScreen;