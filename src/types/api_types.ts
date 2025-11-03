// DTO que recibes al hacer login
export interface AuthResponse {
    token: string;
    rol: 'ADMIN' | 'EMPLEADO';
}

// DTO que recibes al listar el menú o cargar el catálogo
export interface PlatoMenuDTO {
    idMenuPlato: number; // Usado para hacer el pedido (+)
    idPlato: number;
    nombre: string;
    descripcion: string;
    categoria: string;
    urlImagen: string;
    stockDisponible: number;
    fechaMenu: string; // Tipo string para la fecha ISO (YYYY-MM-DD)
}


// DTO que envías al crear/modificar un plato base del catálogo
export interface PlatoCreacionDTO {
    // Es opcional al crear, pero el backend lo devuelve en la respuesta
    id?: number; 
    
    nombre: string;
    descripcion: string;
    categoria: string;
    urlImagen: string;
}

/**
 * DTO para el Reporte de Producción de la Cocina.
 * Define el total de un plato específico para una fecha de entrega.
 */
export interface ProduccionDiaDTO {
    fechaEntrega: string;   // ej: "2025-11-10"
    nombrePlato: string;
    urlImagenPlato: string; // La URL de la imagen (la añadimos antes)
    cantidadTotal: number;  // El total contado (COUNT)
}


// DTO para el perfil de usuario (Carga y Actualización)
export interface UsuarioPerfilDTO {
    id?: number; // El backend lo envía, el frontend no lo necesita
    nombre: string;
    apellido: string;
    correo: string;
    telefono: string;
    direccion: string;
    esUsuarioRestaurante?: boolean; // El backend lo envía, pero no lo actualizamos
}
