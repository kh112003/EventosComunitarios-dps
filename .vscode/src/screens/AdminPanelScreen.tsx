import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { deleteDoc, doc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { EventItem, listEvents } from "../services/events";
import { db } from "../services/firebase";
export async function deleteEvent(eventId: string) {
  const d = doc(db, "events", eventId);
  await deleteDoc(d);
}

type Props = NativeStackScreenProps<RootStackParamList, "AdminPanel">;

const AdminPanelScreen: React.FC<Props> = ({ navigation }) => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const ev = await listEvents();
      setEvents(ev);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "No se pudieron cargar los eventos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const confirmDelete = (id?: string) => {
    if (!id) return;
    Alert.alert("Eliminar evento", "¿Seguro que querés eliminar este evento?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteEvent(id);
            Alert.alert("Eliminado", "Evento eliminado correctamente.");
            load();
          } catch (err: any) {
            console.error(err);
            Alert.alert("Error", err.message || "No se pudo eliminar.");
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: EventItem }) => (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => navigation.navigate("EventDetail", { eventId: item.id! })}>
        <Text style={styles.title}>{item.title}</Text>
        <Text numberOfLines={2}>{item.description}</Text>
        <Text style={styles.small}>Asistentes: {item.attendees?.length || 0}</Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate("EventDetail", { eventId: item.id! })}>
          <Text style={styles.actionText}>Ver</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { backgroundColor: "#ff6b6b" }]} onPress={() => confirmDelete(item.id)}>
          <Text style={[styles.actionText, { color: "#fff" }]}>Borrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Panel Admin — Eventos</Text>
      <FlatList data={events} keyExtractor={(i) => i.id!} renderItem={renderItem} ListEmptyComponent={<Text>No hay eventos.</Text>} />
    </View>
  );
};

export default AdminPanelScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  header: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  card: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#eee", marginBottom: 10 },
  title: { fontSize: 16, fontWeight: "700" },
  small: { marginTop: 6, color: "#666" },
  actions: { flexDirection: "row", marginTop: 10, justifyContent: "flex-end" },
  actionBtn: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6, borderWidth: 1, borderColor: "#ccc", marginLeft: 8 },
  actionText: { fontWeight: "600" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
