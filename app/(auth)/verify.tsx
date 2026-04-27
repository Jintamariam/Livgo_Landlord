import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BRAND = '#4F46E5';
const BRAND_LIGHT = '#EEF2FF';
const TEXT_PRIMARY = '#0F0F1A';
const TEXT_SECONDARY = '#6B7280';
const BORDER = '#E5E7EB';
const WHITE = '#FFFFFF';
const SURFACE = '#F8F9FC';
const OTP_LENGTH = 6;

// Replace with real phone from navigation params in production
const MASKED_PHONE = '+91 98765 43210';

export default function VerifyScreen() {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(45);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const buttonScale = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => inputRefs.current[0]?.focus(), 300);
  }, []);

  useEffect(() => {
    if (resendTimer === 0) return;
    const timer = setTimeout(() => setResendTimer(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendTimer]);

  const handleChange = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = cleaned;
    setOtp(newOtp);
    if (cleaned && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
    }
  };

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length < OTP_LENGTH) { shake(); return; }

    Animated.sequence([
      Animated.spring(buttonScale, { toValue: 0.96, useNativeDriver: true, tension: 200, friction: 10 }),
      Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true, tension: 200, friction: 10 }),
    ]).start();

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('/(tabs)/dashboard');
    }, 1500);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setOtp(Array(OTP_LENGTH).fill(''));
    setResendTimer(45);
    inputRefs.current[0]?.focus();
  };

  const filled = otp.filter(Boolean).length;
  const isComplete = filled === OTP_LENGTH;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={WHITE} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backArrow}>←</Text>
            </Pressable>
            <Text style={styles.headerTitle}>Livgo</Text>
            <View style={{ width: 36 }} />
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title}>Verify your{'\n'}number</Text>
            <Text style={styles.subtitle}>
              We've sent a 6-digit code to{'\n'}
              <Text style={styles.phoneHighlight}>{MASKED_PHONE}</Text>
            </Text>

            {/* OTP Boxes */}
            <Animated.View
              style={[styles.otpRow, { transform: [{ translateX: shakeAnim }] }]}
            >
              {otp.map((digit, i) => (
                <View key={i} style={[
                  styles.otpBox,
                  digit ? styles.otpBoxFilled : {},
                  i === filled && styles.otpBoxActive,
                ]}>
                  <TextInput
                    ref={ref => { inputRefs.current[i] = ref; }}
                    style={styles.otpInput}
                    value={digit}
                    onChangeText={text => handleChange(text, i)}
                    onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, i)}
                    keyboardType="number-pad"
                    maxLength={1}
                    selectTextOnFocus
                    caretHidden
                  />
                </View>
              ))}
            </Animated.View>

            {/* Resend */}
            <Pressable onPress={handleResend} disabled={resendTimer > 0}>
              <Text style={styles.resendText}>
                Resend Code{' '}
                {resendTimer > 0 && (
                  <Text style={styles.timerText}>
                    ({String(Math.floor(resendTimer / 60)).padStart(2, '0')}:{String(resendTimer % 60).padStart(2, '0')})
                  </Text>
                )}
              </Text>
            </Pressable>

            {/* Verify Button */}
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <Pressable
                style={[styles.verifyBtn, !isComplete && styles.verifyBtnDisabled]}
                onPress={handleVerify}
                disabled={!isComplete || loading}
              >
                {loading ? (
                  <ActivityIndicator color={WHITE} />
                ) : (
                  <Text style={styles.verifyBtnText}>Verify & Continue</Text>
                )}
              </Pressable>
            </Animated.View>

            {/* Security info card */}
            <View style={styles.securityCard}>
              <View style={styles.securityIconWrap}>
                <Text style={styles.securityIcon}>🔒</Text>
              </View>
              <View style={styles.securityText}>
                <Text style={styles.securityTitle}>Secure verification</Text>
                <Text style={styles.securityDesc}>
                  Your security is our priority. We use bank-level 256-bit encryption to keep your data safe and private.
                </Text>
              </View>
            </View>

            {/* Footer */}
            <Text style={styles.poweredBy}>POWERED BY LIVGO CLOUD TRUST</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: WHITE,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 20,
    color: TEXT_PRIMARY,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT_PRIMARY,
    letterSpacing: -0.3,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 36,
    gap: 22,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: TEXT_PRIMARY,
    letterSpacing: -1.2,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    lineHeight: 20,
    marginTop: -8,
  },
  phoneHighlight: {
    color: TEXT_PRIMARY,
    fontWeight: '600',
  },
  otpRow: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  otpBox: {
    width: 52,
    height: 58,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: BORDER,
    backgroundColor: SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxFilled: {
    backgroundColor: BRAND_LIGHT,
    borderColor: BRAND,
  },
  otpBoxActive: {
    borderColor: BRAND,
    borderWidth: 2,
    shadowColor: BRAND,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  otpInput: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_PRIMARY,
    textAlign: 'center',
    width: '100%',
    height: '100%',
    letterSpacing: 0,
  },
  resendText: {
    fontSize: 14,
    color: BRAND,
    fontWeight: '500',
  },
  timerText: {
    color: TEXT_SECONDARY,
    fontWeight: '400',
  },
  verifyBtn: {
    backgroundColor: BRAND,
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
    shadowColor: BRAND,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },
  verifyBtnDisabled: {
    backgroundColor: '#A5B4FC',
    shadowOpacity: 0.1,
  },
  verifyBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: WHITE,
    letterSpacing: 0.2,
  },
  securityCard: {
    flexDirection: 'row',
    gap: 14,
    backgroundColor: SURFACE,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
  },
  securityIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: BRAND_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  securityIcon: {
    fontSize: 18,
  },
  securityText: {
    flex: 1,
    gap: 4,
  },
  securityTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: TEXT_PRIMARY,
  },
  securityDesc: {
    fontSize: 12,
    color: TEXT_SECONDARY,
    lineHeight: 17,
  },
  poweredBy: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D1D5DB',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 'auto',
    paddingBottom: 8,
  },
});