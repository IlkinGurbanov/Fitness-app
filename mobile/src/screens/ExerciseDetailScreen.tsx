import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";
import type { ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CaretLeft,
  ShareNetwork,
  Play,
  Check,
  ChatText,
  Target,
  Heart,
} from "phosphor-react-native";

import { colors, alpha, typography, radii } from "../theme";
import type {
  ExerciseDetail,
  ExerciseDetailTab,
  ExercisePerformanceEntry,
} from "../types/ExerciseDetail";

interface ExerciseDetailScreenProps {
  detail: ExerciseDetail;
  onClose: () => void;
}

const HERO_HEIGHT = 300;

const formatKg = (n: number): string => String(n).replace(".", ",");
const formatEntry = (e: ExercisePerformanceEntry): string =>
  `${formatKg(e.weight)} × ${e.reps}`;

export function ExerciseDetailScreen({ detail, onClose }: ExerciseDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<ExerciseDetailTab>("howTo");
  const [activeTag, setActiveTag] = useState<number>(0);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (id: string) =>
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));

  const maxVolume = Math.max(
    ...detail.recentPerformance.map((p) => p.weight * p.reps),
    1
  );

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
        {/* HERO */}
        <View style={[styles.hero, { height: HERO_HEIGHT + insets.top }]}>
          <ImageBackground source={detail.image} style={styles.heroBg} resizeMode="cover">
            <LinearGradient
              colors={[alpha(colors.bg, 0.45), "transparent", alpha(colors.bg, 0.95)]}
              locations={[0, 0.45, 1]}
              style={StyleSheet.absoluteFill}
              pointerEvents="none"
            />

            <View style={styles.playOverlay} pointerEvents="box-none">
              <TouchableOpacity activeOpacity={0.85} style={[styles.playCircle, pointer]}>
                <Play size={26} color={colors.bg} weight="fill" style={{ marginLeft: 3 }} />
              </TouchableOpacity>
            </View>

            <Text style={styles.heroCaption}>{detail.videoCaption}</Text>
          </ImageBackground>
        </View>

        {/* Üst düymələr */}
        {/* (ScrollView xaricində, aşağıda absolute) */}

        {/* BODY */}
        <View style={styles.body}>
          <Text style={styles.categoryLabel}>{detail.categoryLabel}</Text>
          <Text style={styles.title}>{detail.title}</Text>

          {/* Chips */}
          <View style={styles.chipsRow}>
            {detail.muscleTags.map((tag, i) => {
              const selected = i === activeTag;
              return (
                <TouchableOpacity
                  key={tag}
                  activeOpacity={0.8}
                  onPress={() => setActiveTag(i)}
                  style={[styles.chip, selected ? styles.chipSelected : styles.chipIdle, pointer]}
                >
                  <Text
                    style={[styles.chipText, selected ? styles.chipTextSelected : styles.chipTextIdle]}
                  >
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Tabs */}
          <View style={styles.tabsRow}>
            {(
              [
                { key: "howTo", label: "Nasıl yapılır" },
                { key: "history", label: "Geçmiş" },
              ] as { key: ExerciseDetailTab; label: string }[]
            ).map((t) => {
              const active = activeTab === t.key;
              return (
                <TouchableOpacity
                  key={t.key}
                  activeOpacity={0.8}
                  onPress={() => setActiveTab(t.key)}
                  style={[styles.tabItem, active && styles.tabItemActive, pointer]}
                >
                  <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {activeTab === "howTo" ? (
            <>
              {/* Steps */}
              <View style={styles.stepsList}>
                {detail.steps.map((step) => {
                  const checked = !!checkedSteps[step.id];
                  return (
                    <TouchableOpacity
                      key={step.id}
                      activeOpacity={0.8}
                      onPress={() => toggleStep(step.id)}
                      style={[styles.stepRow, pointer]}
                    >
                      <View style={[styles.stepCheck, checked && styles.stepCheckChecked]}>
                        {checked && <Check size={13} color={colors.bg} weight="bold" />}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.stepTitle}>{step.title}</Text>
                        <Text style={styles.stepDesc}>{step.description}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Coach note */}
              <View style={styles.noteCard}>
                <ChatText size={18} color={colors.brand} weight="regular" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.noteTitle}>Koçun notu</Text>
                  <Text style={styles.noteText}>{detail.coachNote.text}</Text>
                </View>
              </View>

              {/* Target */}
              <View style={styles.targetCard}>
                <View style={styles.targetIcon}>
                  <Target size={18} color={colors.textSecondary} weight="regular" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.targetTitle}>{detail.target.title}</Text>
                  <Text style={styles.targetSummary}>{detail.target.summary}</Text>
                </View>
                <View style={styles.deltaPill}>
                  <Text style={styles.deltaText}>{detail.target.delta}</Text>
                </View>
              </View>

              {/* Recent performance */}
              <Text style={styles.sectionLabel}>SON PERFORMANS</Text>
              <View style={styles.perfList}>
                {detail.recentPerformance.map((p) => {
                  const ratio = (p.weight * p.reps) / maxVolume;
                  return (
                    <View key={p.id}>
                      <View style={styles.perfRow}>
                        <Text style={styles.perfDate}>{p.dateLabel}</Text>
                        <View style={styles.perfTrack}>
                          <View
                            style={[
                              styles.perfFill,
                              {
                                width: `${Math.round(ratio * 100)}%`,
                                backgroundColor: p.isRecord ? colors.brand : colors.textPrimary,
                              },
                            ]}
                          />
                        </View>
                        <Text style={styles.perfValue}>{formatEntry(p)}</Text>
                      </View>
                      {p.isRecord && (
                        <View style={styles.recordPill}>
                          <Heart size={10} color={colors.brand} weight="fill" />
                          <Text style={styles.recordText}>Rekor</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            </>
          ) : (
            <View style={styles.historyList}>
              {detail.history.map((h) => (
                <View key={h.id} style={styles.historyRow}>
                  <Text style={styles.historyDate}>{h.dateLabel}</Text>
                  {h.isRecord && (
                    <View style={styles.recordPillInline}>
                      <Heart size={10} color={colors.brand} weight="fill" />
                      <Text style={styles.recordText}>Rekor</Text>
                    </View>
                  )}
                  <View style={{ flex: 1 }} />
                  <Text style={styles.historyValue}>{formatEntry(h)}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sabit üst düymələr */}
      <View style={[styles.topButtons, { top: insets.top + 8 }]} pointerEvents="box-none">
        <TouchableOpacity onPress={onClose} activeOpacity={0.8} style={[styles.roundBtn, pointer]}>
          <CaretLeft size={18} color={colors.textPrimary} weight="bold" />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.8} style={[styles.roundBtn, pointer]}>
          <ShareNetwork size={17} color={colors.textPrimary} weight="regular" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const pointer = (Platform.OS === "web" ? { cursor: "pointer" } : {}) as ViewStyle;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  hero: { width: "100%", backgroundColor: colors.surface2 },
  heroBg: { flex: 1, justifyContent: "flex-end", padding: 16 },
  playOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  playCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.textPrimary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  heroCaption: { ...typography.caption, fontSize: 12, color: colors.textPrimary },

  topButtons: {
    position: "absolute",
    left: 16,
    right: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  roundBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: alpha(colors.bg, 0.55),
    alignItems: "center",
    justifyContent: "center",
  },

  body: { paddingHorizontal: 16, paddingTop: 14 },
  categoryLabel: {
    ...typography.caption,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  title: { ...typography.hero, fontSize: 28, color: colors.textPrimary, marginBottom: 14 },

  chipsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 18 },
  chip: { paddingHorizontal: 13, paddingVertical: 6, borderRadius: 16, borderWidth: 1 },
  chipSelected: { backgroundColor: colors.textPrimary, borderColor: colors.textPrimary },
  chipIdle: {
    backgroundColor: "transparent",
    borderColor: alpha(colors.textSecondary, 0.3),
  },
  chipText: { ...typography.cardTitle, fontSize: 12.5 },
  chipTextSelected: { color: colors.bg },
  chipTextIdle: { color: colors.textPrimary },

  tabsRow: {
    flexDirection: "row",
    gap: 22,
    borderBottomWidth: 1,
    borderBottomColor: alpha(colors.textSecondary, 0.15),
    marginBottom: 16,
  },
  tabItem: { paddingBottom: 10, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabItemActive: { borderBottomColor: colors.brand },
  tabText: { ...typography.cardTitle, fontSize: 14, color: colors.textSecondary },
  tabTextActive: { color: colors.textPrimary },

  stepsList: { gap: 16, marginBottom: 18 },
  stepRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  stepCheck: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: alpha(colors.textSecondary, 0.25),
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  stepCheckChecked: { backgroundColor: colors.textPrimary, borderColor: colors.textPrimary },
  stepTitle: { ...typography.cardTitle, fontSize: 15, color: colors.textPrimary, marginBottom: 2 },
  stepDesc: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  noteCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 14,
    marginBottom: 12,
  },
  noteTitle: { ...typography.cardTitle, fontSize: 13.5, color: colors.textPrimary, marginBottom: 2 },
  noteText: { ...typography.caption, fontSize: 12.5, color: colors.textSecondary, lineHeight: 18 },

  targetCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 14,
    marginBottom: 22,
  },
  targetIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  targetTitle: { ...typography.cardTitle, fontSize: 14.5, color: colors.textPrimary },
  targetSummary: { ...typography.caption, fontSize: 12, color: colors.textSecondary, marginTop: 1 },
  deltaPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: alpha(colors.brand, 0.18),
  },
  deltaText: { ...typography.cardTitle, fontSize: 12, color: colors.brand },

  sectionLabel: {
    ...typography.caption,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  perfList: { gap: 12 },
  perfRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  perfDate: { ...typography.caption, fontSize: 12, color: colors.textSecondary, width: 44 },
  perfTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface2,
    overflow: "hidden",
  },
  perfFill: { height: "100%", borderRadius: 4 },
  perfValue: {
    ...typography.cardTitle,
    fontSize: 13.5,
    color: colors.textPrimary,
    width: 66,
    textAlign: "right",
  },
  recordPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    marginLeft: 56,
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: alpha(colors.brand, 0.18),
  },
  recordPillInline: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: alpha(colors.brand, 0.18),
  },
  recordText: { ...typography.cardTitle, fontSize: 10.5, color: colors.brand },

  historyList: { gap: 4 },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface1,
    borderRadius: radii.cardSm,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  historyDate: { ...typography.caption, fontSize: 13, color: colors.textSecondary },
  historyValue: { ...typography.cardTitle, fontSize: 14, color: colors.textPrimary },
});