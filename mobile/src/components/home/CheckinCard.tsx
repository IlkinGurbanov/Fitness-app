import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ClipboardText } from 'phosphor-react-native';
import { colors, alpha, typography, spacing, radii } from '../../theme';

interface CheckinCardProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onPress?: () => void;
}

export function CheckinCard({
  title = 'Bugün check-in günü',
  subtitle = '3 dakika · kilo, ölçü, 3 fotoğraf',
  buttonText = 'Başla',
  onPress,
}: CheckinCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Sol İkon Bloku */}
        <View style={styles.iconBox}>
          <ClipboardText size={24} color={colors.brand} weight="fill" />
        </View>

        {/* Mətnlər Bloku */}
        <View style={styles.textContainer}>
          <Text style={styles.titleText}>{title}</Text>
          <Text style={styles.subtitleText}>{subtitle}</Text>
        </View>

        {/* Başla Düyməsi */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPress}
          style={styles.actionButton}
        >
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.screenX,
    marginTop: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 14,
    borderWidth: 1,
    borderColor: alpha(colors.brand, 0.35), // Şəkildəki incə qırmızı/tünd çərçivə
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radii.cardSm,
    backgroundColor: alpha(colors.brand, 0.15),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 2,
  },
  titleText: {
    ...typography.cardTitle,
    fontSize: 16,
    color: colors.textPrimary,
  },
  subtitleText: {
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textSecondary,
  },
  actionButton: {
    backgroundColor: colors.brand,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: radii.button,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  buttonText: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.textPrimary,
  },
});