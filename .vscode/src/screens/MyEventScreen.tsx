import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { collection, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { EventItem, leaveEvent } from "../services/events";
import { auth, db } from "../services/firebase";

type Props = NativeStackScreenProps<RootStackParamList, "MyEvents">;

const MyEventScreen: React.FC<Props> = ({ navigation }) => {
  const [created, setCreated] = useState<EventItem[]>([]);
  const [attending, setAttending] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const uid = auth.currentUser?.uid;

  const loadMyEvents = async () => {
    if (!uid) return;
    setLoading(true);
    try {
      // eventos creados por el usuario
      const eventsRef = collection(db, "events");
      const q1 = query(eventsRef, where("organizerId", "==", uid));
      const snap1 = await getDocs(q1);
      const createdList: EventItem[] = snap1.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));

      // eventos donde está como asistente (array-contains)
      const q2 = query(eventsRef, where("attendees", "array-contains", uid));
      const snap2 = await getDocs(q2);
      const attendingList: EventItem[] = snap2.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));

      setCreated(createdList);
      setAttending(attendingList);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "No se pudieron obtener tus eventos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyEvents();
  }, []);

  const renderCard = (item: EventItem, showLeave = false) => (
    <View key={item.id} style={styles.card}>
      <TouchableOpacity onPress={() => navigation.navigate("EventDetail", { eventId: item.id! })}>
        <Text style={styles.title}>{item.title}</Text>
        <Text numberOfLines={2}>{item.description}</Text>
        <Text style={styles.small}>Fecha: {String(item.date)}</Text>
        <Text style={styles.small}>Asistentes: {item.attendees?.length || 0}</Text>
      </TouchableOpacity>
      {showLeave && (
        <TouchableOpacity
          style={[styles.actionBtn, { marginTop: 8 }]}
          onPress={async () => {
            try {
              if (!uid || !item.id) return;
              await leaveEvent(item.id, uid);
              loadMyEvents();
            } catch (err: any) {
              console.error(err);
              Alert.alert("Error", "No se pudo dejar el evento.");
            }
          }}
        >
          <Text style={{ color: "#fff" }}>Dejar evento</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mis eventos</Text>

      <Text style={styles.sub}>Creados por mí</Text>
      {created.length === 0 ? <Text>No creaste eventos.</Text> : <FlatList data={created} keyExtractor={(i) => i.id!} renderItem={({ item }) => renderCard(item)} />}

      <Text style={[styles.sub, { marginTop: 12 }]}>A los que asisto</Text>
      {attending.length === 0 ? <Text>No estás asistiendo a eventos.</Text> : <FlatList data={attending} keyExtractor={(i) => i.id!} renderItem={({ item }) => renderCard(item, true)} />}
    </View>
  );
};

export default MyEventScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  header: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  sub: { fontWeight: "700", marginTop: 6, marginBottom: 6 },
  card: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#eee", marginBottom: 10 },
  title: { fontSize: 16, fontWeight: "700" },
  small: { marginTop: 6, color: "#666" },
  actionBtn: { backgroundColor: "#ff6b6b", padding: 8, borderRadius: 6, alignSelf: "flex-start" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});