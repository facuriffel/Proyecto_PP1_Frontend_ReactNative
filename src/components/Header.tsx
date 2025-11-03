import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: "rgba(1, 154, 52, 0.93)",
  },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: 'bold',
  },
});
