import React, { useState, useContext } from "react";
import { View, TextInput, Alert, StyleSheet, ActivityIndicator } from "react-native";
import { login as apiLogin } from "../api_service/auth.api"; 
import BotonIngresar from "./BotonIngresar"; 
import { AuthContext } from "../context/AuthContext";

export const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useContext(AuthContext); // Traemos la función login del contexto

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiLogin(email, password);

      if (response.rol !== "ADMIN") {
        Alert.alert(
          "Acceso Denegado",
          "Debes usar una cuenta de Administrador (Cocina)."
        );
        return;
      }

      // Guardamos token y avisamos al AppNavigator que hay sesión
      await login(response.token);

    } catch (error: any) {
      console.error("Error de login:", error.message);
      Alert.alert("Fallo al Ingresar", "Credenciales incorrectas o error de conexión.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.formContainer}>
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        editable={!isLoading}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        editable={!isLoading}
      />
      {isLoading ? (
        <ActivityIndicator size="small" color="#388E3C" />
      ) : (
        <BotonIngresar titulo="Ingresar" onPress={handleLogin} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    marginTop: 30,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
});
