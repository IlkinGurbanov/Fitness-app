import React from 'react';
import { View, StyleSheet } from 'react-native';
import { NutritionScreenContent } from '../components/nutrition/NutritionScreenContent';
import { colors } from '../theme';

export function NutritionScreen() {
  return (
    <View style={styles.screen}>
      <NutritionScreenContent />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
});