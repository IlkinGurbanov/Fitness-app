import React, { useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  Platform,
  FlatList,
  LayoutChangeEvent,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import type { ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { Play, X, Check, CaretRight } from "phosphor-react-native";

import { colors, alpha, typography, radii } from "../theme";

import type { ActiveExerciseItem, ExerciseSet } from "../types/activeWorkout";
import { MOCK_ACTIVE_EXERCISES } from "../mock/activeWorkoutMock";
import { getExerciseDetail } from "../mock/ExerciseDetailMock";
import { ExerciseDetailScreen } from "./ExerciseDetailScreen";
import { WorkoutSummaryScreen } from "./WorkoutSummaryScreen";
import { MOCK_WORKOUT_SUMMARY } from "../mock/WorkoutSummaryMock";

interface ActiveWorkoutScreenProps {
  onClose: () => void;
  /** Summary-də "Kaydet ve bitir" basılanda çağırılır (To Do ekranına keçid) */
  onFinish?: () => void;
  exercises?: ActiveExerciseItem[];
  initialIndex?: number;
}

export function ActiveWorkoutScreen({
  onClose,
  onFinish,
  exercises = MOCK_ACTIVE_EXERCISES,
  initialIndex = 0,
}: ActiveWorkoutScreenProps) {
  const insets = useSafeAreaInsets();

  // FlatList-in real eni (SCREEN_WIDTH yox!) – səhifələmə offset-i buna görə pozulurdu
  const [pageWidth, setPageWidth] = useState<number>(Dimensions.get("window").width);
  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const [detailExerciseId, setDetailExerciseId] = useState<string | null>(null);
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);
  const flatListRef = useRef<FlatList<ActiveExerciseItem>>(null);

  const onListLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setPageWidth(w);
  }, []);

  const goTo = (idx: number) => {
    if (idx < 0 || idx >= exercises.length) return;
    setCurrentIndex(idx);
    flatListRef.current?.scrollToIndex({ index: idx, animated: true });
  };

  // Sürüşən zaman indikator canlı yenilənir
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = event.nativeEvent.contentOffset.x;
    const index = Math.round(x / pageWidth);
    if (index !== currentIndex && index >= 0 && index < exercises.length) {
      setCurrentIndex(index);
    }
  };

  return (
    <View style={styles.screenWrapper}>
      {/* 1. HEADER (sabit, slayderin xaricində) */}
      <View style={[styles.headerContainer, { paddingTop: insets.top + 8 }]}>
        <View style={styles.progressBarRow}>
          {exercises.map((_, idx: number) => (
            <View
              key={idx}
              style={[
                styles.progressSegment,
                idx === currentIndex
                  ? styles.progressSegmentActive
                  : idx < currentIndex
                  ? styles.progressSegmentPassed
                  : styles.progressSegmentInactive,
              ]}
            />
          ))}
        </View>

        <View style={styles.topBarRow}>
          <TouchableOpacity onPress={onClose} style={styles.iconButton} activeOpacity={0.8}>
            <X size={20} color={colors.textPrimary} weight="bold" />
          </TouchableOpacity>

          <View style={styles.titleTimeCol}>
            <Text style={styles.topSubtitle}>Push - İtiş</Text>
            <Text style={styles.topTimerText}>14:52</Text>
          </View>

          <TouchableOpacity
            style={[styles.finishButton, styles.pointer]}
            activeOpacity={0.8}
            onPress={() => setIsSummaryOpen(true)}
          >
            <Text style={styles.finishButtonText}>Bitir</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 2. SLAYDER */}
      <FlatList
        ref={flatListRef}
        style={styles.list}
        data={exercises}
        horizontal
        pagingEnabled
        bounces={false}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        onLayout={onListLayout}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        extraData={pageWidth}
        getItemLayout={(_, index) => ({
          length: pageWidth,
          offset: pageWidth * index,
          index,
        })}
        initialScrollIndex={initialIndex}
        keyExtractor={(item: ActiveExerciseItem) => item.id}
        renderItem={({ item, index }: { item: ActiveExerciseItem; index: number }) => {
          // Aktiv set = ilk tamamlanmamış set
          const activeSetIdx = item.sets.findIndex((s: ExerciseSet) => !s.completed);
          const next = exercises[index + 1];

          return (
            <ScrollView
              style={{ width: pageWidth }}
              contentContainerStyle={styles.pageScrollContent}
              showsVerticalScrollIndicator={false}
              bounces={false}
              nestedScrollEnabled
            >
              {/* HERO */}
              <View style={styles.workoutCardWrapper}>
                <ImageBackground
                  source={item.image}
                  style={styles.heroImageBg}
                  imageStyle={styles.heroImageStyle}
                  resizeMode="cover"
                >
                  <LinearGradient
                    colors={[alpha(colors.bg, 0.3), "transparent", alpha(colors.bg, 0.92)]}
                    locations={[0, 0.4, 1]}
                    style={StyleSheet.absoluteFill}
                    pointerEvents="none"
                  />

                  <View style={styles.badgeRow}>
                    <Text style={styles.badgeText}>
                      {index + 1} / {exercises.length}
                    </Text>
                  </View>

                  <View style={styles.playCenterOverlay} pointerEvents="box-none">
                    <TouchableOpacity
                      activeOpacity={0.85}
                      onPress={() => setDetailExerciseId(item.id)}
                      style={[styles.playCircle, styles.pointer]}
                    >
                      <Play size={22} color={colors.bg} weight="fill" style={{ marginLeft: 2 }} />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.durationBadge}>
                    <Text style={styles.durationText}>{item.duration}</Text>
                  </View>
                </ImageBackground>
              </View>

              {/* BAŞLIQ */}
              <View style={styles.exerciseHeaderInfo}>
                <Text style={styles.exerciseMainTitle}>{item.title}</Text>
                <Text style={styles.exerciseSubDetails}>{item.subtitle}</Text>
              </View>

              {/* SETLƏR */}
              <View style={styles.setsTableCard}>
                <View style={styles.tableHeaderRow}>
                  <Text style={[styles.tableHeadText, { width: 40 }]}>SET</Text>
                  <Text style={[styles.tableHeadText, { flex: 1, textAlign: "center" }]}>ÖNCƏKİ</Text>
                  <Text style={[styles.tableHeadText, { width: 64, textAlign: "center" }]}>KG</Text>
                  <Text style={[styles.tableHeadText, { width: 64, textAlign: "center" }]}>TEKRAR</Text>
                  <View style={{ width: 36 }} />
                </View>

                {item.sets.map((set: ExerciseSet, sIdx: number) => {
                  const isActive = sIdx === activeSetIdx;
                  return (
                    <View
                      key={set.id}
                      style={[styles.setRow, isActive && styles.activeSetRow]}
                    >
                      <Text style={[styles.setText, { width: 40 }]}>{sIdx + 1}</Text>
                      <Text style={[styles.setPrevText, { flex: 1, textAlign: "center" }]}>
                        {set.previous}
                      </Text>

                      <View style={[styles.setValBox, isActive && styles.setValBoxActive]}>
                        <Text style={styles.setValText}>{set.weight}</Text>
                      </View>

                      <View style={[styles.setValBox, isActive && styles.setValBoxActive]}>
                        <Text style={styles.setValText}>{set.reps}</Text>
                      </View>

                      <TouchableOpacity
                        activeOpacity={0.8}
                        style={[styles.checkButton, set.completed && styles.checkButtonCompleted]}
                      >
                        {set.completed && <Check size={16} color={colors.bg} weight="bold" />}
                      </TouchableOpacity>
                    </View>
                  );
                })}

                <TouchableOpacity style={styles.addSetButton} activeOpacity={0.8}>
                  <Text style={styles.addSetText}>+ Set əlavə et</Text>
                </TouchableOpacity>
              </View>

              {/* KOÇUN NOTU */}
              <View style={styles.coachNoteCard}>
                <View style={styles.coachNoteHeader}>
                  <Text style={styles.coachNoteTitle}>Koçun notu</Text>
                </View>
                <Text style={styles.coachNoteDesc}>{item.coachNote}</Text>
              </View>

              {/* SIRADAKI */}
              {next && (
                <TouchableOpacity
                  style={styles.nextExerciseCard}
                  activeOpacity={0.85}
                  onPress={() => goTo(index + 1)}
                >
                  <View style={styles.nextThumbPlaceholder}>
                    <Image source={next.image} style={styles.nextThumbImg} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.nextLabel}>SIRADAKI</Text>
                    <Text style={styles.nextTitle} numberOfLines={1}>
                      {next.title}
                    </Text>
                  </View>
                  <Text style={styles.nextCountStr}>
                    {next.sets.length} × {next.sets[0]?.reps ?? "-"}
                  </Text>
                  <CaretRight size={16} color={colors.textSecondary} />
                </TouchableOpacity>
              )}

              <Text style={styles.swipeHintText}>
                Hərəkətlər arasında kaydıraraq da keçəbilirsin
              </Text>

              {/* sticky timer üçün boşluq */}
              <View style={{ height: 110 }} />
            </ScrollView>
          );
        }}
      />

      {/* 3. STICKY REST TIMER */}
      <View style={[styles.stickyTimerContainer, { bottom: Math.max(insets.bottom, 12) + 8 }]}>
        <View style={styles.timerContentRow}>
          <View style={styles.timerCircleBox}>
            <View style={styles.timerRedArc} />
          </View>

          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.timerLabel}>DİNLƏNMƏ</Text>
            <Text style={styles.timerValue}>01:12</Text>
          </View>

          <TouchableOpacity style={styles.timerActionSubBtn} activeOpacity={0.7}>
            <Text style={styles.timerActionSubText}>-15</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.timerActionSubBtn, { marginHorizontal: 6 }]}
            activeOpacity={0.7}
          >
            <Text style={styles.timerActionSubText}>+15</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.timerSkipBtn} activeOpacity={0.8}>
            <Text style={styles.timerSkipText}>Atla</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 5. ANTRENMAN XÜLASƏSİ (Bitir basanda) */}
      <Modal
        visible={isSummaryOpen}
        animationType="slide"
        presentationStyle="fullScreen"
        statusBarTranslucent
        onRequestClose={() => setIsSummaryOpen(false)}
      >
        <WorkoutSummaryScreen
          summary={MOCK_WORKOUT_SUMMARY}
          onClose={() => setIsSummaryOpen(false)}
          onSave={() => {
            setIsSummaryOpen(false);
            // iOS-da iç-içə modalların eyni anda bağlanması problem yaradır – qısa gecikmə
            setTimeout(() => (onFinish ?? onClose)(), 350);
          }}
        />
      </Modal>

      {/* 4. HƏRƏKƏT DETALI (play-a klikləyəndə) */}
      <Modal
        visible={detailExerciseId !== null}
        animationType="slide"
        presentationStyle="fullScreen"
        statusBarTranslucent
        onRequestClose={() => setDetailExerciseId(null)}
      >
        {detailExerciseId !== null && (() => {
          const ex = exercises.find((e) => e.id === detailExerciseId);
          const detail = ex
            ? getExerciseDetail(ex.id, { title: ex.title, image: ex.image })
            : null;
          return detail ? (
            <ExerciseDetailScreen detail={detail} onClose={() => setDetailExerciseId(null)} />
          ) : null;
        })()}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screenWrapper: { flex: 1, backgroundColor: colors.bg },
  list: { flex: 1 },

  headerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: colors.bg,
    zIndex: 10,
  },
  progressBarRow: { flexDirection: "row", gap: 4, marginBottom: 12 },
  progressSegment: { flex: 1, height: 3, borderRadius: 1.5 },
  // Aktiv: qırmızı, keçilmiş: ağ, qalanlar: tutqun
  progressSegmentActive: { backgroundColor: colors.brand },
  progressSegmentPassed: { backgroundColor: colors.textPrimary },
  progressSegmentInactive: { backgroundColor: alpha(colors.textPrimary, 0.18) },

  topBarRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface1,
    alignItems: "center",
    justifyContent: "center",
  },
  titleTimeCol: { alignItems: "center" },
  topSubtitle: { ...typography.caption, fontSize: 12, color: colors.textSecondary },
  topTimerText: { ...typography.cardTitle, fontSize: 16, color: colors.textPrimary },
  finishButton: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: colors.surface1,
    borderRadius: 16,
  },
  finishButtonText: { ...typography.cardTitle, fontSize: 13, color: colors.textPrimary },

  pageScrollContent: { paddingHorizontal: 16, paddingTop: 8 },

  workoutCardWrapper: {
    width: "100%",
    height: 260,
    borderRadius: radii.cardLg,
    overflow: "hidden",
    backgroundColor: colors.surface2,
    marginBottom: 16,
  },
  heroImageBg: { flex: 1, justifyContent: "space-between", padding: 12 },
  heroImageStyle: { borderRadius: radii.cardLg },
  badgeRow: {
    alignSelf: "flex-start",
    backgroundColor: alpha(colors.bg, 0.6),
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: { ...typography.caption, fontSize: 11, color: colors.textPrimary },
  playCenterOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  pointer: (Platform.OS === "web" ? { cursor: "pointer" } : {}) as ViewStyle,
  playCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.textPrimary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
  },
  durationBadge: {
    alignSelf: "flex-end",
    backgroundColor: alpha(colors.bg, 0.6),
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  durationText: { ...typography.caption, fontSize: 11, color: colors.textPrimary },

  exerciseHeaderInfo: { marginBottom: 16 },
  exerciseMainTitle: {
    ...typography.hero,
    fontSize: 22,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  exerciseSubDetails: { ...typography.caption, fontSize: 12.5, color: colors.textSecondary },

  setsTableCard: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 14,
    marginBottom: 16,
  },
  tableHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  tableHeadText: { ...typography.caption, fontSize: 11, color: colors.textSecondary },
  setRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  activeSetRow: { backgroundColor: alpha(colors.brand, 0.1) },
  setText: { ...typography.cardTitle, fontSize: 14, color: colors.textPrimary },
  setPrevText: { ...typography.caption, fontSize: 13, color: colors.textSecondary },
  setValBox: {
    width: 60,
    height: 36,
    backgroundColor: colors.surface2,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 2,
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  setValBoxActive: { borderColor: colors.brand },
  setValText: { ...typography.cardTitle, fontSize: 14, color: colors.textPrimary },
  // Tik: ağ fon, tünd ikon, yuvarlaq-kvadrat forma
  checkButton: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: colors.surface2,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
  },
  checkButtonCompleted: { backgroundColor: colors.textPrimary },
  addSetButton: { alignItems: "center", paddingVertical: 12, marginTop: 4 },
  addSetText: { ...typography.cardTitle, fontSize: 13.5, color: colors.textSecondary },

  coachNoteCard: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 16,
    marginBottom: 16,
  },
  coachNoteHeader: { marginBottom: 6 },
  coachNoteTitle: { ...typography.cardTitle, fontSize: 13.5, color: colors.textPrimary },
  coachNoteDesc: {
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  nextExerciseCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 12,
    gap: 12,
    marginBottom: 16,
  },
  nextThumbPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.surface2,
    overflow: "hidden",
  },
  nextThumbImg: { width: "100%", height: "100%" },
  nextLabel: { ...typography.caption, fontSize: 10, color: colors.textSecondary },
  nextTitle: { ...typography.cardTitle, fontSize: 13.5, color: colors.textPrimary },
  nextCountStr: { ...typography.caption, fontSize: 12, color: colors.textSecondary },
  swipeHintText: {
    textAlign: "center",
    ...typography.caption,
    fontSize: 11.5,
    color: colors.textSecondary,
    marginBottom: 10,
  },

  stickyTimerContainer: {
    position: "absolute",
    left: 16,
    right: 16,
    backgroundColor: colors.surface1,
    borderRadius: 24,
    padding: 12,
    borderWidth: 1,
    borderColor: alpha(colors.textSecondary, 0.15),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  timerContentRow: { flexDirection: "row", alignItems: "center" },
  timerCircleBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  timerRedArc: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.brand,
    borderTopColor: "transparent",
  },
  timerLabel: {
    ...typography.caption,
    fontSize: 10,
    color: colors.textSecondary,
    letterSpacing: 0.5,
  },
  timerValue: { ...typography.cardTitle, fontSize: 18, color: colors.textPrimary },
  timerActionSubBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface2,
    alignItems: "center",
    justifyContent: "center",
  },
  timerActionSubText: { ...typography.cardTitle, fontSize: 12, color: colors.textPrimary },
  timerSkipBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.textPrimary,
    borderRadius: 19,
  },
  timerSkipText: { ...typography.cardTitle, fontSize: 13, color: colors.bg },
});