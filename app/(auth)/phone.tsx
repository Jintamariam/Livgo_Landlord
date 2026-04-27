import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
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

export default function PhoneScreen() {
    const router = useRouter();
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [focused, setFocused] = useState(false);

    const buttonScale = useRef(new Animated.Value(1)).current;

    const handleGetOTP = () => {
        if (phone.length < 10) return;
        Animated.sequence([
            Animated.spring(buttonScale, { toValue: 0.96, useNativeDriver: true, tension: 200, friction: 10 }),
            Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true, tension: 200, friction: 10 }),
        ]).start();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            router.push('/(auth)/verify');
        }, 1200);
    };

    const isValid = phone.length >= 10;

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
                        <Text style={styles.title}>Enter your{'\n'}number</Text>
                        <Text style={styles.subtitle}>We'll send a 6-digit code for{'\n'}verification</Text>

                        {/* Phone input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>PHONE NUMBER</Text>
                            <View style={[styles.inputRow, focused && styles.inputRowFocused]}>
                                <Pressable style={styles.countryCode}>
                                    <Text style={styles.countryFlag}>🇮🇳</Text>
                                    <Text style={styles.countryCodeText}>+91</Text>
                                    <Text style={styles.chevron}>⌄</Text>
                                </Pressable>
                                <View style={styles.divider} />
                                <TextInput
                                    style={styles.phoneInput}
                                    placeholder="Phone number"
                                    placeholderTextColor="#9CA3AF"
                                    keyboardType="phone-pad"
                                    value={phone}
                                    onChangeText={setPhone}
                                    onFocus={() => setFocused(true)}
                                    onBlur={() => setFocused(false)}
                                    maxLength={10}
                                />
                            </View>
                        </View>

                        {/* OTP Button */}
                        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
                            <Pressable
                                style={[styles.otpBtn, !isValid && styles.otpBtnDisabled]}
                                onPress={handleGetOTP}
                                disabled={!isValid || loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color={WHITE} />
                                ) : (
                                    <Text style={styles.otpBtnText}>Get OTP</Text>
                                )}
                            </Pressable>
                        </Animated.View>

                        {/* Secure badge */}
                        <View style={styles.secureBadge}>
                            <Text style={styles.lockIcon}>🔒</Text>
                            <Text style={styles.secureText}>SECURE & PRIVATE</Text>
                        </View>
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
        gap: 28,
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
    inputGroup: {
        gap: 8,
    },
    inputLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: TEXT_SECONDARY,
        letterSpacing: 0.8,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: BORDER,
        borderRadius: 14,
        backgroundColor: WHITE,
        overflow: 'hidden',
    },
    inputRowFocused: {
        borderColor: BRAND,
        shadowColor: BRAND,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 2,
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 16,
        gap: 6,
    },
    countryFlag: {
        fontSize: 16,
    },
    countryCodeText: {
        fontSize: 15,
        fontWeight: '600',
        color: TEXT_PRIMARY,
    },
    chevron: {
        fontSize: 12,
        color: TEXT_SECONDARY,
        marginTop: -2,
    },
    divider: {
        width: 1,
        height: 24,
        backgroundColor: BORDER,
    },
    phoneInput: {
        flex: 1,
        fontSize: 15,
        color: TEXT_PRIMARY,
        paddingHorizontal: 14,
        paddingVertical: 16,
        fontWeight: '500',
    },
    otpBtn: {
        backgroundColor: BRAND,
        borderRadius: 14,
        paddingVertical: 17,
        alignItems: 'center',
        shadowColor: BRAND,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 14,
        elevation: 6,
        marginTop: 10,
    },
    otpBtnDisabled: {
        backgroundColor: '#A5B4FC',
        shadowOpacity: 0.1,
    },
    otpBtnText: {
        fontSize: 16,
        fontWeight: '700',
        color: WHITE,
        letterSpacing: 0.2,
    },
    secureBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 10,
        paddingHorizontal: 16,
        backgroundColor: SURFACE,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: BORDER,
        alignSelf: 'center',
    },
    lockIcon: {
        fontSize: 12,
    },
    secureText: {
        fontSize: 11,
        fontWeight: '600',
        color: TEXT_SECONDARY,
        letterSpacing: 0.8,
    },
});