import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ClockCounterClockwise, User } from 'phosphor-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, sizes } from '../../theme';
import { IconButton } from '../ui/IconButton';

interface WorkoutHeaderProps {
  title?: string;
  subtitle?: string;
  onPressHistory?: () => void;
  onPressProfile?: () => void;
}

export function WorkoutHeader({
  title = 'Antrenman',
  subtitle = 'Haftalık antrenman programın',
  onPressHistory,
  onPressProfile,
}: WorkoutHeaderProps) {
  const insets = useSafeAreaInsets();
  const topOffset = Math.max(insets.top + 8, sizes.statusBar);

  return (
    <View style={[styles.container, { paddingTop: topOffset }]}>
      {/* Sol Hissə: Başlıq və Alt Yazı */}
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.subtitleText}>{subtitle}</Text>
      </View>

      {/* Sağ Hissə: İkon Düymələr (Keçmiş və Profil) */}
      <View style={styles.actionsRow}>
        <IconButton
          onPress={onPressHistory}
          accessibilityLabel="Geçmiş Antrenmanlar"
        >
          <ClockCounterClockwise
            size={sizes.iconSm}
            color={colors.textPrimary}
            weight="regular"
          />
        </IconButton>

        <IconButton
          onPress={onPressProfile}
          accessibilityLabel="Profil"
        >
          <User
            size={sizes.iconSm}
            color={colors.textPrimary}
            weight="regular"
          />
        </IconButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenX,
    paddingBottom: 16,
    backgroundColor: colors.bg,
  },
  titleContainer: {
    flex: 1,
    gap: 4,
  },
  titleText: {
    ...typography.hero,
    fontSize: 32,
    color: colors.textPrimary,
    lineHeight: 38,
  },
  subtitleText: {
    ...typography.caption,
    fontSize: 13.5,
    color: colors.textSecondary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});