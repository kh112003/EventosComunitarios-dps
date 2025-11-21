// src/screens/ProfileScreen.tsx
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { logout } from "../services/auth";
import { auth } from "../services/firebase";

const ProfileScreen: React.FC = () => {
  const user = auth.currentUser;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Text>UID: {user?.uid}</Text>
      <Text>Email: {user?.email}</Text>
      <Button title="Cerrar sesión" onPress={() => logout()} />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
});
