import { router } from 'expo-router';
import React from 'react';
import Toast from 'react-native-toast-message';

import ContactForm from '@/components/contact/ContactForm';
import { storage } from '@/lib/storage';
import { Contact } from '@/lib/types';

export default function AddContactScreen() {
  const handleSave = async (contactData: Omit<Contact, 'id'>) => {
    try {
      const contact: Contact = {
        ...contactData,
        id: Date.now().toString(),
      };

      const contacts = await storage.getContacts();
      contacts.push(contact);
      await storage.saveContacts(contacts);

      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Contact added successfully',
      });

      router.back();
    } catch (error) {
      throw error; // Let ContactForm handle the error display
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ContactForm
      onSave={handleSave}
      onCancel={handleCancel}
      title="Add New Contact"
      saveButtonText="Save Contact"
    />
  );
}
