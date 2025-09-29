import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const items = [
  { name: 'Onion (Indian)', price: 95, unit: '1 kg' },
  { name: 'Miniket Rice Premium', price: 375, unit: '5 kg' },
  { name: 'White Sugar', price: 135, unit: '1 kg' },
  { name: 'Coriander Leaves', price: 9, unit: '100 gm' },
  { name: 'Potato Regular', price: 69, unit: '1 kg' },
  { name: 'Chicken Egg (Layer)', price: 129, unit: '12 pcs' },
];

export default function CartScreen() {
  const total = items.reduce((sum, it) => sum + it.price, 0);
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Shopping Bag</Text>
        <View style={styles.noticeBox}>
          <Text style={styles.notice}>The discount has been automatically deducted on your shopping items!</Text>
        </View>
        <Text style={styles.sectionLabel}>My Orders</Text>
        <View style={styles.list}>
          {items.map((it, idx) => (
            <View key={idx} style={styles.row}>
              <View style={styles.rowLeft}>
                <View style={styles.thumb} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{it.name}</Text>
                  <Text style={styles.itemMeta}>TK {it.price}  •  {it.unit}</Text>
                </View>
              </View>
              <View style={styles.counter}>
                <Text style={styles.counterBtn}>-</Text>
                <Text style={styles.counterQty}>1</Text>
                <Text style={styles.counterBtn}>+</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={styles.deliveryBox}>
          <Text style={styles.deliveryText}>Delivery fee is reduced to TK 39 from TK 49</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.badge}><Text style={styles.badgeText}>{items.length}</Text></View>
        <TouchableOpacity style={styles.reviewBtn}><Text style={styles.reviewText}>Review Address</Text></TouchableOpacity>
        <View style={styles.totalBtn}><Text style={styles.totalText}>TK {total}</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 16, paddingBottom: 120 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  noticeBox: { backgroundColor: '#fff7e6', borderColor: '#ffd699', borderWidth: 1, padding: 12, borderRadius: 12 },
  notice: { color: '#a36c00' },
  sectionLabel: { marginTop: 16, marginBottom: 8, fontWeight: '700' },
  list: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f6f7fb', borderRadius: 12, padding: 10 },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  thumb: { width: 48, height: 48, backgroundColor: '#e8ebf5', borderRadius: 10 },
  itemName: { fontWeight: '700' },
  itemMeta: { color: '#ff6a00', marginTop: 2 },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  counterBtn: { width: 26, height: 26, textAlign: 'center', lineHeight: 26, borderRadius: 13, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  counterQty: { minWidth: 16, textAlign: 'center', fontWeight: '700' },
  deliveryBox: { marginTop: 14, backgroundColor: '#ecfff1', borderWidth: 1, borderColor: '#b6efc8', borderRadius: 12, padding: 12 },
  deliveryText: { color: '#1b8a3f' },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', padding: 12, gap: 10, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#eee' },
  badge: { width: 42, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ff6a00', borderRadius: 8 },
  badgeText: { color: '#fff', fontWeight: '700' },
  reviewBtn: { flex: 1, backgroundColor: '#ff7d1a', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  reviewText: { color: '#fff', fontWeight: '700' },
  totalBtn: { width: 110, backgroundColor: '#222', borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  totalText: { color: '#fff', fontWeight: '700' },
});


