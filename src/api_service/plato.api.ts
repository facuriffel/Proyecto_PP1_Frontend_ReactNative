// src/api_service/platos.api.ts
import { secureFetch } from './api.service';
import { PlatoCreacionDTO } from '../types/api_types'; 

// --- ENDPOINTS ---
const ADMIN_PLATO_ENDPOINT = '/admin/platos';


// CRUD Platos (solo admin)


/**
 * Trae todos los platos del catálogo.
 * Devuelve un array de PlatoCreacionDTO
 */
export const obtenerCatalogoPlatos = () => {
  return secureFetch<PlatoCreacionDTO[]>(ADMIN_PLATO_ENDPOINT, { method: 'GET' });
};

/**
 * Crea un nuevo plato.
 * @param plato objeto PlatoCreacionDTO
 */
export const crearPlato = (plato: PlatoCreacionDTO) => {
  return secureFetch<PlatoCreacionDTO>(ADMIN_PLATO_ENDPOINT, {
    method: 'POST',
    data: plato,
  });
};

/**
 * Actualiza un plato existente
 * @param idPlato ID del plato a modificar
 * @param plato objeto PlatoCreacionDTO
 */
export const actualizarPlato = (idPlato: number, plato: PlatoCreacionDTO) => {
  return secureFetch<PlatoCreacionDTO>(`${ADMIN_PLATO_ENDPOINT}/${idPlato}`, {
    method: 'PUT',
    data: plato,
  });
};

/**
 * Elimina un plato del catálogo
 * @param idPlato ID del plato
 */
export const eliminarPlatoCatalogo = (idPlato: number) => {
  return secureFetch<void>(`${ADMIN_PLATO_ENDPOINT}/${idPlato}`, { method: 'DELETE' });
};
