import React, { useState, useEffect } from "react";
import { 
    View, Text, StyleSheet, ScrollView, Alert, 
    TouchableOpacity, ActivityIndicator, Button, TextInput 
} from "react-native";
import { Picker } from "@react-native-picker/picker"; 
import { SafeAreaView } from "react-native-safe-area-context";
import { format, addDays } from "date-fns";
import { es } from "date-fns/locale"; 
import Header from "../components/Header"; // Asumido

// Importar funciones de API necesarias
import { 
    obtenerCatalogoPlatos, 
    crearPlato, 
    actualizarPlato, 
    eliminarPlatoCatalogo,
    crearMenuDiario, 
    obtenerMenusPorFecha,
    eliminarItemOferta 
} from "../api_service/admin.api";
import { BarraDias } from "../components/BarraDias";

// Tipos de datos (Asegúrate de que coinciden con tu api_types)
interface PlatoCreacionDTO { id?: number; nombre: string; descripcion: string; categoria: string; urlImagen: string; }
interface PlatoMenuDTO { idMenuPlato: number; idPlato: number; nombre: string; descripcion: string; categoria: string; urlImagen: string; stockDisponible: number; fechaMenu: string; }
interface MenuCreacionDTO { platoId1: number; platoId2: number; fecha: string; stock: number; }


// ---------------------------------------------------------------------
// LÓGICA DE DÍAS Y FECHAS (CORREGIDA)
// ---------------------------------------------------------------------

function generarMapeoSemanaProxima() {
    const today = new Date();
    const dayOfWeek = today.getDay(); 
    const daysUntilNextMonday = (dayOfWeek === 0 ? 1 : 8 - dayOfWeek);
    const nextMonday = new Date(today);
    nextMonday.setDate(today.getDate() + daysUntilNextMonday);
    const mapeo: { [key: string]: string } = {};
    const nombresDias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
    for (let i = 0; i < 5; i++) {
        const currentDay = new Date(nextMonday);
        currentDay.setDate(nextMonday.getDate() + i);
        const fechaISO = currentDay.toISOString().split("T")[0];
        mapeo[nombresDias[i]] = fechaISO;
    }
    return mapeo;
}
const mapeoDias = generarMapeoSemanaProxima();


// ---------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ---------------------------------------------------------------------

const HomeCocinaScreen: React.FC = () => {
    // ESTADOS
    const [catalogo, setCatalogo] = useState<PlatoCreacionDTO[]>([]);
    const [isLoadingCatalogo, setIsLoadingCatalogo] = useState(false);
    const [platoForm, setPlatoForm] = useState<PlatoCreacionDTO>({
        nombre: '', descripcion: '', categoria: '', urlImagen: ''
    });
    const [isEditingPlato, setIsEditingPlato] = useState(false); 

    // 🚨 2. LÓGICA DE DÍAS (Reutilizada de Empleado)
    const [diaActivo, setDiaActivo] = useState("Lunes"); // Estado para el día (String)
    const [menusDelDia, setMenusDelDia] = useState<PlatoMenuDTO[]>([]); 
    const [isLoadingMenus, setIsLoadingMenus] = useState(false);
    
    const [menuForm, setMenuForm] = useState<MenuCreacionDTO>({
        platoId1: 0, platoId2: 0, fecha: mapeoDias[diaActivo], stock: 10 
    });

    // ---------------------------------------------------------------------
    // FUNCIONES DE CARGA Y EFECTOS
    // ---------------------------------------------------------------------

    const cargarCatalogo = async () => {
        setIsLoadingCatalogo(true);
        try {
            const data = await obtenerCatalogoPlatos();
            setCatalogo(data);
            if (data.length > 0) {
                 setMenuForm(prev => ({ ...prev, platoId1: data[0].id || 0, platoId2: data[0].id || 0 }));
            }
        } catch (error) {
            Alert.alert("Error de Catálogo", "Fallo al cargar la lista de platos.");
        } finally {
            setIsLoadingCatalogo(false);
        }
    };

    const cargarMenusDelDia = async (dia: string) => {
        const fecha = mapeoDias[dia]; // Usa el mapeo
        if (!fecha) return;

        setIsLoadingMenus(true);
        try {
            const data = await obtenerMenusPorFecha(fecha); 
            setMenusDelDia(data); 
        } catch (error) {
            Alert.alert("Error de Menús", "Fallo al cargar los menús para este día.");
            setMenusDelDia([]);
        } finally {
            setIsLoadingMenus(false);
        }
    };
    
    // EFECTOS
    useEffect(() => { cargarCatalogo(); }, []);
    useEffect(() => {
        cargarMenusDelDia(diaActivo);
        // Actualiza la fecha en el formulario de creación de menú
        setMenuForm(prev => ({ ...prev, fecha: mapeoDias[diaActivo] })); 
    }, [diaActivo]); // Se dispara cuando diaActivo cambia
    
    // ---------------------------------------------------------------------
    // HANDLERS (Lógica de Acciones)
    // ---------------------------------------------------------------------

    //  HANDLER DE CAMBIO DE DÍA (Pasado a BarraDias)
    const handleDiaChange = (dia: string) => {
        setDiaActivo(dia);
    };


    const handleCrearMenu = async () => {
        if (!menuForm.platoId1 || !menuForm.platoId2 || menuForm.stock <= 0) {
            Alert.alert("Error", "Debes seleccionar dos platos y un stock válido."); return;
        }
        if (menuForm.platoId1 === menuForm.platoId2) {
             Alert.alert("Advertencia", "No puedes seleccionar el mismo plato dos veces."); return;
        }

        try {
            const payload = {
                fecha: menuForm.fecha, descripcion: 'Menú publicado desde móvil.', publicado: true,
                items: [
                    { idPlato: menuForm.platoId1, stockDisponible: menuForm.stock },
                    { idPlato: menuForm.platoId2, stockDisponible: menuForm.stock },
                ],
            };
            await crearMenuDiario(payload);
            Alert.alert("Éxito", `Menú creado para el ${menuForm.fecha} con ${menuForm.stock} unidades.`);
            cargarMenusDelDia(diaActivo);
        } catch (error: any) {
            const errorMessage = error.message.includes('duplicado') ? "Ya existe un menú para esta fecha." : error.message;
            Alert.alert("Error de Creación", errorMessage);
        }
    };

    const handleEliminarOfertaItem = async (idMenuPlato: number, nombrePlato: string) => {
        Alert.alert("Confirmar Eliminación", `¿Estás seguro de eliminar la oferta de ${nombrePlato} para este día?`,
            [
                { text: "Cancelar" },
                { 
                    text: "Eliminar", 
                    onPress: async () => {
                        try {
                            await eliminarItemOferta(idMenuPlato);
                            Alert.alert("Éxito", "Oferta de plato eliminada.");
                            cargarMenusDelDia(diaActivo); 
                        } catch (error: any) {
                            Alert.alert("Error", "No se pudo eliminar la oferta.");
                        }
                    }
                }
            ]
        );
    };

    const handleGuardarPlato = async () => {
        if (!platoForm.nombre || !platoForm.categoria) { Alert.alert("Error", "Nombre y categoría son obligatorios."); return; }
        try {
            if (isEditingPlato && platoForm.id) { await actualizarPlato(platoForm.id, platoForm); } else { await crearPlato(platoForm); }
            Alert.alert("Éxito", `Plato ${platoForm.nombre} guardado.`);
            setPlatoForm({ nombre: '', descripcion: '', categoria: '', urlImagen: '' });
            setIsEditingPlato(false);
            cargarCatalogo();
        } catch (error) { Alert.alert("Error", "Fallo al guardar el plato."); }
    };

    const handleEliminarPlato = async (idPlato: number | undefined, nombre: string) => {
        if (!idPlato) return;
        Alert.alert("Confirmar Eliminación", `¿Estás seguro de eliminar el plato ${nombre}?`,
            [
                { text: "Cancelar" },
                { onPress: async () => {
                    try { await eliminarPlatoCatalogo(idPlato); Alert.alert("Éxito", "Plato eliminado."); cargarCatalogo(); } 
                    catch (error) { Alert.alert("Error", "No se pudo eliminar."); }
                }}
            ]
        );
    };

    const handleCargarEdicion = (plato: PlatoCreacionDTO) => {
        setPlatoForm(plato);
        setIsEditingPlato(true);
    };

    // Preparar opciones para el Picker
    const platoOpciones = catalogo.map(p => ({ label: `${p.nombre} (${p.categoria})`, value: p.id || 0 }));


    // ---------------------------------------------------------------------
    // RENDERIZADO
    // ---------------------------------------------------------------------

    if (isLoadingCatalogo && catalogo.length === 0) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#388E3C" /></View>;
    }
    
    return (
        <SafeAreaView style={styles.safeArea}>
            <Header title="Aromas Light"></Header>
            <ScrollView style={styles.scrollView}>
                
                <BarraDias onDiaChange={handleDiaChange} />
                
                
                
                
                <Text style={{ marginVertical: 20 }}>
                    Menús para: {diaActivo} ({mapeoDias[diaActivo]})
                </Text>

                {/* 3. LISTADO DE MENÚS PARA LA FECHA SELECCIONADA */}
                <Text style={styles.listHeader}>Menús Cargados ({menusDelDia.length})</Text>
                {isLoadingMenus ? (
                     <ActivityIndicator size="small" color="#1976D2" style={{ marginVertical: 20 }}/>
                ) : menusDelDia.length === 0 ? (
                    <Text style={styles.centerText}>No hay menús cargados para este día. ¡Crea uno!</Text>
                ) : (
                    menusDelDia.map(menu => (
                        <View key={menu.idMenuPlato} style={styles.menuItemContainer}> 
                            <Text style={styles.menuTitle}>Plato: {menu.nombre}</Text>
                            <Text>Categoría: {menu.categoria}</Text>
                            <Text style={styles.stockText}>Stock Disponible: {menu.stockDisponible}</Text>
                            <Button title="Eliminar Ítem" onPress={() => handleEliminarOfertaItem(menu.idMenuPlato, menu.nombre)} color="#D32F2F" />
                        </View>
                    ))
                )}
                

                {/* 2. CREACIÓN DE MENÚS (Formulario) */}
                <Text style={styles.sectionTitle}> Gestión de menús</Text>

                
                <View style={styles.formContainer}>
                    <Text style={styles.subHeader}>Crear Menú</Text>
                    {catalogo.length < 2 ? (
                        <Text style={styles.errorText}>Necesitas al menos 2 platos en el catálogo para crear un menú.</Text>
                    ) : (
                        <>
                            <Text style={styles.label}>Primer Plato:</Text>
                            <View style={styles.pickerContainer}>
                                <Picker selectedValue={menuForm.platoId1} onValueChange={(itemValue: number) => setMenuForm(prev => ({ ...prev, platoId1: itemValue }))} style={styles.picker}>
                                    {platoOpciones.map(opt => <Picker.Item key={opt.value} label={opt.label} value={opt.value} />)}
                                </Picker>
                            </View>
                            <Text style={styles.label}>Segundo Plato:</Text>
                            <View style={styles.pickerContainer}>
                                <Picker selectedValue={menuForm.platoId2} onValueChange={(itemValue: number) => setMenuForm(prev => ({ ...prev, platoId2: itemValue }))} style={styles.picker}>
                                    {platoOpciones.map(opt => <Picker.Item key={opt.value} label={opt.label} value={opt.value} />)}
                                </Picker>
                            </View>
                            <Text style={styles.label}>Stock Inicial:</Text>
                            <TextInput style={styles.input} placeholder="Stock (Ej: 50)" value={String(menuForm.stock)} keyboardType="numeric" onChangeText={(text) => setMenuForm(prev => ({ ...prev, stock: parseInt(text) || 0 }))} />
                            <Button title="Crear Menú Diario" onPress={handleCrearMenu} color="#1976D2" />
                        </>
                    )}
                </View>

                
                
                
                {/* --------------------------------------------------------------------- */}
                {/*  4. SECCIÓN DEL CATÁLOGO */}
                {/* --------------------------------------------------------------------- */}
                
                
                <Text style={styles.sectionTitle}> Gestión de Catálogo de Platos</Text>

                {/* Formulario de Catálogo */}
                <View style={styles.formContainer}>
                    <Text style={styles.subHeader}>{isEditingPlato ? "Editar Plato" : "Crear Nuevo Plato"}</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Nombre del Plato" 
                        value={platoForm.nombre} 
                        onChangeText={(text) => setPlatoForm({...platoForm, nombre: text})} 
                    />
                    <TextInput 
                        style={styles.input}
                        placeholder="Descripción" 
                        value={platoForm.descripcion} 
                        onChangeText={(text) => setPlatoForm({...platoForm, descripcion: text})} 
                    />
                    <TextInput 
                        style={styles.input}
                        placeholder="Categoría (Ej: Principal)" 
                        value={platoForm.categoria} 
                        onChangeText={(text) => setPlatoForm({...platoForm, categoria: text})} 
                    />
                    <TextInput 
                        style={styles.input}
                        placeholder="URL de Imagen" 
                        value={platoForm.urlImagen} 
                        onChangeText={(text) => setPlatoForm({...platoForm, urlImagen: text})} 
                    />
                    <Button 
                        title={isEditingPlato ? `Actualizar Plato ID ${platoForm.id}` : "Crear Nuevo Plato"} 
                        onPress={handleGuardarPlato} 
                        color={isEditingPlato ? "#FFA500" : "#388E3C"}
                    />
                    {isEditingPlato && 
                        <Button 
                            title="Cancelar Edición" 
                            onPress={() => {setIsEditingPlato(false); setPlatoForm({nombre: '', descripcion: '', categoria: '', urlImagen: '' })}} 
                            color="#888"
                        />
                    }
                </View>

                {/* Listado del Catálogo */}
                <Text style={styles.listHeader}>Platos en Catálogo ({catalogo.length})</Text>
                
                {catalogo.length === 0 && <Text style={styles.centerText}>No hay platos.</Text>}

                {catalogo.map(item => (
                    <View key={item.id} style={styles.platoItemContainer}>
                        <Text style={styles.platoNombre}>{item.nombre} ({item.categoria})</Text>
                        
                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => handleCargarEdicion(item)} style={styles.actionButton}>
                                <Text style={styles.actionButtonText}>Editar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleEliminarPlato(item.id, item.nombre)} style={[styles.actionButton, styles.deleteButton]}>
                                <Text style={styles.actionButtonText}>Eliminar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
                
                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};
// ---------------------------------------------------------------------
// ESTILOS
// ---------------------------------------------------------------------

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f9f9f9" },
  header: {
    backgroundColor: "#388E3C",
    paddingVertical: 15,
    alignItems: "center",
  },
  headerText: { fontSize: 20, fontWeight: "bold", color: "white" },
  scrollView: { flex: 1, paddingHorizontal: 15 },

  // Contenedores y Títulos
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#388E3C",
    marginTop: 20,
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: "#A5D6A7",
  },
  subHeader: { fontSize: 18, fontWeight: "600", marginBottom: 10 },
  listHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  formContainer: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 15,
    elevation: 2,
  },
  separator: { height: 2, backgroundColor: "#eee", marginVertical: 30 },

  // Controles de Formulario
  label: { fontSize: 14, marginTop: 10, marginBottom: 5, fontWeight: "500" },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 10,
    overflow: "hidden",
  },
  picker: { height: 40 },
  errorText: { color: "red", textAlign: "center", marginVertical: 15 },

  // ITEMS DE LISTADO
  platoItemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  platoNombre: { fontSize: 15, fontWeight: "600", flex: 1 },
  actions: { flexDirection: "row", gap: 10, justifyContent: "flex-end" },
  actionButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#1976D2",
    borderRadius: 5,
  },
  deleteButton: { backgroundColor: "#e75b5bff" },
  actionButtonText: { color: "white", fontSize: 12 },

  // Menús
  menuItemContainer: {
    backgroundColor: "#E8F5E9",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  menuTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  stockText: { fontWeight: "bold", color: "#00796B", marginTop: 5 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  centerText: { textAlign: "center", marginVertical: 20, color: "#888" },
});

export default HomeCocinaScreen;
