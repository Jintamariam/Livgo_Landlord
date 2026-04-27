import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const BRAND = '#4F46E5';
const BRAND_LIGHT = '#EEF2FF';
const TEXT_PRIMARY = '#0F0F1A';
const TEXT_SECONDARY = '#6B7280';
const SURFACE = '#F8F9FC';
const WHITE = '#FFFFFF';

export default function WelcomeScreen() {
  const router = useRouter();

  const logoAnim = useRef(new Animated.Value(0)).current;
  const card1Anim = useRef(new Animated.Value(0)).current;
  const card2Anim = useRef(new Animated.Value(0)).current;
  const registerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(120, [
      Animated.spring(logoAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
      Animated.spring(card1Anim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
      Animated.spring(card2Anim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
      Animated.spring(registerAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
    ]).start();
  }, []);

  const fadeUp = (anim: Animated.Value) => ({
    opacity: anim,
    transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={SURFACE} />

      <View style={styles.container}>
        {/* Logo area */}
        <Animated.View style={[styles.logoSection, fadeUp(logoAnim)]}>
          <View style={styles.logoMark}>
            <HouseIcon />
          </View>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.brandName}>livGo</Text>
          <Text style={styles.tagline}>Smarter Rental Living</Text>
        </Animated.View>

        {/* CTA Cards */}
        <View style={styles.cardsSection}>
          <Animated.View style={fadeUp(card1Anim)}>
            <Pressable
              style={({ pressed }) => [styles.card, styles.cardPrimary, pressed && styles.cardPressed]}
              onPress={() => router.push('/(auth)/phone')}
            >
              <View style={styles.cardIconWrap}>
                <TenantIcon color={WHITE} />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardLabel}>Continue as</Text>
                <Text style={styles.cardTitle}>Tenant</Text>
              </View>
              <View style={styles.arrowCircle}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </Pressable>
          </Animated.View>

          <Animated.View style={fadeUp(card2Anim)}>
            <Pressable
              style={({ pressed }) => [styles.card, styles.cardSecondary, pressed && styles.cardPressedSecondary]}
              onPress={() => router.push('/(auth)/phone')}
            >
              <View style={[styles.cardIconWrap, styles.cardIconSecondary]}>
                <OwnerIcon color={BRAND} />
              </View>
              <View style={styles.cardText}>
                <Text style={[styles.cardLabel, { color: TEXT_SECONDARY }]}>Continue as</Text>
                <Text style={[styles.cardTitle, { color: TEXT_PRIMARY }]}>Property Owner</Text>
              </View>
              <Text style={[styles.arrowText, { color: TEXT_PRIMARY, fontSize: 22 }]}>›</Text>
            </Pressable>
          </Animated.View>
        </View>

        {/* Register link */}
        <Animated.View style={[styles.registerSection, fadeUp(registerAnim)]}>
          <Pressable onPress={() => {}}>
            <Text style={styles.registerText}>Register</Text>
          </Pressable>
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

function HouseIcon() {
  return (
    <View style={styles.houseIcon}>
      <View style={styles.houseRoof} />
      <View style={styles.houseBody} />
    </View>
  );
}

function TenantIcon({ color }: { color: string }) {
  return (
    <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color, marginBottom: 2 }} />
      <View style={{ width: 18, height: 8, borderRadius: 4, backgroundColor: color }} />
    </View>
  );
}

function OwnerIcon({ color }: { color: string }) {
  return (
    <View style={{ width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 16, height: 10, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: color, marginBottom: -1 }} />
      <View style={{ width: 18, height: 10, borderRadius: 2, backgroundColor: color }} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: SURFACE,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },

  cardsSection: {
    gap: 14,
    marginBottom: 40,
  },
  logoMark: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: BRAND_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  houseIcon: {
    alignItems: 'center',
  },
  houseRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 13,
    borderRightWidth: 13,
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: BRAND,
    marginBottom: -1,
  },
  houseBody: {
    width: 20,
    height: 14,
    backgroundColor: BRAND,
    borderRadius: 2,
  },
  welcomeText: {
    fontSize: 16,
    color: TEXT_SECONDARY,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  brandName: {
    fontSize: 36,
    fontWeight: '800',
    color: TEXT_PRIMARY,
    letterSpacing: -1.5,
    marginTop: 2,
  },
  tagline: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    marginTop: 6,
    letterSpacing: 0.3,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 18,
    gap: 14,
  },
  cardPrimary: {
    backgroundColor: BRAND,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  cardSecondary: {
    backgroundColor: WHITE,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  cardPressedSecondary: {
    backgroundColor: BRAND_LIGHT,
  },
  cardIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconSecondary: {
    backgroundColor: BRAND_LIGHT,
  },
  cardText: {
    flex: 1,
  },
  cardLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: WHITE,
    marginTop: 1,
    letterSpacing: -0.3,
  },
  arrowCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontSize: 20,
    color: WHITE,
    fontWeight: '300',
    lineHeight: 24,
  },
  registerSection: {
    alignItems: 'center',
    marginTop: 10,
  },
  registerText: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    fontWeight: '500',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
  },
  dotActive: {
    width: 20,
    backgroundColor: BRAND,
    borderRadius: 3,
  },
});