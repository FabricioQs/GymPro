import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './src/navigators/DrawerNavigator';
import ChestDetailScreen from './src/screens/ChestDetailScreen';
// 1. Importamos las dos nuevas pantallas del CRUD
import AddRoutineScreen from './src/screens/AddRoutineScreen';
import RoutineDetailScreen from './src/screens/RoutineDetailScreen';
import { RoutineProvider } from './src/context/RoutineContext';

// 2. Definimos los parámetros que acepta cada ruta del Stack
export type RootStackParamList = {
  MainDrawer: undefined;
  ChestDetail: undefined;
  // AddRoutine puede recibir { id } (editar) o nada (crear)
  AddRoutine: { id?: string } | undefined;
  // RoutineDetail siempre necesita el { id } de la rutina a mostrar
  RoutineDetail: { id: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <RoutineProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1E293B',
            },
            headerTintColor: '#F8FAFC',
          }}
        >
          <Stack.Screen
            name="MainDrawer"
            component={DrawerNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ChestDetail"
            component={ChestDetailScreen}
            options={{ title: 'Rutina de Pecho' }}
          />

          {/* 3. Registramos la pantalla de formulario con título dinámico */}
          <Stack.Screen
            name="AddRoutine"
            component={AddRoutineScreen}
            options={({ route }) => ({
              title: route.params?.id ? 'Editar Rutina' : 'Nueva Rutina',
            })}
          />

          {/* 4. Registramos la pantalla de detalle de la rutina */}
          <Stack.Screen
            name="RoutineDetail"
            component={RoutineDetailScreen}
            options={{ title: 'Detalle de Rutina' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </RoutineProvider>
  );
}
