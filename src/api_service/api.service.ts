import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';

// const BASE_URL = 'http://192.168.0.94:8080/api';
// const BASE_URL = 'http://10.10.19.4:8080/api';
const BASE_URL = 'http://10.143.57.182:8080/api';
const TOKEN_KEY = 'jwt_token';

export async function secureFetch<T>(
  endpoint: string,
  config: AxiosRequestConfig = {}
): Promise<T> {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  const url = `${BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(config.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Log informativo para debug
  console.log(' secureFetch DEBUG ->', {
    url,
    method: config.method || 'GET',
    token: token ? token.substring(0, 15) + '...' : 'SIN TOKEN',
    headers,
  });

  try {
    const response = await axios({
      url,
      ...config,
      headers,
    });

    return response.data as T;
  } catch (error: any) {
    if (
      axios.isAxiosError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      await AsyncStorage.removeItem(TOKEN_KEY);
      console.warn('⚠️ Token inválido o sesión expirada. Se limpió el almacenamiento.');
      throw new Error('Sesión expirada o acceso denegado.');
    }

    console.error('❌ Error en secureFetch:', error.message);
    throw error;
  }
}

export const clearSession = async () => {
  await AsyncStorage.removeItem('jwt_token');
  await AsyncStorage.removeItem('user_role');
};