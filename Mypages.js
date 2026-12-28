import {View, StyleSheet, Text} from 'react-native';

export default function Mypages() {
  return (
    <View style={styles.container}>
      <Text>Mypages</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});