import AsyncStorage from "@react-native-async-storage/async-storage";

// const API_BASE_URL = "http://192.168.0.94:8080/api";
const API_BASE_URL = 'http://10.143.57.182:8080/api';
// const API_BASE_URL = 'http://10.10.19.4:8080/api';

async function getAuthToken() {
    return await AsyncStorage.getItem("jwt_token");
}

export async function obtenerCatalogoPlatos() {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Error al obtener catálogo");
    return res.json();
}

export async function crearPlato(plato: any) {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(plato),
    });
    return res;
}

export async function editarPlato(id: number, plato: any) {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(plato),
    });
    return res;
}

export async function eliminarPlato(id: number) {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/admin/platos/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
    });
    return res;
}

export async function publicarOferta(oferta: any) {
    const token = await getAuthToken();
    const res = await fetch(`${API_BASE_URL}/menu/admin`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(oferta),
    });
    return res;
}

export async function obtenerOfertaPorDia(fecha: string) {
    const res = await fetch(`${API_BASE_URL}/menu?fecha=${fecha}`);
    if (!res.ok && res.status !== 204) throw new Error("Error al obtener oferta");
    if (res.status === 204) return [];
    return res.json();
}
