import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, RefreshControl } from 'react-native';
import ClientBottomNav from '../components/ClientBottomNav';
import { paymentService, Payment } from '../services';

interface PaymentHistoryScreenProps {
  navigation: any;
}

const PaymentHistoryScreen: React.FC<PaymentHistoryScreenProps> = ({ navigation }) => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadPayments = async () => {
    try {
      setError(null);
      const allPayments = await paymentService.getAllPayments();
      const paidPayments = allPayments.filter(p => p.status === 'paid');
      setPayments(paidPayments);
    } catch (e: any) {
      setError(e?.message || 'Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await loadPayments();
    } finally {
      setRefreshing(false);
    }
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Payment History</Text>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <FlatList
        data={payments}
        keyExtractor={(item) => String(item.id)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={[
          payments.length === 0 ? styles.emptyContainer : undefined,
          styles.listContent,
        ]}
        ListEmptyComponent={<Text style={styles.emptyText}>No past payments found.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.amountText}>${item.amount.toFixed(2)}</Text>
              <Text style={[styles.statusTag, styles.statusPaid]}>Paid</Text>
            </View>
            <Text style={styles.metaText}>Payment ID: {item.id}</Text>
            {item.created_at ? (
              <Text style={styles.metaText}>Date: {new Date(item.created_at).toLocaleDateString()}</Text>
            ) : null}
          </View>
        )}
      />
      <ClientBottomNav navigation={navigation} active="services" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 16,
  },
  errorText: {
    color: '#dc3545',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  amountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
  },
  statusTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: 12,
    overflow: 'hidden',
    color: '#155724',
  },
  statusPaid: {
    backgroundColor: '#d4edda',
  },
  metaText: {
    fontSize: 12,
    color: '#6c757d',
  },
  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#6c757d',
  },
  listContent: {
    paddingBottom: 90,
  },
});

export default PaymentHistoryScreen;


