import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Play } from 'phosphor-react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, alpha, typography, spacing, radii } from '../../theme';
import type { CoachMessageData } from '../../types/today';

interface CoachMessageCardProps {
  data: CoachMessageData;
  onPressWhatsApp?: () => void;
  onPressReply?: () => void;
  onPressPlayer?: () => void;
}

export function CoachMessageCard({
  data,
  onPressWhatsApp,
  onPressReply,
  onPressPlayer,
}: CoachMessageCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Üst Sətr: Profil, Ad və WhatsApp İkonu */}
        <View style={styles.headerRow}>
          <View style={styles.profileContainer}>
            <View style={styles.avatarWrapper}>
              <Image source={data.profileImage} style={styles.avatar} />
              <View style={styles.onlineDot} />
            </View>
            <View>
              <Text style={styles.coachName}>{data.coachName}</Text>
              <Text style={styles.roleAndTime}>{data.roleAndTime}</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onPressWhatsApp}
            style={styles.whatsappButton}
          >
            <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
          </TouchableOpacity>
        </View>

        {/* Mətn Qutusu (4 sətir üçün optimallaşdırılmış) */}
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>{data.messageText}</Text>
        </View>

        {/* Səsli Mesaj Pleyeri (Play düyməsi, Səs şəkli və Müddət) */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onPressPlayer}
          style={styles.playerRow}
        >
          <View style={styles.playButton}>
            <Play size={18} color={colors.bg} weight="fill" />
          </View>

          {/* Çubuqlar əvəzinə mock-dan gələn səs şəkli */}
          <View style={styles.waveformWrapper}>
            <Image
              source={data.waveformImage}
              style={styles.waveformImage}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.durationText}>{data.duration}</Text>
        </TouchableOpacity>

        {/* Alt Hissə: Yanıtla */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onPressReply}
          style={styles.replyButton}
        >
          <Text style={styles.replyText}>Yanıtla</Text>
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
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface2,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: colors.surface1,
  },
  coachName: {
    ...typography.cardTitle,
    fontSize: 16,
    color: colors.textPrimary,
  },
  roleAndTime: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 1,
  },
  whatsappButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: alpha('#25D366', 0.15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBox: {
    backgroundColor: colors.surface2,
    borderRadius: radii.cardSm,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 12,
  },
  messageText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20.5,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface2,
    borderRadius: radii.cardSm,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12,
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  waveformWrapper: {
    flex: 1,
    height: 38,
    justifyContent: 'center',
  },
  waveformImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  durationText: {
    ...typography.caption,
    fontSize: 12.5,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
  },
  replyButton: {
    marginTop: 14,
    alignSelf: 'flex-start',
  },
  replyText: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
  },
});