// src/screens/HomeScreen.tsx
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { logout } from "../services/auth";
import { EventItem, listEvents } from "../services/events";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const ev = await listEvents();
      setEvents(ev);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const renderItem = ({ item }: { item: EventItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("EventDetail", { eventId: item.id! })}>
      <Text style={styles.title}>{item.title}</Text>
      <Text numberOfLines={2}>{item.description}</Text>
      <Text style={styles.small}>Asistentes: {item.attendees?.length || 0}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Button title="Perfil" onPress={() => navigation.navigate("Profile")} />
        <Button title="Crear" onPress={() => navigation.navigate("CreateEvent")} />
        <Button title="Logout" onPress={() => logout()} />
      </View>
      {loading ? <ActivityIndicator size="large" /> : <FlatList data={events} keyExtractor={(i) => i.id!} renderItem={renderItem} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  card: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: "#eee", marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "700" },
  small: { marginTop: 6, color: "#666" },
  topRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
});