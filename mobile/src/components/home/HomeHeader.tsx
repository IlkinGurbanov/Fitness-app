import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell, User } from 'phosphor-react-native';
import { colors, alpha, typography, spacing, sizes } from '../../theme';
import { IconButton } from '../ui/IconButton';
import type { DayInfo } from '../../types/today';

interface HomeHeaderProps {
  userName: string;
  day: DayInfo;
  onPressNotifications?: () => void;
  onPressProfile?: () => void;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
// Dizaynda (393x852) hero sahəsi təxminən ekranın 56%-ni tutur (~480pt)
const HEADER_HEIGHT = Math.round(SCREEN_HEIGHT * 0.70);

export function HomeHeader({
  userName,
  day,
  onPressNotifications,
  onPressProfile,
}: HomeHeaderProps) {
  const insets = useSafeAreaInsets();
  const topOffset = Math.max(insets.top + 8, sizes.statusBar);

  const heroTitle =
    day.type === 'dinlenme' ? 'Dinlenme günü' : 'Antrenman günü';

  return (
    <View style={styles.wrapper}>
      <ImageBackground
        source={day.coverImage}
        style={styles.imageBg}
        resizeMode="cover"
      >
        {/* Yuxarı və aşağı keçid gradienti */}
        <LinearGradient
          colors={[
            alpha(colors.bg, 0.35),
            alpha(colors.bg, 0.05),
            alpha(colors.bg, 0.72),
            colors.bg,
          ]}
          locations={[0, 0.35, 0.78, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Üst Status Sətri: Tarix və İkon Düymələr */}
        <View style={[styles.topBar, { paddingTop: topOffset }]}>
          <Text style={styles.dateText}>{day.dateLabel}</Text>

          <View style={styles.actionsRow}>
            <IconButton
              onPress={onPressNotifications}
              accessibilityLabel="Bildirimler"
            >
              <Bell size={sizes.iconSm} color={colors.textPrimary} weight="regular" />
            </IconButton>

            <IconButton
              onPress={onPressProfile}
              accessibilityLabel="Profil"
            >
              <User size={sizes.iconSm} color={colors.textPrimary} weight="regular" />
            </IconButton>
          </View>
        </View>

        {/* Alt Hero Mətn Bloku */}
        <View style={styles.bottomContent}>
          <View style={styles.greetingRow}>
            <View style={styles.redDot} />
            <Text style={styles.greetingText}>
              İyi akşamlar, {userName}
            </Text>
          </View>

          <Text style={styles.heroTitle}>{heroTitle}</Text>

          <Text style={styles.subtitleText}>
            {day.subtitle}{' '}
            <Text style={styles.highlightText}>{day.tomorrowHighlight}</Text>
          </Text>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: HEADER_HEIGHT,
    backgroundColor: colors.bg,
  },
  imageBg: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenX,
  },
  dateText: {
    ...typography.caption,
    fontSize: 14,
    color: colors.textPrimary,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bottomContent: {
    paddingHorizontal: spacing.screenX,
    paddingBottom: 20,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  redDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.brand,
  },
  greetingText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  heroTitle: {
    ...typography.hero,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitleText: {
    ...typography.caption,
    fontSize: 13.5,
    color: colors.textSecondary,
  },
  highlightText: {
    fontFamily: typography.cardTitle.fontFamily,
    color: colors.brand,
  },
});