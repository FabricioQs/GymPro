import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function RoutineListScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Ionicons name="barbell-outline" size={48} color="#22C55E" />
        <Text style={styles.title}>Rutinas</Text>
        <Text style={styles.subtitle}>Lista de entrenamientos de GymPro</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('ChestDetail')}
          
        >
          <Text style={styles.buttonText}>Ver Rutina de Pecho</Text> 
          <Ionicons name="arrow-forward" size={20} color="#0F172A" /> 
          
        </TouchableOpacity>

         <TouchableOpacity
          style={styles.button}
          onPress={()=> Alert.alert ("Comienza rutina de entrenamiento")}
        >
          <Text style={styles.buttonText}>Comenzar rutina</Text>
          <Ionicons name="arrow-forward" size={20} color="#0F172A" />
          
          
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#334155',
  },
  title: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
