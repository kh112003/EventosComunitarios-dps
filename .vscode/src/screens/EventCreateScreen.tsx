// src/screens/EventCreateScreen.tsx
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { createEvent } from "../services/events";
import { auth } from "../services/firebase";

type Props = NativeStackScreenProps<RootStackParamList, "CreateEvent">;

const EventCreateScreen: React.FC<Props> = ({ navigation }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleSave = async () => {
    if (!title || !date) return Alert.alert("Validación", "El título y la fecha son obligatorios.");
    try {
      const uid = auth.currentUser?.uid;
      await createEvent({
        title,
        description,
        date, // ideal: convertir a Timestamp
        organizerId: uid,
      } as any);
      Alert.alert("Creado", "Evento creado correctamente.");
      navigation.goBack();
    } catch (err: any) {
      Alert.alert("Error", err.message || "No se pudo crear el evento");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />
      <Text style={styles.label}>Descripción</Text>
      <TextInput style={[styles.input, { height: 100 }]} value={description} onChangeText={setDescription} multiline />
      <Text style={styles.label}>Fecha (ISO o texto)</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="2025-12-31T18:00" />
      <Button title="Guardar evento" onPress={handleSave} />
    </View>
  );
};

export default EventCreateScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { fontWeight: "600", marginTop: 10 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10, marginTop: 6 },
});
