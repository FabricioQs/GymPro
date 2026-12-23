import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useRoutines } from '../context/RoutineContext';

export default function RoutineListScreen() {
  // 1. Controlador de navegación para saltar al detalle o al formulario
  const navigation = useNavigation<any>();

  // 2. Traemos la lista de rutinas y la función de eliminar desde el contexto global
  const { routines, deleteRoutine } = useRoutines();

  return (
    <SafeAreaView style={styles.container}>
      {/* 3. Encabezado con título y botón (+) para crear una nueva rutina */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Rutinas</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddRoutine')}
        >
          <Ionicons name="add" size={26} color="#0F172A" />
        </TouchableOpacity>
      </View>

      {/* 4. Lista dinámica de tarjetas */}
      <FlatList
        data={routines}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* 4.1 Información de la rutina */}
            <View style={styles.infoContainer}>
              <Text style={styles.routineName}>{item.name}</Text>
              <Text style={styles.muscleGroup}>{item.muscleGroup}</Text>
              <View style={styles.durationBadge}>
                <Ionicons name="time-outline" size={14} color="#22C55E" />
                <Text style={styles.durationText}>{item.duration} mins</Text>
              </View>
            </View>

            {/* 4.2 Botones de acción: Ver (Ojo), Editar (Lápiz) y Eliminar (Basurero) */}
            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() =>
                  navigation.navigate('RoutineDetail', { id: item.id })
                }
              >
                <Ionicons name="eye-outline" size={22} color="#38BDF8" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() =>
                  navigation.navigate('AddRoutine', { id: item.id })
                }
              >
                <Ionicons name="pencil-outline" size={22} color="#F59E0B" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => deleteRoutine(item.id)}
              >
                <Ionicons name="trash-outline" size={22} color="#EF4444" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

// 5. Estilos visuales de GymPro
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  headerTitle: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#22C55E',
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    paddingRight: 12,
  },
  routineName: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  muscleGroup: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 8,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    backgroundColor: '#0F172A',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
});
