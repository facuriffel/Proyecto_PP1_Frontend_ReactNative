// apiHelper.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

// const API_BASE_URL = 'http://10.10.19.4:8080/api'; // Emulador Android
// const API_BASE_URL = 'http://<IP_PC>:8080/api'; // Dispositivo físico
// const API_BASE_URL = 'http://192.168.0.94/api'; 
// const API_BASE_URL = 'http://10.10.19.4:8080/api'; 
const API_BASE_URL = 'http://10.143.57.182:8080/api';

export interface Plato {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  imagen: string;
  stockDisponible?: number;
}

// --- Función auxiliar para obtener token ---
async function getAuthToken(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem('jwt_token');
  } catch (error) {
    console.error('Error obteniendo token:', error);
    return null;
  }
}

// --- CRUD Platos (requiere admin) ---
// Traer todos los platos
export async function fetchPlatos(): Promise<Plato[]> {
  try {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error(`Error al traer platos: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error('fetchPlatos:', error);
    return [];
  }
}

// Crear plato
export async function crearPlato(plato: Plato): Promise<void> {
  try {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(plato),
    });
    if (!res.ok) throw new Error(`Error al crear plato: ${res.status}`);
  } catch (error) {
    console.error('crearPlato:', error);
    throw error;
  }
}

// Editar plato
export async function editarPlato(id: number, plato: Plato): Promise<void> {
  try {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(plato),
    });
    if (!res.ok) throw new Error(`Error al editar plato: ${res.status}`);
  } catch (error) {
    console.error('editarPlato:', error);
    throw error;
  }
}

// Eliminar plato
export async function eliminarPlato(id: number): Promise<void> {
  try {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error(`Error al eliminar plato: ${res.status}`);
  } catch (error) {
    console.error('eliminarPlato:', error);
    throw error;
  }
}

// --- Menú por día ---
// Asignar plato a un día con stock
export async function asignarPlatoAlDia(platoId: number, fecha: string, stock: number): Promise<void> {
  try {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/menu`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ platoId, fecha, stock }),
    });
    if (!res.ok) throw new Error(`Error al asignar plato al menú: ${res.status}`);
  } catch (error) {
    console.error('asignarPlatoAlDia:', error);
    throw error;
  }
}

// Traer menú de un día
export async function fetchMenuPorFecha(fecha: string): Promise<Plato[]> {
  try {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/menu?fecha=${fecha}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      if (res.status === 204) return [];
      throw new Error(`Error fetch menú: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error('fetchMenuPorFecha:', error);
    return [];
  }
}
