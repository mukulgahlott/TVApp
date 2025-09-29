import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { images } from '../assets';
import ClientBottomNav from '../components/ClientBottomNav';

interface ClientHomeScreenProps {
  navigation: any;
}

const ClientHomeScreen: React.FC<ClientHomeScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileSection}>
          <View style={styles.profileImage}>
            <Text style={styles.profileInitial}>A</Text>
          </View>
        </View>
        <Text style={styles.headerTitle}>Home</Text>
        <TouchableOpacity 
          style={styles.settingsButton}
          onPress={() => navigation.navigate('ClientSettings')}
        >
          <Image source={images.settings} style={styles.iconImageSmall} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Greeting */}
        <Text style={styles.greeting}>Hi, Amelia</Text>
        
        {/* Services Section */}
        <Text style={styles.sectionTitle}>Services</Text>
        
        {/* Service Items */}
        <TouchableOpacity 
          style={styles.serviceItem}
          onPress={() => navigation.navigate('ManualRecharge')}
        >
          <View style={styles.serviceIcon}>
            <Image source={images.card} style={styles.serviceIconImage} />
          </View>
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>Manual Recharge</Text>
            <Text style={styles.serviceDescription}>Recharge your account manually.</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.serviceItem}
          onPress={() => navigation.navigate('PaymentHistory')}
        >
          <View style={styles.serviceIcon}>
            <Image source={images.services} style={styles.serviceIconImage} />
          </View>
          <View style={styles.serviceContent}>
            <Text style={styles.serviceTitle}>Your Payments</Text>
            <Text style={styles.serviceDescription}>View all payments you made to workers.</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation */}
      <ClientBottomNav navigation={navigation} active="home" />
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
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007bff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
  },
  settingsButton: {
    padding: 8,
  },
  iconImageSmall: {
    width: 20,
    height: 20,
    tintColor: '#6c757d',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 20,
  },
  serviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  serviceIcon: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  serviceIconText: {
    fontSize: 20,
  },
  serviceIconImage: {
    width: 24,
    height: 24,
    tintColor: '#007bff',
    resizeMode: 'contain',
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },
  
  navText: {
    fontSize: 12,
    color: '#6c757d',
    fontWeight: '500',
  },
  activeNavText: {
    color: '#007bff',
  },
});

export default ClientHomeScreen; 