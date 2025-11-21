// src/screens/EventDetailScreen.tsx
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { attendEvent, EventItem, getEventById, leaveEvent } from "../services/events";
import { auth } from "../services/firebase";

type Props = NativeStackScreenProps<RootStackParamList, "EventDetail">;

const EventDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const eventId = route.params?.eventId!;
  const [event, setEvent] = useState<EventItem | null>(null);
  const uid = auth.currentUser?.uid;

  const load = async () => {
    const e = await getEventById(eventId);
    setEvent(e);
  };

  useEffect(() => {
    load();
  }, []);

  if (!event) return <View style={styles.container}><Text>Cargando...</Text></View>;

  const isAttending = event.attendees?.includes(uid || "");

  const toggleAttend = async () => {
    try {
      if (!uid) return Alert.alert("Error", "Usuario no autenticado");
      if (isAttending) {
        await leaveEvent(eventId, uid);
      } else {
        await attendEvent(eventId, uid);
      }
      await load();
    } catch (err: any) {
      Alert.alert("Error", err.message || "No se pudo actualizar asistencia");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text>{event.description}</Text>
      <Text style={styles.small}>Fecha: {String(event.date)}</Text>
      <Text style={styles.small}>Asistentes: {event.attendees?.length || 0}</Text>
      <Button title={isAttending ? "Cancelar asistencia" : "Asistir"} onPress={toggleAttend} />
    </View>
  );
};

export default EventDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  small: { marginTop: 8, color: "#666" },
});