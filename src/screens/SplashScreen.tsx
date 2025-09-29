import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SplashScreenProps {
  navigation: any;
}

const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.3);

  useEffect(() => {
    // Animate logo appearance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Check persisted auth state and navigate accordingly
    let isMounted = true;
    (async () => {
      try {
        const [storedIsAuth, storedRole, storedToken] = await Promise.all([
          AsyncStorage.getItem('isAuthenticated'),
          AsyncStorage.getItem('userRole'),
          AsyncStorage.getItem('authToken'),
        ]);

        const authenticated = storedIsAuth === 'true' || !!storedToken;

        // Small delay to let animation show briefly
        setTimeout(() => {
          if (!isMounted) return;
          if (authenticated && storedRole === 'worker') {
            navigation.replace('Dashboard');
          } else if (authenticated && storedRole === 'client') {
            navigation.replace('ClientHome');
          } else {
            navigation.replace('Login');
          }
        }, 1200);
      } catch (e) {
        navigation.replace('Login');
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [fadeAnim, scaleAnim, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.logo}>
          <Text style={styles.logoText}>TV</Text>
        </View>
        <Text style={styles.appName}>TV App</Text>
        <Text style={styles.tagline}>Your Entertainment Hub</Text>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 TV App</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#007bff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007bff',
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#6c757d',
    fontStyle: 'italic',
  },
  footer: {
    position: 'absolute',
    bottom: 50,
  },
  footerText: {
    color: '#6c757d',
    fontSize: 14,
  },
});

export default SplashScreen; 