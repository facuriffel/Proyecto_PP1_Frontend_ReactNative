import React, { useContext } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationProp, ParamListBase } from "@react-navigation/native";

import Separador from "../components/Separador";
import BotonInfo from "../components/BotonInfo";
import BotonCerrarSesion from "../components/BotonCerrarSesion";

import { AuthContext } from "../context/AuthContext";
import Header from "../components/Header";

interface ConfiguracionScreenProps {
  navigation: NavigationProp<ParamListBase>;
}

export const ConfiguracionScreen: React.FC<ConfiguracionScreenProps> = ({
  navigation,
}) => {
  const { logout } = useContext(AuthContext); // Traemos el logout del contexto

  const handleInfoPersonal = () => {
    navigation.navigate("InfoPersonal" as never);
  };

  const handleCerrarSesion = () => {
    Alert.alert(
      "¿Seguro que desea cerrar sesión?",
      "Esta acción finalizará su sesión actual.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: async () => {
            await logout(); // simple, limpio y funciona web/móvil
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Aromas Light" />

      <Separador titulo="Configuración" />

      <BotonInfo titulo="Información personal" onPress={handleInfoPersonal} />

      <BotonCerrarSesion
        titulo="Cerrar sesión"
        onPress={handleCerrarSesion}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "rgba(150, 200, 150, 0.1)",
  },
  header: {
    backgroundColor: "#388E3C",
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
    letterSpacing: 1.5,
  },
});

export default ConfiguracionScreen;
