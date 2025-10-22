import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

import ContactForm from '@/components/contact/ContactForm';
import { Colors } from '@/constants/Colors';
import { storage } from '@/lib/storage';
import { Contact } from '@/lib/types';

export default function EditContactScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [contact, setContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContact();
  }, [id]);

  const loadContact = async () => {
    try {
      const contacts = await storage.getContacts();
      const foundContact = contacts.find(c => c.id === id);
      
      if (foundContact) {
        setContact(foundContact);
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Contact not found',
        });
        router.back();
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load contact',
      });
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (contactData: Omit<Contact, 'id'>) => {
    try {
      const contacts = await storage.getContacts();
      const updated = contacts.map(c => 
        c.id === id ? { ...contactData, id: c.id } : c
      );
      await storage.saveContacts(updated);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Contact updated successfully',
      });

      router.back();
    } catch (error) {
      throw error; // Let ContactForm handle the error display
    }
  };

  const handleCancel = () => {
    router.back();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading contact...</Text>
      </View>
    );
  }

  if (!contact) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Contact not found</Text>
      </View>
    );
  }

  return (
    <ContactForm
      initialData={contact}
      onSave={handleSave}
      onCancel={handleCancel}
      title="Edit Contact"
      saveButtonText="Update Contact"
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: 16,
    color: Colors.textLight,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  errorText: {
    fontSize: 16,
    color: Colors.error,
  },
});
