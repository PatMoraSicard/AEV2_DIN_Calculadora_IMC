import React from 'react';
import { View,StyleSheet } from 'react-native';
import CalculadoraIMC from './components/CalculadoraIMC';

export default class App extends React.Component {
  render() {
    return (
      <View style={styles.container}>        
        <CalculadoraIMC />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});