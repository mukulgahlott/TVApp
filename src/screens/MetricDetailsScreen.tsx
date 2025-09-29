import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

interface MetricDetailsScreenProps {
  navigation: any;
  route: { params?: { metric?: { title: string; value: string; change: string; isPositive: boolean } } };
}

const MetricDetailsScreen: React.FC<MetricDetailsScreenProps> = ({ navigation, route }) => {
  const metric = route.params?.metric;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{metric?.title || 'Details'}</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.valueText}>{metric?.value ?? '-'}</Text>
        {metric && (
          <Text style={[styles.changeText, { color: metric.isPositive ? '#28a745' : '#dc3545' }]}>
            {metric.change}
          </Text>
        )}
        <Text style={styles.description}>Detailed information about {metric?.title ?? 'this metric'} goes here.</Text>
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
  valueText: { fontSize: 40, fontWeight: 'bold', color: '#212529', marginBottom: 8 },
  changeText: { fontSize: 18, fontWeight: '600', marginBottom: 20 },
  description: { fontSize: 16, color: '#6c757d' },
});

export default MetricDetailsScreen;


