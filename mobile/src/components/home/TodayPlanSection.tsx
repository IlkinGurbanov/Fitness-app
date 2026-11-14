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
import { CalendarBlank, BookmarkSimple, Check, ArrowRight } from 'phosphor-react-native';
import { colors, alpha, typography, spacing, radii } from '../../theme';
import type { PlanItem } from '../../types/today';

interface TodayPlanSectionProps {
  plans: PlanItem[];
  completedCount?: number;
  totalCount?: number;
  onPressPlanItem?: (item: PlanItem, index: number) => void;
  onPressWeeklyPlan?: () => void;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = Math.round((SCREEN_WIDTH - 32) * 0.72);

export function TodayPlanSection({
  plans,
  completedCount = 1,
  totalCount = 4,
  onPressPlanItem,
  onPressWeeklyPlan,
}: TodayPlanSectionProps) {
  return (
    <View style={styles.container}>
      <View style={styles.mainCard}>
        {/* Başlıq Sətri */}
        <View style={styles.headerRow}>
          <View style={styles.titleWithIcon}>
            <View style={styles.iconContainer}>
              <CalendarBlank size={18} color={colors.textPrimary} weight="regular" />
            </View>
            <Text style={styles.sectionTitle}>Bugünün planı</Text>
          </View>

          <View style={styles.counterBadge}>
            <Text style={styles.counterText}>
              {completedCount}/{totalCount}
            </Text>
          </View>
        </View>

        {/* Motivasiya Mətni */}
        <Text style={styles.motivationText}>
          Bugün toparlanma günü.{'\n'}Hafif kal, iyi beslen.
        </Text>

        {/* Horizontal Slider */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sliderContent}
          snapToInterval={CARD_WIDTH + 12}
          decelerationRate="fast"
        >
          {plans.map((item, index) => {
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                onPress={() => onPressPlanItem && onPressPlanItem(item, index)}
                style={styles.sliderCardWrapper}
              >
                <ImageBackground
                  source={item.image}
                  style={styles.sliderImageBg}
                  imageStyle={styles.sliderImageStyle}
                  resizeMode="cover"
                >
                  <LinearGradient
                    colors={[
                      alpha(colors.bg, 0.35),
                      'transparent',
                      alpha(colors.bg, 0.9),
                    ]}
                    locations={[0, 0.4, 1]}
                    style={StyleSheet.absoluteFill}
                  />

                  {/* Kartın Üst Hissəsi */}
                  <View style={styles.cardTopRow}>
                    <View style={styles.badgeContainer}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>

                    {item.isCompleted ? (
                      <View style={styles.completedPill}>
                        <Check size={14} color={colors.textPrimary} weight="bold" />
                        <Text style={styles.completedPillText}>Yapıldı</Text>
                      </View>
                    ) : (
                      <View style={styles.actionIconButton}>
                        <BookmarkSimple size={16} color={colors.textPrimary} weight="regular" />
                      </View>
                    )}
                  </View>

                  {/* Kartın Alt Hissəsi (Sol aşağıda alt-alta yazılar) */}
                  <View style={styles.cardBottomContent}>
                    <Text style={styles.categoryText}>{item.categoryText}</Text>
                    <Text style={styles.cardTitleText} numberOfLines={1}>
                      {item.title}
                    </Text>
                    
                    {item.subtitle ? (
                      <Text style={styles.cardSubtitleText} numberOfLines={1}>
                        {item.subtitle}
                      </Text>
                    ) : null}

                    {item.extraSubtitle ? (
                      <Text style={styles.cardSubtitleText} numberOfLines={1}>
                        {item.extraSubtitle}
                      </Text>
                    ) : null}

                    {/* 2-ci kartda (Beslenme) "Yedim" düyməsi görünüşü */}
                    {item.isMeal ? (
                      <View style={styles.mealButton}>
                        <Check size={14} color={colors.bg} weight="bold" />
                        <Text style={styles.mealButtonText}>Yedim</Text>
                      </View>
                    ) : null}
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Haftalık planı gör düyməsi */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onPressWeeklyPlan}
          style={styles.weeklyButton}
        >
          <Text style={styles.weeklyButtonText}>Haftalık planı gör</Text>
          <ArrowRight size={16} color={colors.textPrimary} weight="bold" />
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
  mainCard: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    ...typography.cardTitle,
    fontSize: 16,
    color: colors.textPrimary,
  },
  counterBadge: {
    backgroundColor: colors.surface2,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  counterText: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textPrimary,
    fontFamily: typography.cardTitle.fontFamily,
  },
  motivationText: {
    ...typography.body,
    fontSize: 15.5,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: 16,
    fontWeight:'bold'
  },
  sliderContent: {
    gap: 12,
    paddingRight: 4,
  },
  sliderCardWrapper: {
    width: CARD_WIDTH,
    height: 260, // Alt-alta yazılar sığması üçün hündürlük bir qədər artırıldı
    borderRadius: radii.cardSm,
    overflow: 'hidden',
    backgroundColor: colors.surface2,
  },
  sliderImageBg: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 14,
  },
  sliderImageStyle: {
    borderRadius: radii.cardSm,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgeContainer: {
    backgroundColor: colors.textPrimary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  badgeText: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.bg,
    fontFamily: typography.cardTitle.fontFamily,
  },
  actionIconButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: alpha(colors.bg, 0.75),
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: alpha(colors.bg, 0.65),
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  completedPillText: {
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textPrimary,
    fontFamily: typography.cardTitle.fontFamily,
  },
  cardBottomContent: {
    gap: 3,
  },
  categoryText: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textPrimary,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  cardTitleText: {
    ...typography.cardTitle,
    fontSize: 18,
    color: colors.textPrimary,
  },
  cardSubtitleText: {
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textPrimary,
  },
  mealButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.textPrimary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  mealButtonText: {
    ...typography.cardTitle,
    fontSize: 13,
    color: colors.bg,
  },
  weeklyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.surface2,
    borderRadius: radii.button,
    height: 48,
    marginTop: 16,
  },
  weeklyButtonText: {
    ...typography.cardTitle,
    fontSize: 14.5,
    color: colors.textPrimary,
  },
});