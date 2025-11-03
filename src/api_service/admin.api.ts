// src/api_service/admin.api.ts

import { secureFetch } from './api.service';
// Importamos todas las interfaces necesarias
import { PlatoCreacionDTO, PlatoMenuDTO, ProduccionDiaDTO } from '../types/api_types'; 

// --- DEFINICIÓN DE ENDPOINTS ---
const ADMIN_PLATO_ENDPOINT = '/admin/platos';
const ADMIN_MENU_ENDPOINT = '/menu/admin';
const MENU_LECTURA_ENDPOINT = '/menu'; // 🚨 Endpoint de lectura general (GET /api/menu)

// ---------------------------------------------------------------------
// INTERFACES INTERNAS
// ---------------------------------------------------------------------

/**
 * Define el DTO para el Ítem de la Oferta que va dentro del cuerpo de la petición.
 */
interface PlatoStockDTO {
    idPlato: number;
    stockDisponible: number;
}

/**
 * Define el DTO que se envía al Backend para la publicación diaria.
 */
interface MenuDiaPublicacionDTO {
    fecha: string;
    descripcion: string;
    publicado: boolean;
    items: PlatoStockDTO[]; // Lista de platos con stock
}


// ---------------------------------------------------------------------
// 1. GESTIÓN DEL CATÁLOGO DE PLATOS (CRUD)
// ---------------------------------------------------------------------

/**
 * Obtiene todos los platos del catálogo (Requiere token ADMIN).
 */
export const obtenerCatalogoPlatos = () => {
    // Retorna PlatoCreacionDTO[] ya que es la estructura del catálogo CRUD
    return secureFetch<PlatoCreacionDTO[]>(ADMIN_PLATO_ENDPOINT, { method: 'GET' });
};

export const crearPlato = (plato: PlatoCreacionDTO) => {
    return secureFetch<PlatoCreacionDTO>(ADMIN_PLATO_ENDPOINT, { 
        method: 'POST', 
        data: plato
    });
};

export const actualizarPlato = (idPlato: number, plato: PlatoCreacionDTO) => {
    return secureFetch<PlatoCreacionDTO>(`${ADMIN_PLATO_ENDPOINT}/${idPlato}`, { 
        method: 'PUT', 
        data: plato 
    });
};

export const eliminarPlatoCatalogo = (idPlato: number) => {
    return secureFetch<void>(`${ADMIN_PLATO_ENDPOINT}/${idPlato}`, { method: 'DELETE' });
};


// ---------------------------------------------------------------------
// 2. GESTIÓN DE OFERTA DIARIA (Menú y Stock)
// ---------------------------------------------------------------------

/**
 * FUNCIÓN FALTANTE: Obtiene los menús cargados para una fecha específica.
 * Usa: GET /api/menu?fecha=YYYY-MM-DD
 * NOTA: Esta ruta es necesaria para que el administrador vea qué ya publicó en el calendario.
 */
export const obtenerMenusPorFecha = (fecha: string) => {
    // Retornamos PlatoMenuDTO[] ya que el backend devuelve esta estructura en la lectura.
    return secureFetch<PlatoMenuDTO[]>(`${MENU_LECTURA_ENDPOINT}?fecha=${fecha}`, { method: 'GET' });
};


/**
 * Publica una nueva oferta diaria de menús y stocks.
 * Usa: POST /api/menu/admin
 */
export const crearMenuDiario = (ofertaData: MenuDiaPublicacionDTO) => { 
    return secureFetch<any>(ADMIN_MENU_ENDPOINT, { 
        method: 'POST', 
        data: ofertaData 
    });
};


/**
 * Elimina un ítem de stock específico de la oferta del día.
 * Usa: DELETE /api/menu/admin/item/{idMenuPlato}
 */
export const eliminarItemOferta = (idMenuPlato: number) => {
    return secureFetch<void>(`${ADMIN_MENU_ENDPOINT}/item/${idMenuPlato}`, { method: 'DELETE' });
};



/**
 * Obtiene el reporte consolidado de producción para la próxima semana.
 * Solo incluye pedidos CONFIRMADOS.
 * Usa: GET /api/pedidos/admin/reporte-semanal
 */
export const obtenerReporteSemanal = () => {
    // secureFetch enviará el token de ADMIN
    return secureFetch<ProduccionDiaDTO[]>(`/pedidos/admin/reporte-semanal`, { 
        method: 'GET' 
    });
};