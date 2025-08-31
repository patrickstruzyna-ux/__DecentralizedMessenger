import React, { useState } from 'react';
import { View, FlatList, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addContact, removeContact } from '../../store/slices/contactsSlice';

export const ContactManager: React.FC = () => {
  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts.list);
  const [newContact, setNewContact] = useState({ address: '', name: '' });

  const handleAddContact = () => {
    if (newContact.address && newContact.name) {
      dispatch(addContact(newContact));
      setNewContact({ address: '', name: '' });
    }
  };

  const handleRemoveContact = (address: string) => {
    dispatch(removeContact(address));
  };

  return (
    <View style={styles.container}>
      <View style={styles.addContact}>
        <TextInput
          value={newContact.address}
          onChangeText={(text) => setNewContact({ ...newContact, address: text })}
          style={styles.input}
          placeholder="Wallet Address"
        />
        <TextInput
          value={newContact.name}
          onChangeText={(text) => setNewContact({ ...newContact, name: text })}
          style={styles.input}
          placeholder="Contact Name"
        />
        <TouchableOpacity onPress={handleAddContact} style={styles.addButton}>
          <Text>Add Contact</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.address}
        renderItem={({ item }) => (
          <View style={styles.contactItem}>
            <View>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactAddress}>{item.address}</Text>
            </View>
            <TouchableOpacity 
              onPress={() => handleRemoveContact(item.address)}
              style={styles.removeButton}
            >
              <Text>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  addContact: {
    marginBottom: 16,
  },
  input: {
    padding: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
  },
  addButton: {
    padding: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  contactName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactAddress: {
    fontSize: 12,
    color: '#666',
  },
  removeButton: {
    padding: 8,
    backgroundColor: '#FF3B30',
    borderRadius: 4,
  },
});