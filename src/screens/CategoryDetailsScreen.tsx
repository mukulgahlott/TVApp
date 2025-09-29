import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native';

interface CategoryDetailsScreenProps {
  navigation: any;
  route: { params?: { category?: string } };
}

const CategoryDetailsScreen: React.FC<CategoryDetailsScreenProps> = ({ navigation, route }) => {
  const category = route.params?.category ?? 'Category';

  const dataByCategory: Record<string, string[]> = {
    Movies: ['Inception', 'Interstellar', 'The Dark Knight', 'Avatar 2'],
    'Live TV': ['News Channel', 'Sports Channel', 'Music Channel', 'Kids Channel'],
    Music: ['Top Hits', 'Rock Classics', 'Chill Vibes', 'Workout Mix'],
  };

  const items = dataByCategory[category] ?? ['No data available'];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content}>
        {items.map((item, idx) => (
          <View key={`${item}-${idx}`} style={styles.itemCard}>
            <Text style={styles.itemTitle}>{item}</Text>
            <Text style={styles.itemSubtitle}>Details about {item}</Text>
          </View>
        ))}
      </ScrollView>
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
    padding: 20,
  },
  itemCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#6c757d',
  },
});

export default CategoryDetailsScreen;


