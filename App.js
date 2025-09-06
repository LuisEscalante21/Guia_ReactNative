import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/pages/HomeScreen';
import AddRecetaScreen from './src/pages/AddRecetaScreen.js'; 
import EditRecetaScreen from './src/pages/EditRecetaScreen.js'; 
import ViewRecetaScreen from './src/pages/ViewRecetaScreen.js'; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6a0dad',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Mis Recetas' }}
        />
        <Stack.Screen 
          name="AddReceta" 
          component={AddRecetaScreen} 
          options={{ title: 'Agregar Receta' }}
        />
        <Stack.Screen 
          name="EditReceta" 
          component={EditRecetaScreen} 
          options={{ title: 'Editar Receta' }}
        />
        <Stack.Screen 
          name="ViewReceta" 
          component={ViewRecetaScreen} 
          options={{ title: 'Detalles de Receta' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}