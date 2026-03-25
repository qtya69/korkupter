/*
* File: Header.js
* Author: Traxler Koppány
* Copyright: 2026, Traxler Koppány
* Group: Szoft II/N
* Date: 2026-03-25
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Header = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Henger Térfogat</Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    header: {
    backgroundColor: 'lightblue',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
})