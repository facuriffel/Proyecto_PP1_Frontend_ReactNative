// src/screens/Admin/ProtectedScreen.tsx
import React, { useContext } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { AuthContext } from '../context/AuthContext';

interface Props {
  children: React.ReactNode;
}

export const ProtectedScreen: React.FC<Props> = ({ children }) => {
  const { isLoading, isAuthenticated } = useContext(AuthContext);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#388E3C" />
      </View>
    );
  }

  if (!isAuthenticated) return null; // El NavigationContainer del AppNavigator se encargará de mandar al login

  return <>{children}</>;
};
