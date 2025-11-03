import React from 'react';
import { View, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Separador from '../components/Separador';
import { LoginForm } from '../components/LoginForm';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
    
      <Header title="Aromas Light" />
      <View style={styles.container}>
      <View style={styles.separadorTop}>
      <Separador titulo="Iniciar sesión" />
      </View>

      
      <LoginForm />
      </View>
    
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'rgba(150, 200, 150, 0.1)',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: 'rgba(222, 243, 229, 1)',
    paddingHorizontal: 20,
  },

  separadorTop: {
    marginTop: 150,
    backgroundColor: 'rgba(222, 243, 229, 1)',
  },

  
});
