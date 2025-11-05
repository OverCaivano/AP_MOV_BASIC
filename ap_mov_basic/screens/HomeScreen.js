import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, Alert, StyleSheet } from 'react-native';
import { getAllContacts, deleteContact } from '../database';

export default function HomeScreen({ navigation }) {
  const [contacts, setContacts] = useState([]);

  const loadData = () => getAllContacts(setContacts);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadData);
    loadData();
    return unsubscribe;
  }, []);

  const confirmDelete = (id) => {
    Alert.alert('Confirmar', '¿Eliminar este contacto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => deleteContact(id, loadData) }
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{flex:1}}>
        <Text style={styles.title}>{item.name}</Text>
        <Text>{item.phone}</Text>
        <Text>{item.email}</Text>
      </View>
      <View>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Form', { mode:'edit', item })}>
          <Text>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, {backgroundColor:'#f99'}]} onPress={() => confirmDelete(item.id)}>
          <Text>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Contactos</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('Form', { mode:'create' })}>
          <Text style={{color:'#fff'}}>+ Nuevo</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={contacts}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={{textAlign:'center',marginTop:20}}>No hay registros.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#fff'},
  header:{fontSize:24,fontWeight:'700'},
  headerRow:{flexDirection:'row',justifyContent:'space-between',padding:16},
  addBtn:{backgroundColor:'#007bff',padding:10,borderRadius:8},
  card:{backgroundColor:'#f7f7f7',padding:12,margin:8,borderRadius:8,flexDirection:'row'},
  title:{fontSize:16,fontWeight:'600'},
  btn:{padding:8,borderRadius:6,backgroundColor:'#ddd',marginVertical:4,alignItems:'center'}
});
