import React from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock } from 'phosphor-react-native';
import { colors, alpha, typography, spacing, radii } from '../../theme';
import type { WorkoutPreviewData } from '../../types/today';

interface WorkoutPreviewCardProps {
  data: WorkoutPreviewData;
  onPress: () => void;
}

export function WorkoutPreviewCard({
  data,
  onPress,
}: WorkoutPreviewCardProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        style={styles.cardWrapper}
      >
        <ImageBackground
          source={data.coverImage}
          style={styles.imageBg}
          imageStyle={styles.imageStyle}
          resizeMode="cover"
        >
          {/* Qradient qat (mətnlərin oxunması üçün) */}
          <LinearGradient
            colors={[
              alpha(colors.bg, 0.45),
              'transparent',
              alpha(colors.bg, 0.92),
            ]}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />

          {/* Üst Sətr: Gün Etiketi və Müddət */}
          <View style={styles.topRow}>
            <View style={styles.dayBadge}>
              <Text style={styles.dayBadgeText}>{data.dayBadge}</Text>
            </View>

            <View style={styles.durationBadge}>
              <Clock size={14} color={colors.textPrimary} weight="regular" />
              <Text style={styles.durationText}>{data.duration}</Text>
            </View>
          </View>

          {/* Alt Hissə: Məşq Detalları və Düymə */}
          <View style={styles.bottomContent}>
            <View style={styles.infoContainer}>
              <View style={styles.categoryRow}>
                <View style={styles.redDot} />
                <Text style={styles.categoryText}>{data.dayNumberText}</Text>
              </View>

              <Text style={styles.titleText}>{data.title}</Text>

              <Text style={styles.subtitleText} numberOfLines={1}>
                {data.subtitle}
              </Text>
            </View>

            {/* Sağ Aşağı Küncdəki Düymə */}
            <View style={styles.actionButton}>
              <Text style={styles.buttonText}>{data.buttonText}</Text>
            </View>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.screenX,
    marginTop: 16,
  },
  cardWrapper: {
    width: '100%',
    height: 260, // Şəkildəki nisbətə uyğun hündürlük
    borderRadius: radii.cardLg,
    overflow: 'hidden',
    backgroundColor: colors.surface2,
  },
  imageBg: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 16,
  },
  imageStyle: {
    borderRadius: radii.cardLg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayBadge: {
    backgroundColor: alpha(colors.textPrimary, 0.9),
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.button,
  },
  dayBadgeText: {
    ...typography.caption,
    fontSize: 12.5,
    color: colors.bg,
    fontFamily: typography.cardTitle.fontFamily,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: alpha(colors.bg, 0.6),
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.button,
  },
  durationText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textPrimary,
    fontFamily: typography.cardTitle.fontFamily,
  },
  bottomContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flex: 1,
    gap: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  redDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.brand,
  },
  categoryText: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textSecondary,
    letterSpacing: 0.5,
    fontFamily: typography.cardTitle.fontFamily,
  },
  titleText: {
    ...typography.hero,
    fontSize: 36,
    color: colors.textPrimary,
    lineHeight: 40,
  },
  subtitleText: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  actionButton: {
    backgroundColor: alpha(colors.textPrimary, 0.95),
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: radii.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...typography.cardTitle,
    fontSize: 13.5,
    color: colors.bg,
  },
});