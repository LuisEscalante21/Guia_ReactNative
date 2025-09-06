import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, RefreshControl } from 'react-native';
import { useDataRecetas } from '../hooks/useDataRecetas';

const RecetaList = ({ navigation }) => {
  const { recetas: recetasFromHook, loading, error, deleteReceta, fetchRecetas } = useDataRecetas();
  const [localRecetas, setLocalRecetas] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Sincronizar con el hook para actualización en tiempo real
  useEffect(() => {
    console.log('Recetas actualizadas:', recetasFromHook.length);
    console.log('Recetas:', recetasFromHook);
    setLocalRecetas(recetasFromHook);
  }, [recetasFromHook]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRecetas();
    setRefreshing(false);
  };

  const handleDelete = (id, nombre) => {
    Alert.alert(
      'Confirmar eliminación',
      `¿Estás seguro de que quieres eliminar la receta "${nombre}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          onPress: async () => {
            const success = await deleteReceta(id);
            if (success) {
              // Actualizar localmente inmediatamente
              setLocalRecetas(prev => prev.filter(r => r.id !== id));
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <Text>Cargando recetas...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity onPress={fetchRecetas} style={styles.retryButton}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderReceta = ({ item }) => (
    <View style={styles.recetaItem}>
      <TouchableOpacity 
        onPress={() => navigation.navigate('ViewReceta', { receta: item })}
        style={styles.recetaContent}
      >
        <Text style={styles.recetaNombre}>{item.nombre}</Text>
        <Text style={styles.recetaDesc}>
          {item.descripcion ? `${item.descripcion.substring(0, 60)}...` : 'Sin descripción'}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.actions}>
        <TouchableOpacity 
          onPress={() => navigation.navigate('EditReceta', { receta: item })}
          style={[styles.button, styles.editButton]}
        >
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          onPress={() => handleDelete(item.id, item.nombre)}
          style={[styles.button, styles.deleteButton]}
        >
          <Text style={styles.buttonText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {localRecetas.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.noRecetas}>No hay recetas disponibles</Text>
          <Text style={styles.noRecetasSub}>Presiona el botón + para agregar una</Text>
          <TouchableOpacity onPress={fetchRecetas} style={styles.retryButton}>
            <Text style={styles.retryText}>Actualizar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={localRecetas}
          renderItem={renderReceta}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#FF2965', '#FFDD00', '#4BC0C8', '#9966FF']}
              tintColor={'#FF2965'}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff', // Azul claro muy suave
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  error: {
    color: '#FF2965', // Rosa fuerte
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  noRecetas: {
    fontSize: 18,
    color: '#FF2965', // Rosa fuerte
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  noRecetasSub: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
  },
  list: {
    padding: 10,
  },
  recetaItem: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderLeftWidth: 6,
    borderLeftColor: '#FF2965', // Rosa fuerte
  },
  recetaContent: {
    flex: 1,
    marginRight: 10,
  },
  recetaNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF2965', // Rosa fuerte
    marginBottom: 5,
  },
  recetaDesc: {
    color: '#666',
    fontSize: 12,
    lineHeight: 16,
  },
  actions: {
    flexDirection: 'row',
    gap: 5,
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  editButton: {
    backgroundColor: '#4BC0C8', // Turquesa
  },
  deleteButton: {
    backgroundColor: '#FFDD00', // Amarillo
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 11,
  },
  retryButton: {
    marginTop: 10,
    backgroundColor: '#FF2965', // Rosa fuerte
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  retryText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default RecetaList;