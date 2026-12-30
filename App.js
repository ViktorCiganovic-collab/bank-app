import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, Button, useWindowDimensions, ImageBackground } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { CardStyleInterpolators, createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './Login';
import SignupScreen from './Signup';
import Mypages from './Mypages';
import TransactionPages from './TransactionPages';
import { Ionicons } from '@expo/vector-icons';

const Stack = createStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('./media/firstpage-bg.jpeg')}
      resizeMode="cover"
      style={styles.bg}
    >
      <Text style={styles.heading}>Welcome to NordKrona Bank</Text>
      <Pressable
        style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.btnText}>Login</Text>
      </Pressable>
      
      <Pressable style={styles.getMember} onPress={() => navigation.navigate('Signup')}>
      <Text style={styles.link}>Become customer</Text>
      <Ionicons name="person-add-outline" size={20} color="#FFFFFF" />
      </Pressable>
      

    </ImageBackground>
  );
}

export default function App() {
  return (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="MyPages" component={Mypages} />
      <Stack.Screen name="TransactionPages" component={TransactionPages} />
    </Stack.Navigator>
  </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    width: 200,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: '#0F172A',
    alignItems: 'center',
  },
  btnPressed: {
    opacity: 0.85,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  heading: {
    color: "white",
    fontSize: 20,
    marginBottom: 10
  },
  link: {
    color: "white",
    marginTop: 8,
  },
  getMember: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 10,
  }
});