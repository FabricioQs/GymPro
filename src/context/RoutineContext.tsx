import React, { createContext, useState, useContext, ReactNode } from 'react';

// 1. Tipado de cada rutina
export type Routine = {
  id: string;
  name: string;
  muscleGroup: string;
  duration: number;
  createdAt: string;
};

// 2. Qué datos y funciones compartirá nuestro contexto
type RoutineContextType = {
  routines: Routine[];
  addRoutine: (routine: Omit<Routine, 'id' | 'createdAt'>) => void;
  updateRoutine: (id: string, routine: Omit<Routine, 'id' | 'createdAt'>) => void;
  deleteRoutine: (id: string) => void;
};

// 3. Creamos el contexto
const RoutineContext = createContext<RoutineContextType | undefined>(undefined);

// 4. El Provider (el "cerebro" que guarda el estado y las funciones)
export function RoutineProvider({ children }: { children: ReactNode }) {
  const [routines, setRoutines] = useState<Routine[]>([
    {
      id: '1',
      name: 'Pecho y Tríceps',
      muscleGroup: 'Tren Superior',
      duration: 45,
      createdAt: new Date().toLocaleDateString(),
    },
    {
      id: '2',
      name: 'Pierna Completa',
      muscleGroup: 'Tren Inferior',
      duration: 60,
      createdAt: new Date().toLocaleDateString(),
    },
  ]);

  const addRoutine = (routine: Omit<Routine, 'id' | 'createdAt'>) => {
    const newRoutine: Routine = {
      ...routine,
      id: Date.now().toString(),
      createdAt: new Date().toLocaleDateString(),
    };
    setRoutines([...routines, newRoutine]);
  };

  const updateRoutine = (
    id: string,
    updatedRoutine: Omit<Routine, 'id' | 'createdAt'>
  ) => {
    setRoutines(
      routines.map((r) => (r.id === id ? { ...r, ...updatedRoutine } : r))
    );
  };

  const deleteRoutine = (id: string) => {
    setRoutines(routines.filter((r) => r.id !== id));
  };

  return (
    <RoutineContext.Provider
      value={{ routines, addRoutine, updateRoutine, deleteRoutine }}
    >
      {children}
    </RoutineContext.Provider>
  );
}

// 5. Custom hook para usar el contexto fácilmente en cualquier pantalla
export function useRoutines() {
  const context = useContext(RoutineContext);
  if (!context) {
    throw new Error('useRoutines debe ser usado dentro de un RoutineProvider');
  }
  return context;
}
