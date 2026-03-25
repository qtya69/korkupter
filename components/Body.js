/*
* File: Body.js
* Author: Traxler Koppány
* Copyright: 2026, Traxler Koppány
* Group: Szoft II/N
* Date: 2026-03-25
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

const Body = () => {
    const [radius, setRadius] = useState('');
    const [height, setHeight] = useState('');
    const [result, setResult] = useState('');

    function calculate() {
        let r = Number(radius);
        let h = Number(height);
    
    let v = Math.PI * r * r * h;
    
    setResult(v.toFixed(2));
    }
  return (
    <View style={styles.body}>
      <Text>Sugár (r):</Text>
      <TextInput 
        style={styles.input} 
        onChangeText={setRadius} 
        keyboardType="numeric" 
      />

      <Text>Magasság (h):</Text>
      <TextInput 
        style={styles.input} 
        onChangeText={setHeight} 
        keyboardType="numeric" 
      />

      <Button title="Számítás" onPress={calculate} color="blue" />

      <Text style={styles.result}>Térfogat: {result}</Text>
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
    body: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: 'black',
    marginBottom: 15,
    padding: 5,
  },
  result: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
  },
})