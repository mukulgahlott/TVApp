import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { launchImageLibrary } from 'react-native-image-picker';
import { images } from '../assets';

interface ProfileUpdateScreenProps {
  navigation: any;
}

const AVATAR_STORAGE_KEY = 'userAvatarUri';
const FIRST_NAME_STORAGE_KEY = 'userFirstName';
const LAST_NAME_STORAGE_KEY = 'userLastName';

const ProfileUpdateScreen: React.FC<ProfileUpdateScreenProps> = ({ navigation }) => {
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');

  useEffect(() => {
    (async () => {
      try {
        const [storedAvatar, storedFirst, storedLast] = await Promise.all([
          AsyncStorage.getItem(AVATAR_STORAGE_KEY),
          AsyncStorage.getItem(FIRST_NAME_STORAGE_KEY),
          AsyncStorage.getItem(LAST_NAME_STORAGE_KEY),
        ]);
        if (storedAvatar) setAvatarUri(storedAvatar);
        if (storedFirst) setFirstName(storedFirst);
        if (storedLast) setLastName(storedLast);
      } catch {}
    })();
  }, []);

  const choosePhoto = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
        quality: 0.8,
      });
      if (result.didCancel) return;
      const asset = result.assets && result.assets[0];
      if (asset && asset.uri) {
        setAvatarUri(asset.uri);
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const saveProfile = async () => {
    try {
      setIsSaving(true);
      const tasks: Promise<void>[] = [] as unknown as Promise<void>[];
      if (avatarUri) {
        tasks.push(AsyncStorage.setItem(AVATAR_STORAGE_KEY, avatarUri));
      } else {
        tasks.push(AsyncStorage.removeItem(AVATAR_STORAGE_KEY));
      }
      tasks.push(AsyncStorage.setItem(FIRST_NAME_STORAGE_KEY, firstName || ''));
      tasks.push(AsyncStorage.setItem(LAST_NAME_STORAGE_KEY, lastName || ''));
      await Promise.all(tasks);
      Alert.alert('Success', 'Profile updated', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Error', 'Failed to save');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
          ) : (
            <Image source={images.profile} style={styles.avatarPlaceholder} />
          )}
        </View>

        <TouchableOpacity style={styles.chooseButton} onPress={choosePhoto}>
          <Text style={styles.chooseButtonText}>Choose Photo</Text>
        </TouchableOpacity>

        <View style={styles.formGroup}>
          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter first name"
            placeholderTextColor="#6c757d"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter last name"
            placeholderTextColor="#6c757d"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          />
        </View>

        <TouchableOpacity
          style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
          onPress={saveProfile}
          disabled={isSaving}
        >
          <Text style={styles.saveButtonText}>{isSaving ? 'Saving...' : 'Save'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#212529',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
  },
  placeholder: {
    width: 40,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#212529',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    tintColor: '#6c757d',
  },
  chooseButton: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginBottom: 16,
  },
  chooseButtonText: {
    color: '#212529',
    fontSize: 16,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#007bff',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#6c757d',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProfileUpdateScreen;


