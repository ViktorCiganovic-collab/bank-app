import { StyleSheet, Text, View, Pressable, Button, useWindowDimensions, ImageBackground, TextInput, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Mypages from './Mypages';
import axios from 'axios';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as SecureStore from 'expo-secure-store';

export default function LoginScreen() {
const { height, width } = useWindowDimensions();
const [loading, setLoading] = useState(false);
const [error, setError] = useState(false);
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigation = useNavigation();

const submitLogin = async () => {
  try {
    setLoading(true);
    setError(null);

    const res = await axios.post(
      "http://192.168.0.3:5153/api/account/login",
      {
        email: email.trim(),
        password,
      },
      { timeout: 10000 }
    );
    if (res.status >= 200 && res.status < 300) {
  const token = res.data?.token; 
  if (token) {
    await SecureStore.setItemAsync('authToken', token);
  }
  navigation.replace('MyPages');
  return;
}

    console.log("SUCCESS:", res.status, res.data);
  } catch (err) {
    console.error("Error logging in", err);

    if (err.response) {
      const status = err.response.status;
      const serverMessage =
        err.response.data?.message ||
        err.response.data?.title ||
        (typeof err.response.data === "string" ? err.response.data : null);

      switch (status) {
        case 400:
          setError(serverMessage || "Some information is missing. Please check all fields.");
          break;
        case 401:
          setError("You are not authorized. Please sign in again.");
          break;
        case 403:
          setError("You don't have permission to perform this action.");
          break;
        case 404:
          setError("Requested resource was not found.");
          break;
        case 409:
          setError(serverMessage || "Conflict detected. Please refresh and try again.");
          break;
        case 422:
          setError(serverMessage || "Some fields are invalid. Please review your input.");
          break;
        case 429:
          setError("Too many requests. Please wait a moment and try again.");
          break;
        case 500:
        case 502:
        case 503:
          setError("Server is having trouble right now. Please try again shortly.");
          break;
        default:
          setError(serverMessage || `Unexpected error (${status}). Please try again.`);
      }
    } else if (err.request) {
      // Zahtjev je poslat, ali nije stigao nikakav odgovor (mreža, timeout, ugašen server)
      setError("No response from server. Check your connection and try again.");
    } else {
      // Greška prije slanja zahtjeva (npr. loše podešen Axios poziv)
      setError("Something went wrong while preparing the request.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <ImageBackground
    source={require('./media/signup-bg.jpeg')}
    resizeMode='cover'
    style={{flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12}}
    >
      <Text style={styles.heading}>Login</Text>

    <View style={styles.buttonsarea}>
      <TextInput style={styles.inputs} placeholder='Email...' value={email} onChangeText={setEmail}></TextInput>

      <TextInput style={styles.inputs} placeholder='Password...' value={password} onChangeText={setPassword}></TextInput>

      {loading ? (<ActivityIndicator />) : (<Pressable onPress={submitLogin} style={styles.button}  disabled={loading}>
              <Text style={styles.text}>Sign in</Text>
            </Pressable>)}
        
      {error && <Text style={{color: 'red', textAlign: 'center'}}>{error}</Text>}

      
    </View>    
    </ImageBackground>
  );
}

const Stack = createStackNavigator();

<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Mypages" component={Mypages} />
  </Stack.Navigator>
</NavigationContainer>

const styles = StyleSheet.create({
  heading: {
    color: "white",
    fontSize: 22,
    backgroundColor: 'rgba(18,24,30, 0.84)',
    padding: 9,
    borderRadius: 12,
    width: 280,
    textAlign: "center"
  },
  buttonsarea: {
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 12
  },
  inputs: {
    backgroundColor: 'rgba(255, 255, 255, 0.84)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: 'black',
    fontSize: 16,
    width: 280,
  },
  text: {
    color: "white",
    backgroundColor: 'rgba(18,24,30, 0.84)',
    padding: 20,
    borderRadius: 12,
  }
 
});
