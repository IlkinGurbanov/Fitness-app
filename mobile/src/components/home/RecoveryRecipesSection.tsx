import React from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, alpha, typography, spacing, radii } from '../../theme';
import type { RecoveryRecipesData, RecipeItem } from '../../types/today';

interface RecoveryRecipesSectionProps {
  data: RecoveryRecipesData;
  onPressSeeAll?: () => void;
  onPressRecipe?: (item: RecipeItem) => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
// Şəkildəki kart eni proporsiyasına uyğun olaraq (ekranda təxminən 70% genişlik)
const CARD_WIDTH = Math.round((SCREEN_WIDTH - 32) * 0.38);

export function RecoveryRecipesSection({
  data,
  onPressSeeAll,
  onPressRecipe,
}: RecoveryRecipesSectionProps) {
  return (
    <View style={styles.container}>
      {/* Üst Başlıq Sətri */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>{data.sectionTitle}</Text>
        <TouchableOpacity activeOpacity={0.7} onPress={onPressSeeAll}>
          <Text style={styles.seeAllText}>{data.seeAllText}</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Slider */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sliderContent}
        snapToInterval={CARD_WIDTH + 12}
        decelerationRate="fast"
      >
        {data.recipes.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.88}
            onPress={() => onPressRecipe && onPressRecipe(item)}
            style={styles.cardWrapper}
          >
            <ImageBackground
              source={item.image}
              style={styles.imageBg}
              imageStyle={styles.imageStyle}
              resizeMode="cover"
            >
              {/* Şəkil üzərində oxunmanı təmin edən qradient qat */}
              <LinearGradient
                colors={[
                  alpha(colors.bg, 0.4),
                  'transparent',
                  alpha(colors.bg, 0.92),
                ]}
                locations={[0, 0.45, 1]}
                style={StyleSheet.absoluteFill}
              />

              {/* Üst Kateqoriya Badge */}
              <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>

              {/* Alt Hissə: Resept Başlığı */}
              <View style={styles.cardBottom}>
                <Text style={styles.recipeTitle} numberOfLines={2}>
                  {item.title}
                </Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenX,
    marginBottom: 12,
  },
  sectionTitle: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
    letterSpacing: 1,
  },
  seeAllText: {
    ...typography.caption,
    fontSize: 13.5,
    color: colors.textPrimary,
    fontFamily: typography.cardTitle.fontFamily,
  },
  sliderContent: {
    paddingHorizontal: spacing.screenX,
    gap: 12,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    height: 210, // Şəkildəki uzunsov kart nisbəti
    borderRadius: radii.cardLg,
    overflow: 'hidden',
    backgroundColor: colors.surface2,
  },
  imageBg: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 14,
  },
  imageStyle: {
    borderRadius: radii.cardLg,
  },
  badgeContainer: {
    backgroundColor: alpha(colors.bg, 0.82),
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radii.button,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: alpha(colors.textSecondary, 0.2),
  },
  badgeText: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textPrimary,
    fontFamily: typography.cardTitle.fontFamily,
    letterSpacing: 0.5,
  },
  cardBottom: {
    justifyContent: 'flex-end',
  },
  recipeTitle: {
    ...typography.cardTitle,
    fontSize: 22,
    color: colors.textPrimary,
    lineHeight: 26,
  },
});