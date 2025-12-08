import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// const BASE_URL = 'http://192.168.0.94:8080/api';
// const BASE_URL = 'http://10.10.19.4:8080/api';
const BASE_URL = 'http://10.143.57.182:8080/api';

const TOKEN_KEY = 'jwt_token';
const ROLE_KEY = 'user_role';

export interface AuthResponse {
  token: string;
  rol: string;
}

export const login = async (correo: string, contrasena: string): Promise<AuthResponse> => {
  try {
    const response = await axios.post<AuthResponse>(`${BASE_URL}/auth/login`, {
      correo,
      contrasena,
    });

    // Guardar token y rol
    await AsyncStorage.setItem(TOKEN_KEY, response.data.token);
    await AsyncStorage.setItem(ROLE_KEY, response.data.rol);

    return response.data;
  } catch (error: any) {
    console.error("❌ Error en login:", error.message);
    throw error;
  }
};

export const logout = async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
  await AsyncStorage.removeItem(ROLE_KEY);
};
