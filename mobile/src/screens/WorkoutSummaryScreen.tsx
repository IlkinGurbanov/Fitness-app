import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  StyleSheet,
  Platform,
} from "react-native";
import type { ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { X, Trophy, Check } from "phosphor-react-native";

import { colors, alpha, typography, radii } from "../theme";
import type {
  EffortRating,
  WorkoutSummary,
  WorkoutSummaryResult,
} from "../types/WorkoutSummary";

interface WorkoutSummaryScreenProps {
  summary: WorkoutSummary;
  /** X düyməsi – antrenman ekranına qayıdır */
  onClose: () => void;
  /** Qırmızı düymə – To Do ekranına qayıdır */
  onSave: (result: WorkoutSummaryResult) => void;
}

export function WorkoutSummaryScreen({ summary, onClose, onSave }: WorkoutSummaryScreenProps) {
  const insets = useSafeAreaInsets();
  const [effort, setEffort] = useState<EffortRating>(summary.defaultEffort);
  const [note, setNote] = useState<string>(summary.initialNote);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Arxa fon şəkli */}
      <ImageBackground
        source={summary.heroImage}
        style={styles.heroBg}
        resizeMode="cover"
        pointerEvents="none"
      >
        <LinearGradient
          colors={[alpha(colors.bg, 0.55), alpha(colors.bg, 0.75), colors.bg]}
          locations={[0, 0.6, 1]}
          style={StyleSheet.absoluteFill}
        />
      </ImageBackground>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        bounces={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 112, paddingBottom: insets.bottom + 100 },
        ]}
      >
        {/* Başlıq */}
        <View style={styles.dayRow}>
          <View style={styles.redDot} />
          <Text style={styles.dayLabel}>{summary.dayLabel}</Text>
        </View>
        <Text style={styles.title}>{summary.title}</Text>
        <Text style={styles.subtitle}>{summary.subtitle}</Text>

        {/* Statistika 2×2 */}
        <View style={styles.statsGrid}>
          {summary.stats.map((s) => (
            <View key={s.id} style={styles.statCard}>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>{s.value}</Text>
                {s.unit ? <Text style={styles.statUnit}>{s.unit}</Text> : null}
              </View>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Yeni rekor */}
        {summary.newRecord && (
          <View style={styles.recordCard}>
            <View style={styles.trophyCircle}>
              <Trophy size={18} color={colors.brand} weight="regular" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.recordTag}>{summary.newRecord.tagLabel}</Text>
              <Text style={styles.recordName}>{summary.newRecord.exerciseName}</Text>
              <Text style={styles.recordDetail}>{summary.newRecord.detail}</Text>
            </View>
          </View>
        )}

        {/* Nasıl geçti */}
        <Text style={styles.sectionLabel}>{summary.effortTitle}</Text>
        <View style={styles.effortRow}>
          {summary.effortOptions.map((opt) => {
            const selected = opt.key === effort;
            return (
              <TouchableOpacity
                key={opt.key}
                activeOpacity={0.85}
                onPress={() => setEffort(opt.key)}
                style={[
                  styles.effortBtn,
                  selected ? styles.effortBtnSelected : styles.effortBtnIdle,
                  pointer,
                ]}
              >
                <Text
                  style={[
                    styles.effortText,
                    selected ? styles.effortTextSelected : styles.effortTextIdle,
                  ]}
                  numberOfLines={1}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Not */}
        <View style={styles.noteBox}>
          <Text style={styles.noteLabel}>{summary.noteLabel}</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder={summary.notePlaceholder}
            placeholderTextColor={alpha(colors.textSecondary, 0.7)}
            multiline
            style={styles.noteInput}
          />
        </View>
      </ScrollView>

      {/* X düyməsi */}
      <TouchableOpacity
        onPress={onClose}
        activeOpacity={0.8}
        style={[styles.closeBtn, { top: insets.top + 12 }, pointer]}
      >
        <X size={18} color={colors.textPrimary} weight="bold" />
      </TouchableOpacity>

      {/* Sabit qırmızı düymə */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 12) + 4 }]}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onSave({ effort, note })}
          style={pointer}
        >
          <LinearGradient
            colors={[alpha(colors.brand, 0.55), colors.brand]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.saveBtn}
          >
            <Check size={16} color={colors.textPrimary} weight="bold" />
            <Text style={styles.saveText}>{summary.saveButtonLabel}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const pointer = (Platform.OS === "web" ? { cursor: "pointer" } : {}) as ViewStyle;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  heroBg: { position: "absolute", top: 0, left: 0, right: 0, height: 380 },

  content: { paddingHorizontal: 16 },

  dayRow: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 8 },
  redDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.brand },
  dayLabel: {
    ...typography.caption,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.textSecondary,
  },
  title: {
    ...typography.hero,
    fontSize: 46,
    lineHeight: 48,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  subtitle: { ...typography.caption, fontSize: 12.5, color: colors.textSecondary, marginBottom: 18 },

  statsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 12 },
  statCard: {
    width: "48.4%",
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  statValueRow: { flexDirection: "row", alignItems: "baseline", gap: 2, marginBottom: 6 },
  statValue: { ...typography.hero, fontSize: 28, color: colors.textPrimary },
  statUnit: { ...typography.caption, fontSize: 13, color: colors.textSecondary },
  statLabel: { ...typography.caption, fontSize: 12, color: colors.textSecondary },

  recordCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 14,
    marginBottom: 22,
  },
  trophyCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.brand,
    alignItems: "center",
    justifyContent: "center",
  },
  recordTag: {
    ...typography.caption,
    fontSize: 10.5,
    letterSpacing: 0.8,
    color: colors.brand,
    marginBottom: 1,
  },
  recordName: { ...typography.cardTitle, fontSize: 14.5, color: colors.textPrimary },
  recordDetail: { ...typography.caption, fontSize: 12, color: colors.textSecondary, marginTop: 1 },

  sectionLabel: {
    ...typography.caption,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  effortRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  effortBtn: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  effortBtnSelected: { backgroundColor: colors.textPrimary },
  effortBtnIdle: { backgroundColor: colors.surface1 },
  effortText: { ...typography.cardTitle, fontSize: 12.5 },
  effortTextSelected: { color: colors.bg },
  effortTextIdle: { color: colors.textPrimary },

  noteBox: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 14,
    minHeight: 96,
  },
  noteLabel: { ...typography.caption, fontSize: 12, color: colors.textSecondary, marginBottom: 6 },
  noteInput: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textPrimary,
    padding: 0,
    minHeight: 48,
    textAlignVertical: "top",
  },

  closeBtn: {
    position: "absolute",
    right: 16,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: alpha(colors.bg, 0.5),
    borderWidth: 1,
    borderColor: alpha(colors.textPrimary, 0.12),
    alignItems: "center",
    justifyContent: "center",
  },

  bottomBar: { position: "absolute", left: 16, right: 16, bottom: 0 },
  saveBtn: {
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveText: { ...typography.cardTitle, fontSize: 15, color: colors.textPrimary },
});