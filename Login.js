import { StyleSheet, Text, View, Pressable, Button, useWindowDimensions, ImageBackground, TextInput, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Mypages from './Mypages';
import axios from 'axios';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as SecureStore from 'expo-secure-store';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';


export default function LoginScreen() {
const { height, width } = useWindowDimensions();
const [loading, setLoading] = useState(false);
const [error, setError] = useState(false);
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [showPassword, setShowPassword] = useState(false);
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
      resizeMode="cover"
      style={styles.background}
    >
      <Text style={styles.heading}>Login</Text>

      <View style={styles.buttonsarea}>
        <TextInput
          style={styles.inputs}
          placeholder="Email..."
          placeholderTextColor="#64748b"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <View style={styles.passwordBox}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Password..."
            placeholderTextColor="#64748b"
            value={password}
            onChangeText={setPassword}
            autoCorrect={false}
            autoCapitalize="none"
            autoComplete="current-password"
            textContentType="password"
            secureTextEntry={!showPassword}
          />
          <Pressable
            onPress={() => setShowPassword((prev) => !prev)}
            hitSlop={10}
            style={styles.eyeButton}
            accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#64748b"
            />
          </Pressable>
        </View>

        {loading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Pressable onPress={submitLogin} style={styles.button} disabled={loading}>
            <Text style={styles.text}>Sign in</Text>
          </Pressable>
        )}

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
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
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  heading: {
    color: 'white',
    fontSize: 22,
    backgroundColor: 'rgba(18,24,30, 0.84)',
    padding: 9,
    borderRadius: 12,
    width: 280,
    textAlign: 'center',
  },
  buttonsarea: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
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
  passwordBox: {
    width: 280,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.84)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    borderRadius: 12,
    paddingLeft: 16,
    paddingRight: 10,
    overflow: 'hidden',
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    color: 'black',
    fontSize: 16,
    padding: 0,
    margin: 0,
  },
  eyeButton: {
    width: 36,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    width: 280,
  },
  text: {
    color: 'white',
    backgroundColor: 'rgba(18,24,30, 0.84)',
    padding: 18,
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#fca5a5',
    textAlign: 'center',
    width: 280,
    fontSize: 14,
  },
});
