import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TextInput } from 'react-native';

function SectionHeader({ title, action }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Address and search */}
      <View style={styles.card}>
        <Text style={styles.muted}>Delivery Address</Text>
        <Text style={styles.address}>92 High Street, London</Text>
        <TextInput placeholder="Search anything you want" style={styles.search} />
      </View>

      {/* Explore Categories horizontal */}
      <SectionHeader title="Explore Categories" action="View All" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
        {[
          'Fruits & Vegetables',
          'Fish & Meat',
          'Cooking Element',
          'Home & Cleaning',
        ].map((title, idx) => (
          <View key={idx} style={styles.categoryCard}>
            <View style={styles.categoryImage} />
            <Text style={styles.categoryTitle}>{title}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Flash Sale grid */}
      <SectionHeader title="Flash Sale" action="View All" />
      <View style={styles.grid}>
        {new Array(6).fill(0).map((_, idx) => (
          <View key={idx} style={styles.productCard}>
            <View style={styles.productThumb} />
            <Text numberOfLines={2} style={styles.productName}>Sample Product {idx + 1}</Text>
            <Text style={styles.priceRow}>
              <Text style={styles.price}>TK {95 + idx * 10} </Text>
              <Text style={styles.strike}>TK {105 + idx * 10}</Text>
            </Text>
          </View>
        ))}
      </View>

      {/* Frequently Order */}
      <SectionHeader title="Frequently Order" action="View All" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
        {new Array(10).fill(0).map((_, idx) => (
          <View key={idx} style={styles.smallCard}>
            <View style={styles.smallThumb} />
            <Text style={styles.smallTitle}>Item {idx + 1}</Text>
          </View>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16, paddingBottom: 40 },
  card: {
    backgroundColor: '#fafafa',
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  muted: { color: '#757575', fontSize: 12 },
  address: { fontWeight: '600', fontSize: 16 },
  search: {
    marginTop: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sectionHeader: {
    marginTop: 18,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  sectionAction: { color: '#ff6a00', fontWeight: '600' },
  horizontalList: { gap: 12 },
  categoryCard: {
    width: 180,
    padding: 14,
    backgroundColor: '#f6f7fb',
    borderRadius: 14,
  },
  categoryImage: { width: '100%', height: 72 },
  categoryTitle: { marginTop: 8, fontWeight: '600' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#f6f7fb',
    borderRadius: 12,
    padding: 12,
  },
  productThumb: { height: 100, backgroundColor: '#e8ebf5', borderRadius: 10 },
  productName: { marginTop: 8, fontWeight: '600' },
  priceRow: { marginTop: 6 },
  price: { color: '#ff6a00', fontWeight: '700' },
  strike: { color: '#9e9e9e', textDecorationLine: 'line-through' },
  smallCard: {
    width: 120,
    padding: 12,
    backgroundColor: '#f6f7fb',
    borderRadius: 12,
  },
  smallThumb: { height: 70, backgroundColor: '#e8ebf5', borderRadius: 10 },
  smallTitle: { marginTop: 6, fontWeight: '600' },
});


