import { StyleSheet, Text, View, Pressable, Button, useWindowDimensions, ImageBackground, TextInput, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Mypages from './Mypages';
import axios from 'axios';
import { useSafeAreaFrame } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';

export default function SignupScreen() {
const { height, width } = useWindowDimensions();
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [phone, setPhone] = useState('');
const [name, setName] = useState('');
const [lastname, setLastname] = useState('');
const [city, setCity] = useState('');
const [ssn, setSSN] = useState('');
const [loading, setLoading] = useState(false);
const [error, setError] = useState(false);
const [success, setSuccess] = useState(false);
const [errorMsg, setErrorMsg] = useState('');

const handleRegister = async () => {
  console.log('HIT handleRegister', { email, name, lastname });
  try {
    setLoading(true);
    setError(false);
    setSuccess(false);
    setErrorMsg('');

    const res = await axios.post('http://192.168.0.3:5153/api/account/register', {
      firstName: name.trim(),
      lastName: lastname.trim(),
      email: email.trim(),
      password,
      phoneNumber: phone.trim() || null,
      ssn: ssn.trim(),
      city: city.trim(),
    });

    console.log('SUCCESS:', res.status, res.data);
    setSuccess(true);
  } catch (err) {
    const status = err.response?.status ?? 'NO_STATUS';
    const data = err.response?.data;
    const serverMsg =
      data?.message ||
      data?.title ||
      (typeof data === 'string' ? data : null) ||
      err.message ||
      'Unknown error';

    const fullMsg = `${status}: ${serverMsg}`;
    console.log('REGISTER_ERR_FULL:', fullMsg, JSON.stringify(data));
    setErrorMsg(fullMsg);
    setError(true);
  } finally {
    setLoading(false);
  }
};

  return (

    <ImageBackground
    source={require('./media/signup-background.jpeg')}
    resizeMode='cover'
    style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
    >

    <View style={styles.form}>

      <Text style={{fontSize: 28, color: 'white', fontWeight: 600}}>Become our customer</Text>
      <Text style={{fontsize: 14, color: 'white', backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: 12, borderRadius: 12}}>Open your NordKrona account in minutes</Text>

      <TextInput value={name} onChangeText={setName} style={styles.inputs} placeholder='Enter your first name..' />

      <TextInput value={lastname} onChangeText={setLastname} style={styles.inputs} placeholder='Enter your last name..' />

      <TextInput value={email} onChangeText={setEmail} style={styles.inputs} placeholder='Enter your email..' />

      <TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.inputs} placeholder='Enter a password at least 8 characters..' />

      <TextInput value={phone} onChangeText={setPhone} style={styles.inputs} placeholder='Enter your phone number' />

      <TextInput value={ssn} onChangeText={setSSN} style={styles.inputs} placeholder='Enter your social security number..' />

      <TextInput value={city} onChangeText={setCity} style={styles.inputs} placeholder='Enter your city..' />

      {loading ? (<ActivityIndicator size="large" color="#0000ff" />) : (<Pressable onPress={handleRegister} style={styles.button}  disabled={loading}>
        <Text style={styles.text}>Create Account</Text>
      </Pressable>)}

      {error && (<Text style={{color: "red", marginTop: 12}}>{errorMsg}</Text>)}
      {success && (<Text style={{color: "green", marginTop: 12}}>Your account is registered!</Text>)}
      

    </View>
     
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
 button: {  
    backgroundColor: 'rgba(18,24,30, 0.84)',
    padding: 14,
    borderRadius: 12,
    width: 200
 },
 text: {
    color: "white",  
    fontSize: 16,
    backgroundColor: 'rgba(28,34,40, 0.54)',
    padding: 10,
    borderRadius: 12
 },
 form: {
  gap: 12,
 },
 inputs: {
  backgroundColor: 'rgba(255, 255, 255, 0.64)', 
  width: 300,
}

});