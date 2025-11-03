// src/api_service/usuario.api.ts

import { secureFetch } from './api.service';
import { UsuarioPerfilDTO } from '../types/api_types'; // Asegúrate de tener este tipo

// El endpoint que obtiene el perfil del usuario autenticado (del token)
const PROFILE_ENDPOINT = '/perfil/me'; 

/**
 * Obtiene los datos del perfil del usuario actualmente logueado.
 * Usa: GET /api/perfil/me
 */
export const obtenerPerfil = () => {
    return secureFetch<UsuarioPerfilDTO>(PROFILE_ENDPOINT, { method: 'GET' });
};

/**
 * Actualiza los datos del perfil del usuario logueado.
 * Usa: PUT /api/perfil/me
 */
export const actualizarPerfil = (perfilData: UsuarioPerfilDTO) => {
    return secureFetch<UsuarioPerfilDTO>(PROFILE_ENDPOINT, {
        method: 'PUT',
        data: perfilData // Axios/secureFetch usa 'data' para el body
    });
};