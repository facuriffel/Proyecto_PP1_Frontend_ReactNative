// src/context/AuthContext.tsx
import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// Polyfill para web
const storage = {
  getItem: async (key: string) => {
    if (Platform.OS === "web") return localStorage.getItem(key);
    return AsyncStorage.getItem(key);
  },
  setItem: async (key: string, value: string) => {
    if (Platform.OS === "web") return localStorage.setItem(key, value);
    return AsyncStorage.setItem(key, value);
  },
  removeItem: async (key: string) => {
    if (Platform.OS === "web") return localStorage.removeItem(key);
    return AsyncStorage.removeItem(key);
  },
};

// Tipos del contexto
interface AuthContextProps {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextProps>({
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  logout: async () => {},
});

// Provider
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Revisa token al iniciar la app
  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await storage.getItem("jwt_token");
        if (token) setIsAuthenticated(true);
      } catch (err) {
        console.error("Error leyendo token:", err);
      } finally {
        setIsLoading(false);
      }
    };
    checkToken();
  }, []);

  // Login
  const login = async (token: string) => {
    try {
      await storage.setItem("jwt_token", token);
      setIsAuthenticated(true);
    } catch (err) {
      console.error("Error guardando token:", err);
    }
  };

  // Logout
  const logout = async () => {
    try {
      await storage.removeItem("jwt_token");
      setIsAuthenticated(false);
    } catch (err) {
      console.error("Error eliminando token:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
