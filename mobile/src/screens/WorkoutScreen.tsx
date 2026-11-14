import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { WorkoutHeader } from '../components/workout/WorkoutHeader';
import { colors } from '../theme';

export function WorkoutScreen() {
  return (
    <View style={styles.screen}>
      <WorkoutHeader
        onPressHistory={() => {
          // Keçmiş antrenmanlar ekranına keçid
        }}
        onPressProfile={() => {
          // Profil ekranına keçid
        }}
      />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Antrenman ekranının digər bölmələri buraya gələcək */}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    paddingBottom: 24,
  },
});