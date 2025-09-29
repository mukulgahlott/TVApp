import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { images } from '../assets';

type ActiveTab = 'home' | 'services' | 'settings';

interface ClientBottomNavProps {
  navigation: any;
  active: ActiveTab;
}

const ClientBottomNav: React.FC<ClientBottomNavProps> = ({ navigation, active }) => {
  return (
    <View style={styles.bottomNav}>
      <TouchableOpacity 
        style={[styles.navItem, active === 'home' && styles.activeNavItem]}
        onPress={() => navigation.navigate('ClientHome')}
      >
        <Image 
          source={images.home} 
          style={[styles.navIconImage, active === 'home' && styles.activeNavIconImage]} 
        />
        <Text style={[styles.navText, active === 'home' && styles.activeNavText]}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.navItem, active === 'services' && styles.activeNavItem]}
        onPress={() => navigation.navigate('PaymentHistory')}
      >
        <Image 
          source={images.services} 
          style={[styles.navIconImage, active === 'services' && styles.activeNavIconImage]} 
        />
        <Text style={[styles.navText, active === 'services' && styles.activeNavText]}>Services</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.navItem, active === 'settings' && styles.activeNavItem]}
        onPress={() => navigation.navigate('ClientSettings')}
      >
        <Image 
          source={images.settings} 
          style={[styles.navIconImage, active === 'settings' && styles.activeNavIconImage]} 
        />
        <Text style={[styles.navText, active === 'settings' && styles.activeNavText]}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  activeNavItem: {},
  navIconImage: {
    width: 20,
    height: 20,
    marginBottom: 4,
    tintColor: '#6c757d',
    resizeMode: 'contain',
  },
  activeNavIconImage: {
    tintColor: '#007bff',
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

export default ClientBottomNav;


