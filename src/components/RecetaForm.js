import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const RecetaForm = ({ onSubmit, initialValues, buttonText }) => {
  const [nombre, setNombre] = useState(initialValues?.nombre || '');
  const [descripcion, setDescripcion] = useState(initialValues?.descripcion || '');
  const [ingredientes, setIngredientes] = useState(initialValues?.ingredientes || '');
  const [instrucciones, setInstrucciones] = useState(initialValues?.instrucciones || '');

  const handleSubmit = () => {
    if (!nombre.trim() || !descripcion.trim()) {
      alert('Por favor, complete los campos obligatorios');
      return;
    }

    onSubmit({
      nombre,
      descripcion,
      ingredientes,
      instrucciones,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Nombre *</Text>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre de la receta"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Descripción *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={descripcion}
          onChangeText={setDescripcion}
          placeholder="Describe brevemente la receta"
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Ingredientes</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={ingredientes}
          onChangeText={setIngredientes}
          placeholder="Lista de ingredientes (separados por coma)"
          multiline
          numberOfLines={4}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Instrucciones</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={instrucciones}
          onChangeText={setInstrucciones}
          placeholder="Pasos para preparar la receta"
          multiline
          numberOfLines={6}
        />
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>{buttonText}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f0f8ff', // Azul claro muy suave
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#FF2965', // Rosa fuerte
  },
  input: {
    borderWidth: 2,
    borderColor: '#4BC0C8', // Turquesa
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#FF2965', // Rosa fuerte
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RecetaForm;