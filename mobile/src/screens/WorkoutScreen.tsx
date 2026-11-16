
import React from "react";
import { View, StyleSheet } from "react-native";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import { WorkoutHeader } from "../components/workout/WorkoutHeader";
import { WorkoutPlanContent } from "../components/workout/WorkoutPlanContent";
import { colors } from "../theme";

export function WorkoutScreen() {
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <View style={styles.screen}>
      {/* <WorkoutHeader
        onPressHistory={() => {}}
        onPressProfile={() => {}}
      /> */}

      <View style={styles.content}>
        <WorkoutPlanContent
          bottomOffset={tabBarHeight}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
    minHeight: 0,
  },
});
