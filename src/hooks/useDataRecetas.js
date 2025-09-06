import { useState, useEffect } from 'react';
import { Alert } from 'react-native';

const API_URL = 'https://retoolapi.dev/DBFXqn/recetas';

export function useDataRecetas() {
  const [recetas, setRecetas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Obtener todas las recetas
  const fetchRecetas = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      // Asegurarnos de que data es un array
      setRecetas(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching recetas:', err);
      setError('Error al cargar las recetas');
      Alert.alert('Error', 'No se pudieron cargar las recetas');
    } finally {
      setLoading(false);
    }
  };

  // Crear una receta
  const addReceta = async (nuevaReceta) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(nuevaReceta),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      
      // Actualizar el estado local inmediatamente con la nueva receta
      setRecetas(prevRecetas => {
        // Verificar que la receta no exista ya
        if (!prevRecetas.find(r => r.id === data.id)) {
          return [...prevRecetas, data];
        }
        return prevRecetas;
      });
      
      Alert.alert('Éxito', 'Receta agregada correctamente');
      return true;
    } catch (err) {
      console.error('Error adding receta:', err);
      setError('Error al agregar la receta');
      Alert.alert('Error', 'No se pudo agregar la receta');
      return false;
    }
  };

  // Actualizar una receta
  const updateReceta = async (id, recetaActualizada) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(recetaActualizada),
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      // Actualizar el estado local inmediatamente
      setRecetas(prevRecetas => 
        prevRecetas.map(r => 
          r.id === id ? { ...r, ...recetaActualizada } : r
        )
      );
      
      Alert.alert('Éxito', 'Receta actualizada correctamente');
      return true;
    } catch (err) {
      console.error('Error updating receta:', err);
      setError('Error al actualizar la receta');
      Alert.alert('Error', 'No se pudo actualizar la receta');
      return false;
    }
  };

  // Eliminar una receta
  const deleteReceta = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      // Actualizar el estado local inmediatamente
      setRecetas(prevRecetas => prevRecetas.filter(r => r.id !== id));
      
      Alert.alert('Éxito', 'Receta eliminada correctamente');
      return true;
    } catch (err) {
      console.error('Error deleting receta:', err);
      setError('Error al eliminar la receta');
      Alert.alert('Error', 'No se pudo eliminar la receta');
      return false;
    }
  };

  useEffect(() => {
    fetchRecetas();
  }, []);

  return {
    recetas,
    loading,
    error,
    fetchRecetas, // Asegúrate de exportar fetchRecetas
    addReceta,
    updateReceta,
    deleteReceta,
  };
}