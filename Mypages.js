import {View, StyleSheet, Text, ImageBackground, useWindowDimensions, Pressable} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import FinancesScreen from './Finances';
import HelpScreen from './Help';
import SettingsScreen from './Settings';
import { useState, useEffect } from 'react';
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useNavigation } from '@react-navigation/native';

const Tab = createBottomTabNavigator();
const API_BASE_URL = 'http://192.168.0.3:5153';

function MyPagesHome() {
const [accounts, setAccounts] = useState([]);
const [balance, setBalance] = useState(0);
const { height, width } = useWindowDimensions();
const navigation = useNavigation();

const formatAmount = (value) => {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0,00';
  return new Intl.NumberFormat('sv-SE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchAccounts = async () => {
      try {
        const token = await SecureStore.getItemAsync('authToken');
        if (!token) return;

        const res = await axios.get(`${API_BASE_URL}/api/Bankaccount/bankaccount`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        if (isMounted) {
          const accountsList = Array.isArray(res.data) ? res.data : [];
          setAccounts(accountsList);

          const aggregate = accountsList.reduce((agg, curr) => agg + Number(curr?.balance ?? 0), 0);
          setBalance(Number(aggregate.toFixed(2)));
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        console.log('Failed to fetch bank accounts:', err);
      }
    };

    fetchAccounts();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  return (
    <ImageBackground 
    source={require('./media/mypages.jpeg')}
    resizeMode='cover'
    style={{flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12}}
    >

      <Text style={styles.heading}>Available balance</Text>
      {accounts.length > 0 ? (<Text style={{fontSize: 30, fontWeight: 800 , color: 'rgb(185, 28, 28)'}}>{formatAmount(balance)} SEK</Text>) : <Text>0 SEK</Text>}
      <Text style={styles.paragraph}>All accounts</Text>

      <View style={styles.options}>
  <View style={styles.optionItem}>
    <View style={styles.circle}>
      <Ionicons name="checkbox-outline" size={24} color="#111" />
    </View>
    <Text style={styles.optionLabel}>Pay</Text>
  </View>

  <View style={styles.optionItem}>
    <View style={styles.circle}>
      <Ionicons name="swap-horizontal-outline" size={24} color="#111" />
    </View>
    <Text style={styles.optionLabel}>Transfer</Text>
  </View>

  <View style={styles.optionItem}>
    <View style={styles.circle}>
      <Ionicons name="newspaper-outline" size={24} color="#111" />
    </View>
    <Text style={styles.optionLabel}>Statements</Text>
  </View>
</View>

      <View style={{flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center' , marginTop: 15, width: 320}}><Text style={{color: 'rgb(185, 28, 28)', fontWeight: '600', fontSize: 16}}>My accounts</Text>
      <Ionicons name="chevron-forward" size={30} color="rgb(185, 28, 28)" />
      </View>

            {accounts.length > 0 ? (
        accounts.map((account) => (
          <Pressable key={account.id ?? account.accountNumber} style={styles.accountRow} onPress={() =>
    navigation.navigate('TransactionPages', {
      accountId: account.id,
      accountNumber: account.accountNumber,
    })
  }>
                         
            <Text style={styles.accountNumber}>NORDKR{account.accountNumber}</Text>
            <Text style={styles.accountBalance}>{formatAmount(account.balance)} SEK</Text>
        
          </Pressable>
         

        ))
      ) : (
        <Text style={styles.emptyText}>No accounts found</Text>
      )} 
    
    </ImageBackground>
  );
}

export default function MyPages() {
return ( 
    <Tab.Navigator screenOptions={{
    headerShown: false,
    tabBarShowLabel: false,
    }}>
        <Tab.Screen name="MyPages" component={MyPagesHome} options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }} />
      <Tab.Screen name="Finances" component={FinancesScreen} options={{
            tabBarIcon: ({ color, size }) => (
      <Ionicons name="trending-up-outline" size={size} color={color} /> ) }} />
    
      <Tab.Screen name="Help" component={HelpScreen} options={{
            tabBarIcon: ({ color, size }) => (
        <MaterialIcons name="help-outline" size={size} color={color} />),
          }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{
            tabBarIcon: ({ color, size }) => (
      <Ionicons name="settings-outline" size={size} color={color} />),
          }} />
    </Tab.Navigator>
  )
}

const styles = StyleSheet.create({  
  heading: {
    fontSize: 28,
    fontWeight: 600,
  },
  options: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 20,
  },
  optionItem: {
    alignItems: 'center',
    width: 76,
  },
  optionLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '600',
    color: 'rgb(15, 23, 42)',
  },
  circle: {
  width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(186, 230, 253, 0.85)',
    alignItems: 'center',
    justifyContent: 'center', 
  },
  accountRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingVertical: 14,
  paddingHorizontal: 18,
  width: '90%',
  borderRadius: 14,
  borderWidth: 1,
  backgroundColor: 'rgba(255, 255, 255, 0.75)',
  borderColor: 'rgba(255, 255, 255, 0.9)',
},
accountNumber: {
  fontSize: 16,
  color: 'rgb(15, 23, 42)',
  fontWeight: 600,
},
accountBalance: {
    fontSize: 16,
    fontWeight: '800',
    color: 'rgb(20, 83, 45)', 
    fontVariant: ['tabular-nums'],
  },
emptyText: {
  marginTop: 12,
  color: '#64748b',
},
});