/*
* File: Footer.js
* Author: Traxler Koppány
* Copyright: 2026, Traxler Koppány
* Group: Szoft II/N
* Date: 2026-03-25
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text>Traxler Koppány, SZOFT-II-N, 2026-03-25</Text>
    </View>
  )
}

export default Footer

const styles = StyleSheet.create({
    footer: {
    backgroundColor: '#ccc',
    padding: 10,
    alignItems: 'center',
  },
})