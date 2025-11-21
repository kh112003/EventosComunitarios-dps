// src/services/notifications.ts
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

export async function registerForPushNotificationsAsync() {
  let token;
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("No se obtuvo permiso para notificaciones!");
      return null;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
    // guardar token en Firestore en users/<uid> si hace falta
    return token;
  } else {
    alert("Usá un dispositivo físico para notificaciones push.");
    return null;
  }
}
