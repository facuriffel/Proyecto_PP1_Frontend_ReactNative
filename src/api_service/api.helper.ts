// apiHelper.ts
// const API_BASE_URL = 'http://192.168.0.94/api';
const API_BASE_URL = 'http://10.10.19.4:8080/api';

export interface Plato {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  imagen: string;
  stockDisponible?: number; // opcional, se usa cuando está en el menú de un día
}

// Traer todos los platos globales
export async function fetchPlatos(): Promise<Plato[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/platos`);
    if (!res.ok) throw new Error('Error al traer platos');
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}

//  Agregar plato global
export async function agregarPlatoBD(plato: Plato): Promise<void> {
  try {
    const res = await fetch(`${API_BASE_URL}/platos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(plato),
    });
    if (!res.ok) throw new Error('Error al guardar plato');
  } catch (error) {
    console.error(error);
    throw error;
  }
}

//  Asignar plato a un día con stock
export async function asignarPlatoAlDia(platoId: number, fecha: string, stock: number): Promise<void> {
  try {
    const res = await fetch(`${API_BASE_URL}/menu`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ platoId, fecha, stock }),
    });
    if (!res.ok) throw new Error('Error al asignar plato al menú');
  } catch (error) {
    console.error(error);
    throw error;
  }
}

//  Traer menú de un día
export async function fetchMenuPorFecha(fecha: string): Promise<Plato[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/menu?fecha=${fecha}`);
    if (!res.ok) {
      if (res.status === 204) return [];
      throw new Error('Error fetch menú');
    }
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
