import React, { useState } from 'react';
import { SafeAreaView, Text, TextInput, TouchableOpacity, Alert, StyleSheet, View } from 'react-native';
import { addContact, updateContact } from '../database';

export default function FormScreen({ navigation, route }) {
  const { mode, item } = route.params || { mode: 'create' };
  const [name, setName] = useState(item?.name || '');
  const [phone, setPhone] = useState(item?.phone || '');
  const [email, setEmail] = useState(item?.email || '');

  const save = () => {
    if (!name.trim()) return Alert.alert('Validación', 'El nombre es obligatorio.');

    if (mode === 'create') {
      addContact(name, phone, email, () => navigation.goBack());
    } else {
      updateContact(item.id, name, phone, email, () => navigation.goBack());
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>{mode === 'create' ? 'Nuevo Contacto' : 'Editar Contacto'}</Text>
      <View style={styles.form}>
        <Text>Nombre*</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nombre" />
        <Text>Teléfono</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Teléfono" keyboardType='phone-pad' />
        <Text>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Correo" keyboardType='email-address' />

        <TouchableOpacity style={styles.saveBtn} onPress={save}>
          <Text style={{color:'#fff'}}>{mode === 'create' ? 'Guardar' : 'Actualizar'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#fff'},
  header:{fontSize:24,fontWeight:'700',padding:16},
  form:{padding:16},
  input:{borderWidth:1,borderColor:'#ddd',padding:8,borderRadius:6,marginBottom:12},
  saveBtn:{backgroundColor:'#28a745',padding:12,borderRadius:8,alignItems:'center'}
});
