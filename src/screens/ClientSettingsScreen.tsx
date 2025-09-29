import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Switch,
  Alert,
  Image,
} from 'react-native';
import { useUser } from '../context/UserContext';
import ClientBottomNav from '../components/ClientBottomNav';
import { images } from '../assets';

interface ClientSettingsScreenProps {
  navigation: any;
}

const ClientSettingsScreen: React.FC<ClientSettingsScreenProps> = ({ navigation }) => {
  const { logout, notificationsEnabled, setNotificationsEnabled } = useUser();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.placeholder} />
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Settings Options */}
      <View style={styles.settingsContainer}>
        {/* Notifications */}
        <TouchableOpacity style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Image source={images.notification} style={styles.settingIconImage} />
            <Text style={styles.settingText}>Notifications</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#e9ecef', true: '#007bff' }}
            thumbColor={notificationsEnabled ? '#ffffff' : '#ffffff'}
          />
        </TouchableOpacity>

        {/* Contact Us */}
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>❓</Text>
            <Text style={styles.settingText}>Contact Us</Text>
          </View>
          <View style={styles.settingRight}>
            <Text style={styles.settingValue}>Admin Name: Demo</Text>
          </View>
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>📞</Text>
            <Text style={styles.settingText}>Mobile</Text>
          </View>
          <View style={styles.settingRight}>
            <Text style={styles.settingValue}>+91 98765 43210</Text>
          </View>
        </View>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutContainer}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      <ClientBottomNav navigation={navigation} active="settings" />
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
  settingsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f8f9fa',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    fontSize: 20,
    marginRight: 16,
  },
  settingIconImage: {
    width: 20,
    height: 20,
    tintColor: '#6c757d',
    marginRight: 16,
    resizeMode: 'contain',
  },
  settingText: {
    fontSize: 16,
    color: '#212529',
    fontWeight: '500',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 16,
    color: '#6c757d',
  },
  chevronIcon: {
    fontSize: 18,
    color: '#6c757d',
  },
  logoutContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logoutButton: {
    backgroundColor: '#007bff',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ClientSettingsScreen; 