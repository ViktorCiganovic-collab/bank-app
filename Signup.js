import { StyleSheet, Text, View, Pressable, Button, useWindowDimensions, ImageBackground, TextInput } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Mypages from './Mypages';
import axios from 'axios';

export default function SignupScreen() {
const { height, width } = useWindowDimensions();

  return (

    <ImageBackground
    source={require('./media/signup-background.jpeg')}
    resizeMode='cover'
    style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}
    >

     
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
 

});