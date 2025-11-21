import React, { useEffect, useState } from "react";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";

import AdminPanelScreen from "../screens/AdminPanelScreen";

import MyEventScreen from "../screens/MyEventScreen";

import RegisterScreen from "../screens/RegisterScreen";

import HomeScreen from "../screens/HomeScreen";

import EventDetailScreen from "../screens/EventDetailsScreen";

import EventCreateScreen from "../screens/EventCreateScreen";

import ProfileScreen from "../screens/ProfileScreen";

import { onAuthStateChanged } from "firebase/auth";

import { auth } from "../services/firebase";

export type RootStackParamList = { 

  Login: undefined; 

  Register: undefined; 

  Home: undefined; 

  EventDetail: { eventId: string } | undefined; 

  CreateEvent: undefined; 

  Profile: undefined; 

}; 

const Stack = createNativeStackNavigator<RootStackParamList>(); 

const AppNavigator: React.FC = () => { 

  const [user, setUser] = useState<any>(null); 

  const [checking, setChecking] = useState(true); 

  

  useEffect(() => { 

    const unsub = onAuthStateChanged(auth, (u) => { 

      setUser(u); 

      setChecking(false); 

    }); 

    return () => unsub(); 

  }, []); 

  

  if (checking) return null; 

  

  return ( 

    <Stack.Navigator initialRouteName={user ? "Home" : "Login"} screenOptions={{ headerShown: true }}> 

      {!user ? ( 

        <> 

          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} /> 

          <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} /> 

        </> 

      ) : ( 

        <> 

          <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Eventos" }} /> 

          <Stack.Screen name="EventDetail" component={EventDetailScreen} options={{ title: "Detalle" }} /> 

          <Stack.Screen name="CreateEvent" component={EventCreateScreen} options={{ title: "Crear Evento" }} /> 

          <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: "Perfil" }} /> 

          <Stack.Screen name="AdminPanel" component={AdminPanelScreen} />
          
          <Stack.Screen name="MyEvents" component={MyEventScreen} />

          
        </> 

      )} 

    </Stack.Navigator> 

  ); 

};

export default AppNavigator;