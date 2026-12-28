import { StyleSheet, Text, View, Pressable, Button, useWindowDimensions, ImageBackground, TextInput } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Mypages from './Mypages';
import axios from 'axios';

export default function LoginScreen() {
const { height, width } = useWindowDimensions();

  return (
    <ImageBackground
    source={require('./media/signup-bg.jpeg')}
    resizeMode='cover'
    style={{flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12}}
    >
      <Text style={styles.heading}>Login</Text>

    <View style={styles.buttonsarea}>
      <TextInput style={styles.inputs} placeholder='Email...'></TextInput>

      <TextInput style={styles.inputs} placeholder='Password...'></TextInput>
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
    fontSize: 30,
    backgroundColor: 'rgba(18,24,30, 0.84)',
    padding: 14,
    borderRadius: 12,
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
    color: '#FFFFFF',
    fontSize: 16,
    width: 280,
  }
 
});
