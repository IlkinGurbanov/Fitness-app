import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors, alpha, typography, spacing, radii } from '../theme';
import { loginUser } from '../api/authService';

export default function LoginScreen({ onLoginSuccess }: { onLoginSuccess: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMessage('Lütfen tüm alanları doldurun.');
      return;
    }

    try {
      setLoading(true);
      setErrorMessage('');
      
      // Backend'e giriş isteği atıyoruz (token otomatik olarak AsyncStorage'e kaydedilir)
      await loginUser(email.trim(), password);

      // Başarılı girişten sonra ana ekranı açmak için fonksiyonu çağırıyoruz
      onLoginSuccess();
    } catch (error: any) {
      setErrorMessage(error.message || 'Giriş yapılırken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.formContainer}>
        <View style={styles.headerGroup}>
          <Text style={styles.title}>Hoş Geldiniz</Text>
          <Text style={styles.subtitle}>Hesabınıza giriş yaparak devam edin</Text>
        </View>

        {errorMessage ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>E-posta Adresi</Text>
          <TextInput
            style={styles.input}
            placeholder="ornek@mail.com"
            placeholderTextColor={colors.textSecondary}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Şifre</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor={colors.textSecondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color={colors.bg} />
          ) : (
            <Text style={styles.buttonText}>Giriş Yap</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    paddingHorizontal: spacing.screenX,
  },
  formContainer: {
    backgroundColor: colors.surface1,
    borderRadius: radii.cardLg,
    padding: 24,
    gap: 16,
  },
  headerGroup: {
    gap: 4,
    marginBottom: 8,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 24,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textSecondary,
  },
  errorBox: {
    backgroundColor: alpha('#FF4D4D', 0.15),
    padding: 10,
    borderRadius: radii.cardSm,
    borderWidth: 1,
    borderColor: '#FF4D4D',
  },
  errorText: {
    ...typography.caption,
    color: '#FF4D4D',
    fontSize: 12,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textSecondary,
    fontFamily: typography.cardTitle.fontFamily,
  },
  input: {
    backgroundColor: colors.surface2,
    borderRadius: radii.cardSm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.textPrimary,
    ...typography.caption,
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  button: {
    backgroundColor: colors.textPrimary,
    borderRadius: radii.button,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  buttonText: {
    ...typography.cardTitle,
    fontSize: 14,
    color: colors.bg,
  },
});