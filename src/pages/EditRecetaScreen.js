import React from 'react';
import RecetaForm from '../components/RecetaForm';
import { useDataRecetas } from '../hooks/useDataRecetas';

const EditRecetaScreen = ({ route, navigation }) => {
  const { receta } = route.params;
  const { updateReceta, fetchRecetas } = useDataRecetas();

  const handleSubmit = async (recetaActualizada) => {
    const success = await updateReceta(receta.id, recetaActualizada);
    if (success) {
      // Forzar una actualización de los datos
      await fetchRecetas();
      navigation.goBack();
    }
  };

  return (
    <RecetaForm 
      onSubmit={handleSubmit}
      initialValues={receta}
      buttonText="Actualizar Receta"
    />
  );
};

export default EditRecetaScreen;