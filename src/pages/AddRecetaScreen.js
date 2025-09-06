import React from 'react';
import RecetaForm from '../components/RecetaForm';
import { useDataRecetas } from '../hooks/useDataRecetas';

const AddRecetaScreen = ({ navigation }) => {
  const { addReceta, fetchRecetas } = useDataRecetas();

  const handleSubmit = async (nuevaReceta) => {
    const success = await addReceta(nuevaReceta);
    if (success) {
      // Forzar una actualización de los datos
      await fetchRecetas();
      navigation.goBack();
    }
  };

  return (
    <RecetaForm 
      onSubmit={handleSubmit}
      buttonText="Agregar Receta"
    />
  );
};

export default AddRecetaScreen;