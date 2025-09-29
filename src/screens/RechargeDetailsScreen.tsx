import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

interface Recharge {
  name: string;
  days: number;
  avatar: string;
}

interface RechargeDetailsScreenProps {
  navigation: any;
  route: { params?: { recharge?: Recharge } };
}

const RechargeDetailsScreen: React.FC<RechargeDetailsScreenProps> = ({ navigation, route }) => {
  const recharge = route.params?.recharge;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{recharge?.name || 'Recharge Details'}</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{recharge?.name ?? '-'}</Text>
        <Text style={styles.label}>Due In</Text>
        <Text style={styles.value}>{recharge?.days ?? '-'} days</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: '#e9ecef'
  },
  backButton: { padding: 8 },
  backIcon: { fontSize: 24, color: '#212529' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#212529' },
  placeholder: { width: 40 },
  content: { padding: 20 },
  label: { fontSize: 14, color: '#6c757d', marginTop: 12 },
  value: { fontSize: 18, color: '#212529', fontWeight: '600', marginTop: 4 },
});

export default RechargeDetailsScreen;


