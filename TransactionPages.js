import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const API_BASE_URL = 'http://192.168.0.3:5153';

const formatAmount = (value) => {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0,00';
  return new Intl.NumberFormat('sv-SE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

export default function TransactionPages({ route }) {
  const { accountId, accountNumber } = route.params;
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  const insets = useSafeAreaInsets();
  const isIncome = (type) => String(type).toLowerCase() === 'income';

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchTransactions = async () => {
      setLoading(true);
      setErrorMsg(null);

      try {
        const token = await SecureStore.getItemAsync('authToken');
        if (!token) {
          if (isMounted) setErrorMsg('Missing auth token.');
          return;
        }

        const res = await axios.get(
          `${API_BASE_URL}/api/Bankaccount/${accountId}/alltransactions`,
          {
            headers: { Authorization: `Bearer ${token}` },
            signal: controller.signal,
          }
        );

        if (isMounted) {
          const list = Array.isArray(res.data) ? res.data : [];
          setTransactions(list);
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        const status = err?.response?.status;
        console.log('Failed to fetch transactions:', status, err?.message);
        if (isMounted) {
          setErrorMsg(status ? `API error (${status})` : 'Network error');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTransactions();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [accountId]);

 useEffect(() => {
  let isMounted = true;
  const controller = new AbortController();

  const fetchAccountDetails = async () => {
    try {
      const token = await SecureStore.getItemAsync('authToken');
      if (!token) return;

      const res = await axios.get(
        `${API_BASE_URL}/api/Bankaccount/bankaccount`,
        {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        }
      );

      if (!isMounted) return;

      if (Array.isArray(res.data)) {
        setAccounts(res.data);
      } else if (res.data && typeof res.data === 'object') {
        setAccounts([res.data]);
      } else {
        setAccounts([]);
      }
    } catch (err) {
      if (axios.isCancel(err)) return;
      console.error('Error fetching account details', err);
    }
  };

  fetchAccountDetails();

  return () => {
    isMounted = false;
    controller.abort();
  };
}, [accountNumber]);

  const formatDate = (value) => {
  if (!value) return '';

  if (typeof value === 'string') {
    const match = value.trim().match(/^(\d{4}-\d{2}-\d{2})/);
    if (match) return match[1];
  }

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
};

const balance = accounts?.[0]?.balance;
const numericBalance = Number(balance);
const hasBalance = balance != null && Number.isFinite(numericBalance);

const formattedBalance = hasBalance
  ? `${numericBalance > 0 ? '+' : ''}${new Intl.NumberFormat('sv-SE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericBalance)} SEK`
  : '—';

  return (
    <ImageBackground
      source={require('./media/transactionpage_bg.jpeg')}
      resizeMode="cover"
      style={styles.bg}
    >
      <View style={styles.overlay}>
        <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
          <Text style={styles.headerTitle}>Account: NORDKR{accountNumber}</Text>
          <Text style={{color: 'white', marginTop: 12, marginBottom: 12}}>Available amount: {formattedBalance} SEK</Text>

          {loading ? (
            <ActivityIndicator color="#FFFFFF" style={{ marginTop: 32 }} />
          ) : errorMsg ? (
            <Text style={styles.statusText}>{errorMsg}</Text>
          ) : transactions.length === 0 ? (
            <Text style={styles.statusText}>No transactions for this account.</Text>
          ) : (
            <FlatList
  data={transactions}
  keyExtractor={(item, index) => String(item.id ?? item.Id ?? index)}
  contentContainerStyle={{
    paddingBottom: Math.max(insets.bottom + 24, 40),
    gap: 10,
  }}
  renderItem={({ item }) => {
    const type = item.type ?? item.Type ?? 'Transaction';
    const rawAmount = Number(item.amount ?? item.Amount ?? 0);
    const positive = isIncome(type) || rawAmount > 0;
    const prefix = isIncome(type) ? '+' : rawAmount < 0 ? '' : '-';

    return (
      <View style={styles.card}>
        <View>
          <Text style={styles.typeText}>{type}</Text>
          <Text style={styles.dateText}>
            {formatDate(item.createdAt ?? item.CreatedAt)}
          </Text>
        </View>

        <Text
          style={[
            styles.amountText,
            { color: positive ? '#7EE0B2' : 'red' },
          ]}
        >
          {prefix}
          {formatAmount(Math.abs(rawAmount))} SEK
        </Text>
      </View>
    );
  }}
/>
          )}
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(10, 18, 28, 0.45)',
  },
  safe: {
    flex: 1,
    paddingHorizontal: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '600',
    marginTop: 22,
    marginBottom: 16,
    fontVariant: ['tabular-nums'],
  },
  statusText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    marginTop: 24,
  },
  listContent: {
    paddingBottom: 32,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 25, 38, 0.72)',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  typeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },
  amountText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  dateText: {
    color: 'white',
    fontWeight: 800,
  }
});