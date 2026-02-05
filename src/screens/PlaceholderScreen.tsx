import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from '../theme';

export const PlaceholderScreen = ({ route }: any) => (
  <View style={styles.container}>
    <Text style={styles.text}>{route.name} Screen</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.backgroundDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Theme.colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
});
