import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoutines } from '../context/RoutineContext';

export default function RoutineDetailScreen({ route, navigation }: any) {
  // 1. Traemos la lista de rutinas y la función de eliminar desde el contexto
  const { routines, deleteRoutine } = useRoutines();

  // 2. Recibimos el ID enviado desde el botón del ojo en RoutineListScreen
  const { id } = route.params;

  // 3. Buscamos la rutina específica usando su ID
  const routine = routines.find((r) => r.id === id);

  // 4. Protección: si la rutina no existe (por ejemplo, si fue eliminada)
  if (!routine) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorText}>Rutina no encontrada.</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Volver a la lista</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // 5. Función para eliminar la rutina desde el detalle y regresar a la lista
  const handleDelete = () => {
    deleteRoutine(routine.id);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* 6. Encabezado con ícono y nombre de la rutina */}
        <View style={styles.iconCircle}>
          <Ionicons name="barbell-outline" size={36} color="#22C55E" />
        </View>
        <Text style={styles.title}>{routine.name}</Text>
        <Text style={styles.subtitle}>{routine.muscleGroup}</Text>

        {/* 7. Fila con duración y fecha de creación */}
        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Ionicons name="time-outline" size={20} color="#22C55E" />
            <Text style={styles.infoLabel}>Duración</Text>
            <Text style={styles.infoValue}>{routine.duration} mins</Text>
          </View>

          <View style={styles.infoBox}>
            <Ionicons name="calendar-outline" size={20} color="#38BDF8" />
            <Text style={styles.infoLabel}>Creada el</Text>
            <Text style={styles.infoValue}>{routine.createdAt}</Text>
          </View>
        </View>

        {/* 8. Botones de acción: Editar y Eliminar */}
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('AddRoutine', { id: routine.id })}
        >
          <Ionicons name="pencil-outline" size={20} color="#0F172A" />
          <Text style={styles.editButtonText}>Editar Rutina</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={20} color="#EF4444" />
          <Text style={styles.deleteButtonText}>Eliminar Rutina</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// 9. Estilos visuales de GymPro
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 24,
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 16,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 24,
  },
  infoBox: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    gap: 4,
  },
  infoLabel: {
    color: '#94A3B8',
    fontSize: 12,
  },
  infoValue: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: 'bold',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#22C55E',
    borderRadius: 12,
    paddingVertical: 14,
    width: '100%',
    marginBottom: 12,
  },
  editButtonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    paddingVertical: 14,
    width: '100%',
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  deleteButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#F8FAFC',
    fontSize: 18,
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#22C55E',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
  },
});
