import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoutines } from '../context/RoutineContext';

export default function AddRoutineScreen({ navigation, route }: any) {
  // 1. Traemos las funciones y la lista desde el contexto global
  const { addRoutine, updateRoutine, routines } = useRoutines();

  // 2. Revisamos si recibimos un ID por parámetros de navegación
  //    Si existe -> Modo Edición. Si es undefined -> Modo Creación.
  const idToEdit = route.params?.id;

  // 3. Estados locales para los 3 inputs del formulario
  const [name, setName] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');
  const [durationString, setDurationString] = useState('');

  // 4. Efecto para pre-llenar los inputs cuando estamos en Modo Edición
  useEffect(() => {
    if (idToEdit) {
      const routineFound = routines.find((r) => r.id === idToEdit);
      if (routineFound) {
        setName(routineFound.name);
        setMuscleGroup(routineFound.muscleGroup);
        setDurationString(routineFound.duration.toString());
      }
    }
  }, [idToEdit]);

  // 5. Función que valida, convierte la duración a número y guarda o actualiza
  const handleSave = () => {
    if (!name.trim() || !muscleGroup.trim() || !durationString.trim()) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    const durationNumber = parseFloat(durationString);
    if (isNaN(durationNumber) || durationNumber <= 0) {
      Alert.alert('Error', 'La duración debe ser un número válido mayor a 0');
      return;
    }

    if (idToEdit) {
      updateRoutine(idToEdit, {
        name: name.trim(),
        muscleGroup: muscleGroup.trim(),
        duration: durationNumber,
      });
    } else {
      addRoutine({
        name: name.trim(),
        muscleGroup: muscleGroup.trim(),
        duration: durationNumber,
      });
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* 6. Input: Nombre de la rutina */}
        <Text style={styles.label}>Nombre de la rutina:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. Espalda y Bíceps"
          placeholderTextColor="#64748B"
          value={name}
          onChangeText={setName}
        />

        {/* 7. Input: Grupo muscular */}
        <Text style={styles.label}>Grupo Muscular:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. Tren Superior"
          placeholderTextColor="#64748B"
          value={muscleGroup}
          onChangeText={setMuscleGroup}
        />

        {/* 8. Input: Duración en minutos */}
        <Text style={styles.label}>Duración (minutos):</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej. 45"
          placeholderTextColor="#64748B"
          value={durationString}
          onChangeText={setDurationString}
          keyboardType="numeric"
        />

        {/* 9. Botón dinámico: cambia de texto según el modo */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {idToEdit ? 'Actualizar Rutina' : 'Guardar Rutina'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// 10. Estilos visuales de GymPro
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#334155',
  },
  label: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#0F172A',
    color: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 18,
  },
  saveButton: {
    backgroundColor: '#22C55E',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
