import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const categories = [
  'Fruits & Vegetables',
  'Fishes & Meat',
  'Cooking Element',
  'Home & Cleaning',
  'Pest Control',
  'Kitchen Appliances',
  'Snacks Item',
  'Dairy & Sweets',
  'Personal Care',
  'Stationery & Office',
  'Toys',
  'Health & Beauty',
];

export default function CategoriesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>All Categories</Text>
      <View style={styles.grid}>
        {categories.map((name, idx) => (
          <View key={idx} style={styles.tile}>
            <View style={styles.thumb} />
            <Text style={styles.tileTitle}>{name}</Text>
            <Text style={styles.subtitle}>20+ Products</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  tile: { width: '48%', backgroundColor: '#f1f6ff', borderRadius: 14, padding: 14 },
  thumb: { height: 70, backgroundColor: '#dde7fb', borderRadius: 10 },
  tileTitle: { marginTop: 8, fontWeight: '700' },
  subtitle: { marginTop: 2, color: '#666' },
});


