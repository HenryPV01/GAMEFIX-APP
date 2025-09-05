// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import Inicio from './screens/Inicio';
import GameDetalles from './screens/Gdetalles';
import HomeScreen from './screens/HomeScreen'; // Nueva pantalla principal

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          <Stack.Navigator 
            initialRouteName="HomeScreen" // Cambiado a la nueva pantalla principal
            screenOptions={{
              headerStyle: {
                backgroundColor: '#141414',
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          >
            <Stack.Screen 
              name="HomeScreen" 
              component={HomeScreen}
              options={{ headerShown: false }} // Ocultar header en pantalla principal
            />
            <Stack.Screen 
              name="Home" 
              component={Inicio}
              options={{ title: 'GameFlix' }}
            />
            <Stack.Screen 
              name="GameDetails" 
              component={GameDetalles}
              options={{ title: 'Detalles del Juego' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
    }